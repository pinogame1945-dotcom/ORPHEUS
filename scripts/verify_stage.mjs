import {readFile,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {FPS,WIDTH,HEIGHT} from '../src/model.mjs';
const t=JSON.parse(await readFile('out/stage-timeline.json','utf8'));
const file='out/stage.mp4';
const run=(cmd,args)=>execFileSync(cmd,args,{encoding:'utf8',maxBuffer:8*1024*1024});
const meta=JSON.parse(run('ffprobe',['-v','error','-show_streams','-show_format','-of','json',file]));
const v=meta.streams.find(s=>s.codec_type==='video'),a=meta.streams.find(s=>s.codec_type==='audio');
if(!v||!a||v.width!==WIDTH||v.height!==HEIGHT||v.r_frame_rate!==FPS+'/1'||Math.abs(Number(meta.format.duration)-t.durationInFrames/FPS)>0.25)throw Error('Invalid stage media geometry, audio stream or duration');
execFileSync('ffmpeg',['-v','error','-xerror','-i',file,'-f','null','-']);
const levels=execFileSync('ffmpeg',['-v','error','-i',file,'-vn','-ac','1','-ar','8000','-f','s16le','pipe:1'],{maxBuffer:32*1024*1024});
let peak=0,fullScale=0;
for(let i=0;i+1<levels.length;i+=2){const level=Math.abs(levels.readInt16LE(i));peak=Math.max(peak,level);if(level>=32767)fullScale++;}
if(t.audioTracks?.length&&fullScale)throw Error('Audio mix hits PCM full scale; reduce gains');
if(peak<100)throw Error('Stage audio is silent');
for(const [i,s] of t.speech.entries()){
 const frame=s.from+Math.floor((s.to-s.from)/2);
 execFileSync('ffmpeg',['-v','error','-y','-ss',String(frame/FPS),'-i',file,'-frames:v','1','-vf','scale=960:540','out/stage-preview-'+i+'.png']);
}
await writeFile('out/stage-quality.json',JSON.stringify({status:'pass',durationSeconds:Number(meta.format.duration),frames:t.durationInFrames,layerCount:t.layers.length,speechCount:t.speech.length,audioPeak:peak,pcmFullScaleSamples:fullScale,audioTrackCount:t.audioTracks?.length??0},null,2));
