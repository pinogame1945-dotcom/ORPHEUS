import {readFile,writeFile} from 'node:fs/promises';
import {execFileSync,spawnSync} from 'node:child_process';
import {FPS} from '../src/model.mjs';
import {inspectStage,inspectMedia,parseVolume,parseSilence} from '../src/quality.mjs';
const t=JSON.parse(await readFile('out/stage-timeline.json','utf8')),file='out/stage.mp4';
const qa=inspectStage(t);
const timeout=Math.max(120000,Math.ceil(t.durationInFrames/FPS*2+60)*1000);
const pick=(items,max)=>items.length<=max?items: Array.from({length:max},(_,i)=>items[Math.round(i*(items.length-1)/(max-1))]);
const add=(severity,code,subject,detail)=>qa.issues.push({severity,code,subject,detail});
const run=(cmd,args)=>execFileSync(cmd,args,{encoding:'utf8',maxBuffer:8*1024*1024,timeout});
const analyze=(path,extra=[])=>{
 const p=spawnSync('ffmpeg',['-nostdin','-hide_banner','-i',path,'-map','0:a:0','-vn','-af',extra.length?extra.join(','):'volumedetect','-f','null','-'],{encoding:'utf8',maxBuffer:8*1024*1024,timeout});
 if(p.status!==0)throw Error('Audio analysis failed: '+path);
 return p.stderr;
};
let meta,peak=0,fullScale=0,mix=null,silences=[],speechLevels=[],musicLevels=[],previews=[];
try{
 meta=JSON.parse(run('ffprobe',['-v','error','-show_streams','-show_format','-of','json',file]));
 qa.issues.push(...inspectMedia(meta,t.durationInFrames));
 execFileSync('ffmpeg',['-nostdin','-v','error','-xerror','-i',file,'-f','null','-'],{timeout});
 // Full-rate peak and mean measured on all channels, not a downmixed 8 kHz stream.
 const mixLog=analyze(file,['silencedetect=noise=-45dB:d=1.5','volumedetect']);
 mix=parseVolume(mixLog);
 silences=parseSilence(mixLog,Number(meta.format.duration));
 if(mix.maxDb===null||mix.maxDb<-50)add('error','MIX_SILENT','output','Mixed audio is silent');
 if(mix.maxDb!==null&&mix.maxDb>=-.1)add('warning','MIX_NEAR_FULL_SCALE','output','Peak '+mix.maxDb+' dBFS; sample-peak estimate only');
 for(const s of silences)add('warning','MIX_SILENCE','output',s.from.toFixed(2)+'–'+s.to.toFixed(2)+' s');
 // Preserve prior sampled-PCM metrics for compatibility, bounded to one hour.
 const levels=execFileSync('ffmpeg',['-v','error','-i',file,'-vn','-ac','1','-ar','8000','-f','s16le','pipe:1'],{maxBuffer:64*1024*1024,timeout});
 for(let i=0;i+1<levels.length;i+=2){const level=Math.abs(levels.readInt16LE(i));peak=Math.max(peak,level);if(level>=32767)fullScale++;}
 if(t.audioTracks?.length&&fullScale)add('error','PCM_FULL_SCALE','output','Downmixed PCM hits full scale');
 const cache=new Map();
 const measure=path=>{if(!cache.has(path))cache.set(path,parseVolume(analyze(path)));return cache.get(path);};
 const gainDb=g=>g>0?20*Math.log10(g):null;
 for(const [i,s] of t.speech.entries()){
  const l=measure('public/'+s.audio),g=gainDb(s.gain??1);
  speechLevels.push({index:i,...l,gainAdjustedMeanDb:l.meanDb===null||g===null?null:l.meanDb+g});
  if(l.maxDb===null||l.maxDb<-50)add('error','SOURCE_SPEECH_SILENT','speech-'+i,'Source voice is silent');
 }
 for(const a of t.audioTracks??[]){
  if(a.kind!=='music')continue;
  const l=measure('public/'+a.renderSrc),g=gainDb(a.gain*(a.duck?.gain??1));
  const estimate=l.meanDb===null||g===null?null:l.meanDb+g;
  musicLevels.push({id:a.id,...l,estimatedDuckedMeanDb:estimate});
  for(const [i,s] of t.speech.entries()){
   if(a.from>=s.to||s.from>=a.to||estimate===null)continue;
   const voice=speechLevels[i].gainAdjustedMeanDb;
   if(voice!==null&&estimate>voice-8)add('warning','MUSIC_VOICE_BALANCE',a.id,'Estimated voice/music margin under 8 dB at speech '+i);
  }
 }
 for(const [i,s] of pick([...t.speech.entries()],24)){
  const frame=s.from+Math.floor((s.to-s.from)/2);
  const path='out/stage-preview-'+i+'.png';
  execFileSync('ffmpeg',['-v','error','-y','-ss',String(frame/FPS),'-i',file,'-frames:v','1','-vf','scale=960:540',path],{timeout:30000});
  previews.push({frame,path});
 }
 for(const [i,s] of pick([...(t.layoutScenes??[]).entries()],24)){
  const frame=s.from+Math.floor((s.to-s.from)/2);
  const path='out/stage-preview-scene-'+i+'.png';
  execFileSync('ffmpeg',['-v','error','-y','-ss',String(frame/FPS),'-i',file,'-frames:v','1','-vf','scale=960:540',path],{timeout:30000});
  previews.push({frame,path,scene:s.id});
 }
}catch(e){add('error','MEDIA_INSPECTION','output',e.message);}
qa.errors=qa.issues.filter(i=>i.severity==='error').length;
qa.warnings=qa.issues.filter(i=>i.severity==='warning').length;
qa.status=qa.errors?'fail':qa.warnings?'warning':'pass';
const report={...qa,durationSeconds:Number(meta?.format?.duration??0),frames:t.durationInFrames,layerCount:t.layers.length,speechCount:t.speech.length,audioPeak:peak,pcmFullScaleSamples:fullScale,audioTrackCount:t.audioTracks?.length??0,mix,silences,speechLevels,musicLevels,previews};
await writeFile('out/stage-quality.json',JSON.stringify(report,null,2));
await writeFile('out/stage-credits.json',JSON.stringify(qa.credits,null,2));
console.log('Stage QA:',qa.status,qa.errors,'errors;',qa.warnings,'warnings');
if(qa.errors)process.exitCode=1;
