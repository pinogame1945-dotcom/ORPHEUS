import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {validateEpisode,buildTimeline,VOICES} from '../src/model.mjs';
import {speechOptions} from '../src/speech_options.mjs';
import {mouthEnvelope} from '../src/motion.mjs';
import {createSpeechCache,speechKey,mapLimited} from '../src/speech_cache.mjs';
const exec=promisify(execFile);
const episode=validateEpisode(JSON.parse(await readFile(process.argv[2]||'episodes/demo.json','utf8')));
const base=process.env.VOICEVOX_URL||'http://127.0.0.1:50021',begin=Date.now();
const workers=Number(process.env.ORPHEUS_SPEECH_WORKERS??2);
const cache=createSpeechCache(process.env.ORPHEUS_SPEECH_CACHE_DIR??'assets-local/cache/speech');
async function request(path,options={}){
 const r=await fetch(base+path,{...options,signal:AbortSignal.timeout(120000)});
 if(!r.ok)throw Error(path+' HTTP '+r.status);return r;
}
const required=[...new Set(episode.scenes.map(s=>s.speaker))].map(s=>VOICES[s]).filter(v=>v.engine==='voicevox');
let engineVersion=null,engineIdentity=null;
if(required.length){
 const [speakers,version]=await Promise.all([request('/speakers').then(r=>r.json()),request('/version').then(r=>r.text())]);
 for(const v of required)if(!speakers.some(s=>s.name===v.name&&s.styles.some(st=>st.id===v.id)))throw Error('Unexpected VOICEVOX speaker '+v.name);
 engineVersion=version;
 // Explicit namespace allows callers with customized dictionaries/models to isolate cache entries.
 // Non-default servers are not assumed immutable without an explicit namespace.
 if(process.env.ORPHEUS_SPEECH_CACHE_NAMESPACE||!process.env.VOICEVOX_URL||base==='http://127.0.0.1:50021')
  engineIdentity={version,base,speakers,namespace:process.env.ORPHEUS_SPEECH_CACHE_NAMESPACE??'default-local'};
}
await mkdir('public/generated',{recursive:true});await mkdir('out',{recursive:true});
async function analyze(path){
 const {stdout:d}=await exec('ffprobe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',path],{encoding:'utf8',timeout:30000});
 const {stdout:pcm}=await exec('ffmpeg',['-v','error','-i',path,'-ac','1','-ar','12000','-f','s16le','pipe:1'],{encoding:'buffer',maxBuffer:4*1024*1024,timeout:30000});
 const samples=new Int16Array(Math.floor(pcm.length/2));
 for(let j=0;j<samples.length;j++)samples[j]=pcm.readInt16LE(j*2);
 return {duration:Number(d),envelope:mouthEnvelope(samples)};
}
const result=await mapLimited(episode.scenes,workers,async(s,i)=>{
 const voice=VOICES[s.speaker],path='public/generated/line-'+i+'.wav',options=speechOptions(s,voice);
 const produce=async()=>{
  if(voice.engine==='voicevox'){
   const speaker=String(voice.id),params=new URLSearchParams({text:options.text,speaker});
   const q=await(await request('/audio_query?'+params,{method:'POST'})).json();Object.assign(q,options.query);
   const bytes=Buffer.from(await(await request('/synthesis?speaker='+speaker,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(q)})).arrayBuffer());
   await writeFile(path,bytes);
  }else if(voice.engine==='aquestalk'){
   const raw='out/aq-line-'+i+'.wav';
   await exec('python3',['scripts/aquestalk.py','--voice',voice.voice,'--speed',String(options.speed),'--reading',options.reading,'--output',raw],{timeout:30000});
   await exec('ffmpeg',['-v','error','-y','-i',raw,'-ac','1','-ar','24000','-c:a','pcm_s16le',path],{timeout:30000});
  }else throw Error('Unknown speech engine');
  return {bytes:await readFile(path),...await analyze(path),hit:false};
 };
 const data=voice.engine==='voicevox'&&engineIdentity&&process.env.ORPHEUS_DISABLE_SPEECH_CACHE!=='1'
  ?await cache.get(speechKey({schema:1,engineIdentity,voice:voice.id,options}),produce):await produce();
 await writeFile(path,data.bytes);
 console.log('Audio',i,voice.engine,data.duration,data.hit?'cache hit':'generated');
 return data;
});
const durations=result.map(r=>r.duration),timeline=buildTimeline(episode,durations);
for(const [i,s] of timeline.scenes.entries())s.mouth=Array.from({length:s.audioFrames},(_,f)=>result[i].envelope[f]||0);
await writeFile('out/timeline.json',JSON.stringify(timeline,null,2));
await writeFile('out/prepare-metrics.json',JSON.stringify({audioSeconds:durations.reduce((a,b)=>a+b,0),sceneCount:durations.length,prepareSeconds:(Date.now()-begin)/1000,workers,engineVersion,cacheHits:result.filter(r=>r.hit).length,generated:result.filter(r=>!r.hit).length},null,2));
