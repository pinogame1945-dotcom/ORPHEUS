// Opt-in local scene cache. Render each missed scene at original absolute frames.
import {readFile,writeFile,mkdir,rename,rm,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash,randomUUID} from 'node:crypto';
import {join,resolve} from 'node:path';
import {FPS,WIDTH,HEIGHT} from '../src/model.mjs';
import {stageAssets} from '../src/stage.mjs';
import {cacheKey,segmentRanges,visualInputs,audioInputs} from '../src/segment_cache.mjs';
const begin=Date.now(),cfg={scale:.5,concurrency:2};
for(const arg of process.argv.slice(2)){const m=arg.match(/^--(scale|concurrency)=(.+)$/);if(!m)throw Error('Invalid option');cfg[m[1]]=Number(m[2]);}
if(![.25,.5,.75,1].includes(cfg.scale)||!Number.isInteger(cfg.concurrency)||cfg.concurrency<1||cfg.concurrency>8)throw Error('Invalid preview options');
const root=resolve('assets-local/cache/segments'),props='out/stage-timeline.json',t=JSON.parse(await readFile(props,'utf8'));
await mkdir(root,{recursive:true});
const run=(cmd,args,opts={})=>execFileSync(cmd,args,{stdio:'inherit',...opts});
const probe=p=>JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',p],{encoding:'utf8'}));
const hash=async p=>createHash('sha256').update(await readFile(p)).digest('hex');
const seen=new Map();
const assetHash=async p=>{if(!seen.has(p))seen.set(p,hash('public/'+p));return [p,await seen.get(p)];};
const src=(await readdir('src')).filter(p=>/\.(mjs|jsx)$/.test(p)).sort();
const identity=cacheKey({schema:1,platform:process.platform,arch:process.arch,node:process.version,source:await Promise.all([...src.map(p=>'src/'+p),'package.json','scripts/differential_preview.mjs'].map(async p=>[p,await hash(p)])),lock:await hash('package-lock.json').catch(()=>null),namespace:process.env.ORPHEUS_RENDER_CACHE_NAMESPACE??'local',ffmpeg:execFileSync('ffmpeg',['-version'],{encoding:'utf8'}).split('\n')[0]});
const remotion=(id,p,extra)=>run(process.platform==='win32'?'npx.cmd':'npx',['--no-install','remotion','render','src/stage.jsx',id,p,'--props='+props,'--concurrency='+cfg.concurrency,...extra]);
const validVideo=(p,len)=>{const m=probe(p),v=m.streams.find(s=>s.codec_type==='video');return v&&v.width===WIDTH*cfg.scale&&v.height===HEIGHT*cfg.scale&&v.r_frame_rate===FPS+'/1'&&Number(v.nb_frames)===len&&!m.streams.some(s=>s.codec_type==='audio');};
const validAudio=p=>{const m=probe(p);return m.streams.some(s=>s.codec_type==='audio')&&Math.abs(Number(m.format.duration)-t.durationInFrames/FPS)<.15;};
async function get(key,ext,validate,render){
 const p=join(root,key+ext),meta=p+'.sha256';
 try{if((await readFile(meta,'utf8'))===await hash(p)&&validate(p))return {p,hit:true};}catch{}
 const tmp=join(root,key+'-'+randomUUID()+ext);
 try{render(tmp);if(!validate(tmp))throw Error('Invalid cached render '+key);const h=await hash(tmp);await rename(tmp,p);await writeFile(meta,h);return {p,hit:false};}
 finally{await rm(tmp,{force:true});}
}
const segments=[];
for(const r of segmentRanges(t)){
 const v=visualInputs(t,r),assetPaths=stageAssets({layers:v.layers,speech:[],audioTracks:[]}).sort();
 const key=cacheKey({identity,scale:cfg.scale,crf:28,input:v,assets:await Promise.all(assetPaths.map(assetHash))});
 const item=await get(key,'.mp4',p=>validVideo(p,r.to-r.from),p=>remotion('ORPHEUSStage',p,['--muted','--codec=h264','--scale='+cfg.scale,'--crf=28','--frames='+r.from+'-'+(r.to-1)]));
 segments.push({...r,...item});
}
const a=audioInputs(t),paths=[...new Set([...a.speech.map(s=>s.audio),...a.audioTracks.map(s=>s.renderSrc),...a.mediaAudio.map(s=>s.src)])].sort();
const audioKey=cacheKey({identity,audio:a,assets:await Promise.all(paths.map(assetHash))});
const audio=await get(audioKey,'.wav',validAudio,p=>remotion('ORPHEUSAudio',p,['--codec=wav']));
const list=join(root,'concat-'+randomUUID()+'.txt');
try{
 await writeFile(list,segments.map(s=>"file '"+s.p.split(/[\\/]/).at(-1)+"'").join('\n')+'\n');
 run('ffmpeg',['-nostdin','-v','error','-y','-f','concat','-safe','1','-i',list,'-i',audio.p,'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-af','apad','-t',(t.durationInFrames/FPS).toFixed(9),'-movflags','+faststart','out/stage-diff-preview.mp4']);
}finally{await rm(list,{force:true});}
const m=probe('out/stage-diff-preview.mp4'),v=m.streams.find(s=>s.codec_type==='video');
if(Number(v?.nb_frames)!==t.durationInFrames||!m.streams.some(s=>s.codec_type==='audio')||Math.abs(Number(m.format.duration)-t.durationInFrames/FPS)>.15)throw Error('Diff preview A/V length mismatch');
const report={seconds:(Date.now()-begin)/1000,scale:cfg.scale,segments:segments.map(({from,to,hit})=>({from,to,hit})),hits:segments.filter(s=>s.hit).length,rendered:segments.filter(s=>!s.hit).length,audioHit:audio.hit};
await writeFile('out/diff-metrics.json',JSON.stringify(report,null,2));console.log(report);
