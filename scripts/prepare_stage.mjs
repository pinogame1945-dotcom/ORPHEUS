import {readFile,writeFile,access,mkdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {FPS} from '../src/model.mjs';
import {compileStage,stageAssets} from '../src/stage.mjs';
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const plan=await read(process.argv[2]??'episodes/stage-proof.json');
const manifest=process.argv[3]?await read(process.argv[3]):undefined;
const stage=compileStage(plan,await read('out/timeline.json'),manifest);
for(const p of stageAssets(stage))await access('public/'+p);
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
await writeFile('out/stage-timeline.json',JSON.stringify(stage,null,2));
console.log('Stage compiled:',stage.durationInFrames,'frames;',stage.layers.length,'layers;',stage.speech.length,'speech clips');
