import {readFile,writeFile,stat} from 'node:fs/promises';
import {execFileSync,spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {portraitState} from '../src/acting.mjs';
import {FPS,WIDTH,HEIGHT,VOICES,visibleCast} from '../src/model.mjs';
const t=JSON.parse(await readFile('out/timeline.json','utf8')),path='out/demo.mp4';
const meta=JSON.parse(execFileSync('ffprobe',['-v','error','-show_format','-show_streams','-of','json',path],{encoding:'utf8'}));
const video=meta.streams.find(s=>s.codec_type==='video'),audio=meta.streams.find(s=>s.codec_type==='audio');
const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
assert(video&&audio,'Missing video/audio stream');
assert(video.width===WIDTH&&video.height===HEIGHT&&video.r_frame_rate===FPS+'/1','Wrong video geometry or FPS');
assert(Math.abs(Number(meta.format.duration)-t.durationInFrames/FPS)<0.25,'Duration mismatch');
assert((await stat(path)).size>10000,'Output unexpectedly small');
const cast=JSON.parse(await readFile('out/cast-report.json','utf8'));
const used=new Set(),checked=new Set();
let start=0;
for(const s of t.scenes){
 assert(s.start===start&&s.frames>s.audioFrames&&s.lines.length<=2&&s.lines.every(l=>Array.from(l).length<=23),'Invalid timeline/subtitle bounds');
 assert(Array.isArray(s.mouth)&&s.mouth.length===s.audioFrames&&s.mouth.every(v=>Number.isFinite(v)&&v>=0&&v<=1)&&s.mouth.some(v=>v>0.1),'Invalid mouth envelope');
 for(const speaker of visibleCast(s)){
  for(let f=0;f<s.frames;f++){
   const state=portraitState(s,speaker,f),entry=cast[speaker]?.variants?.[state.key];
   assert(entry,'Missing portrait variant: '+state.key);
   assert(speaker===s.speaker||state.mouth==='closed','Inactive character mouth open');
   used.add(state.key);
   if(!checked.has(state.key)){
    const bytes=await readFile('public/generated/cast/'+state.key+'.png');
    assert(createHash('sha256').update(bytes).digest('hex')===entry.sha256,'Portrait hash mismatch');
    checked.add(state.key);
   }
  }
 }
 start+=s.frames;
 const v=spawnSync('ffmpeg',['-hide_banner','-i','public/'+s.audio,'-af','volumedetect','-f','null','-'],{encoding:'utf8'});
 const max=Number(v.stderr?.match(/max_volume:\s*(-?[\d.]+) dB/)?.[1]);
 assert(v.status===0&&Number.isFinite(max)&&max>-50,'Silent/unreadable scene audio: '+s.audio);
}
assert(start===t.durationInFrames,'Timeline end mismatch');
const output=spawnSync('ffmpeg',['-hide_banner','-i',path,'-vn','-af','volumedetect','-f','null','-'],{encoding:'utf8'});
assert(output.status===0&&Number(output.stderr?.match(/max_volume:\s*(-?[\d.]+) dB/)?.[1])>-50,'Silent output audio');
execFileSync('ffmpeg',['-v','error','-xerror','-i',path,'-f','null','-'],{stdio:'inherit'});
for(const [i,s] of t.scenes.entries()) {
 const seconds=(s.start+Math.floor(s.audioFrames/2))/FPS;
 execFileSync('ffmpeg',['-v','error','-y','-ss',String(seconds),'-i',path,'-frames:v','1','-vf','scale=960:540','out/preview-'+String(i+1).padStart(2,'0')+'.png']);
}
for(const speaker of ['a','b']){
 const variants=Object.values(cast[speaker].variants);
 assert(variants.length>0&&variants.every(v=>JSON.stringify(v.size)===JSON.stringify(variants[0].size)),'Cast image geometry mismatch');
}
const result={speechEngines:[...new Set(t.scenes.map(s=>VOICES[s.speaker].engine))],speakers:[...new Set(t.scenes.map(s=>s.speaker))],castVariantsUsed:used.size,status:'pass',durationSeconds:Number(meta.format.duration),width:video.width,height:video.height,fps:FPS,bytes:(await stat(path)).size,sceneCount:t.scenes.length};
await writeFile('out/quality.json',JSON.stringify(result,null,2));console.log(result);
