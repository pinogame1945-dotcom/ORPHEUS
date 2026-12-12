import {readFile,writeFile,access,mkdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {inspectStage} from '../src/quality.mjs';
import {FPS} from '../src/model.mjs';
import {prepareMedia} from './prepare_media.mjs';
import {compileStage,stageAssets} from '../src/stage.mjs';
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const plan=await read(process.argv[2]??'episodes/stage-proof.json');
const manifest=process.argv[3]?await read(process.argv[3]):undefined;
let castSizes={};
try{const report=await read('out/cast-report.json');for(const [speaker,r] of Object.entries(report)){const size=Object.values(r.variants??{})[0]?.size;if(size?.length===2&&size.every(n=>Number.isFinite(n)&&n>0))castSizes[speaker]=size;}}catch{}
const stage=compileStage(plan,await read('out/timeline.json'),manifest,castSizes);
const qa=inspectStage(stage);
await mkdir('out',{recursive:true});
for(const p of stageAssets(stage)){
 try{await access('public/'+p);}catch{qa.issues.push({severity:'error',code:'ASSET_MISSING',subject:p,detail:'Asset file missing'});qa.errors++;}
}
if(qa.errors)qa.status='fail';
await writeFile('out/stage-preflight.json',JSON.stringify(qa,null,2));
await writeFile('out/stage-credits.json',JSON.stringify(qa.credits,null,2));
if(qa.errors)throw Error('Stage preflight failed: '+qa.issues.filter(i=>i.severity==='error').map(i=>i.code+':'+i.subject).join(', '));
await mkdir('public/generated',{recursive:true});
for(const t of stage.audioTracks){
 const input='public/'+t.src,output='public/'+t.renderSrc,seconds=(t.to-t.from)/FPS;
 const meta=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',input],{encoding:'utf8'}));
 const stream=meta.streams.find(s=>s.codec_type==='audio'),duration=Number(stream?.duration??meta.format.duration);
 if(!stream||!Number.isFinite(duration)||duration<=0||(!t.loop&&duration+1/FPS<seconds))throw Error('Invalid or short audio source '+t.id);
 // Materialize an exact-length stereo WAV. Loops are expanded here, so
 // Remotion volume curves use a continuous timeline even across loop seams.
 execFileSync('ffmpeg',['-nostdin','-v','error','-y',...(t.loop?['-stream_loop','-1']:[]),'-i',input,'-map','0:a:0','-vn','-af','apad','-t',seconds.toFixed(9),'-ar','48000','-ac','2','-c:a','pcm_s16le',output],{stdio:'inherit',timeout:120000});
}
await prepareMedia(stage);
await writeFile('out/stage-timeline.json',JSON.stringify(stage,null,2));
console.log('Stage compiled:',stage.durationInFrames,'frames;',stage.layers.length,'layers;',stage.speech.length,'speech clips');
