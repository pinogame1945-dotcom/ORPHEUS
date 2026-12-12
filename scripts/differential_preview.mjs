// Opt-in local scene cache for preview and full-resolution export. Render at absolute frames.
import {readFile,writeFile,mkdir,rename,rm,readdir,utimes} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash,randomUUID} from 'node:crypto';
import {createReadStream} from 'node:fs';
import {join,resolve} from 'node:path';
import {FPS,WIDTH,HEIGHT} from '../src/model.mjs';
import {stageAssets} from '../src/stage.mjs';
import {cacheKey,segmentRanges,visualInputs,audioInputs} from '../src/segment_cache.mjs';
import {RENDER_PROFILES,validRenderScale} from '../src/render_profiles.mjs';
const begin=Date.now(),cfg={mode:'preview',scale:undefined,concurrency:2,maxFrames:undefined,crf:28};
const specified=new Set();
for(const arg of process.argv.slice(2)){const m=arg.match(/^--(mode|scale|concurrency|maxFrames|crf)=(.+)$/);if(!m)throw Error('Invalid option');specified.add(m[1]);cfg[m[1]]=m[1]==='mode'?m[2]:Number(m[2]);}
if(!Object.hasOwn(RENDER_PROFILES,cfg.mode))throw Error('Invalid render mode');
cfg.scale??=RENDER_PROFILES[cfg.mode];
if(cfg.mode==='final'){cfg.scale=1;if(!specified.has('crf'))cfg.crf=18;if(!specified.has('maxFrames'))cfg.maxFrames=900;}
if(!validRenderScale(cfg.scale)||!Number.isInteger(cfg.concurrency)||cfg.concurrency<1||cfg.concurrency>8||!Number.isInteger(cfg.crf)||cfg.crf<0||cfg.crf>35||cfg.maxFrames!==undefined&&(!Number.isInteger(cfg.maxFrames)||cfg.maxFrames<1||cfg.maxFrames>3600))throw Error('Invalid render options');
const output=cfg.mode==='final'?'out/stage.mp4':'out/stage-diff-preview.mp4',metrics=cfg.mode==='final'?'out/final-render-metrics.json':'out/diff-metrics.json';
const root=resolve('assets-local/cache/segments'),props='out/stage-timeline.json',t=JSON.parse(await readFile(props,'utf8'));
await mkdir(root,{recursive:true});
const run=(cmd,args,opts={})=>execFileSync(cmd,args,{stdio:'inherit',...opts});
const probe=p=>JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',p],{encoding:'utf8'}));
const hash=async p=>{const h=createHash('sha256');for await(const chunk of createReadStream(p))h.update(chunk);return h.digest('hex');};
const seen=new Map();
const assetHash=async p=>{if(!seen.has(p))seen.set(p,hash('public/'+p));return [p,await seen.get(p)];};
const src=(await readdir('src')).filter(p=>/\.(mjs|jsx)$/.test(p)).sort();
const browser=process.env.ORPHEUS_BROWSER_EXECUTABLE;
const fontPaths=(()=>{try{return [...new Set(execFileSync('fc-list',['-f','%{file}\\n'],{encoding:'utf8'}).split('\n').filter(Boolean))].sort();}catch{return [];}})();
const fontIdentity=await Promise.all(fontPaths.map(async p=>[p,await hash(p)]));
const identity=cacheKey({schema:2,fontIdentity,browser:browser?{path:browser,digest:await hash(browser)}:null,platform:process.platform,arch:process.arch,node:process.version,source:await Promise.all([...src.map(p=>'src/'+p),'package.json','scripts/differential_preview.mjs'].map(async p=>[p,await hash(p)])),lock:await hash('package-lock.json').catch(()=>null),namespace:process.env.ORPHEUS_RENDER_CACHE_NAMESPACE??'local',ffmpeg:execFileSync('ffmpeg',['-version'],{encoding:'utf8'}).split('\n')[0]});
const remotion=(id,p,extra)=>run(process.platform==='win32'?'npx.cmd':'npx',['--no-install','remotion','render','src/stage.jsx',id,p,'--props='+props,'--concurrency='+cfg.concurrency,...(browser?['--browser-executable='+browser]:[]),...extra]);
const validVideo=(p,len)=>{const m=probe(p),v=m.streams.find(s=>s.codec_type==='video');return v&&v.width===Math.round(WIDTH*cfg.scale)&&v.height===Math.round(HEIGHT*cfg.scale)&&v.r_frame_rate===FPS+'/1'&&Number(v.nb_frames)===len&&!m.streams.some(s=>s.codec_type==='audio');};
const validAudio=p=>{const m=probe(p);return m.streams.some(s=>s.codec_type==='audio')&&Math.abs(Number(m.format.duration)-t.durationInFrames/FPS)<.15;};
async function get(key,ext,validate,render){
 const started=Date.now(),p=join(root,key+ext),meta=p+'.sha256';
 try{if((await readFile(meta,'utf8'))===await hash(p)&&validate(p)){await utimes(p,new Date(),new Date());return {p,hit:true,seconds:(Date.now()-started)/1000};}}catch{}
 const tmp=join(root,key+'-'+randomUUID()+ext);
 try{render(tmp);if(!validate(tmp))throw Error('Invalid cached render '+key);const h=await hash(tmp);await rename(tmp,p);await writeFile(meta,h);return {p,hit:false,seconds:(Date.now()-started)/1000};}
 finally{await rm(tmp,{force:true});}
}
const segments=[];
for(const r of segmentRanges(t,cfg.maxFrames)){
 const v=visualInputs(t,r),assetPaths=stageAssets({layers:v.layers,effects:v.effects,speech:[],audioTracks:[]}).sort();
 const key=cacheKey({identity,scale:cfg.scale,crf:cfg.crf,input:v,assets:await Promise.all(assetPaths.map(assetHash))});
 const item=await get(key,'.mp4',p=>validVideo(p,r.to-r.from),p=>remotion('ORPHEUSStage',p,['--muted','--codec=h264','--scale='+cfg.scale,'--crf='+cfg.crf,'--frames='+r.from+'-'+(r.to-1)]));
 segments.push({...r,...item});
}
const videoSeconds=(Date.now()-begin)/1000,audioStart=Date.now();
const a=audioInputs(t),paths=[...new Set([...a.speech.map(s=>s.audio),...a.audioTracks.map(s=>s.renderSrc),...a.mediaAudio.map(s=>s.src)])].sort();
const audioKey=cacheKey({identity,audio:a,assets:await Promise.all(paths.map(assetHash))});
const audio=await get(audioKey,'.wav',validAudio,p=>remotion('ORPHEUSAudio',p,['--codec=wav']));
const audioSeconds=(Date.now()-audioStart)/1000,muxStart=Date.now();
const list=join(root,'concat-'+randomUUID()+'.txt');
try{
 await writeFile(list,segments.map(s=>"file '"+s.p.split(/[\\/]/).at(-1)+"'").join('\n')+'\n');
 run('ffmpeg',['-nostdin','-v','error','-y','-f','concat','-safe','1','-i',list,'-i',audio.p,'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-af','apad','-t',(t.durationInFrames/FPS).toFixed(9),'-movflags','+faststart',output]);
}finally{await rm(list,{force:true});}
const m=probe(output),v=m.streams.find(s=>s.codec_type==='video');
if(Number(v?.nb_frames)!==t.durationInFrames||!m.streams.some(s=>s.codec_type==='audio')||Math.abs(Number(m.format.duration)-t.durationInFrames/FPS)>.15)throw Error('Diff preview A/V length mismatch');
const report={seconds:(Date.now()-begin)/1000,mode:cfg.mode,scale:cfg.scale,crf:cfg.crf,videoSeconds,audioSeconds,muxSeconds:(Date.now()-muxStart)/1000,segments:segments.map(({from,to,hit,seconds})=>({from,to,hit,seconds})),hits:segments.filter(s=>s.hit).length,rendered:segments.filter(s=>!s.hit).length,audioHit:audio.hit};
await writeFile(metrics,JSON.stringify(report,null,2));console.log(report);
