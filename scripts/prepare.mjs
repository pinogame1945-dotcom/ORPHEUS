import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {validateEpisode,buildTimeline,VOICES} from '../src/model.mjs';
import {speechOptions} from '../src/speech_options.mjs';
import {mouthEnvelope} from '../src/motion.mjs';
const episode=validateEpisode(JSON.parse(await readFile(process.argv[2]||'episodes/demo.json','utf8')));
const base=process.env.VOICEVOX_URL||'http://127.0.0.1:50021',begin=Date.now();
async function request(path,options={}){
 const r=await fetch(base+path,{...options,signal:AbortSignal.timeout(120000)});
 if(!r.ok) throw Error(path+' HTTP '+r.status);
 return r;
}
const required=[...new Set(episode.scenes.map(s=>s.speaker))].map(s=>VOICES[s]).filter(v=>v.engine==='voicevox');
if(required.length){
 const speakers=await (await request('/speakers')).json();
 for(const v of required) if(!speakers.some(s=>s.name===v.name&&s.styles.some(st=>st.id===v.id))) throw Error('Unexpected VOICEVOX speaker '+v.name);
}
await mkdir('public/generated',{recursive:true}); await mkdir('out',{recursive:true});
const durations=[],envelopes=[];
for(const [i,s] of episode.scenes.entries()){
 const voice=VOICES[s.speaker],path='public/generated/line-'+i+'.wav';
 const options=speechOptions(s,voice);
 if(voice.engine==='voicevox'){
  const speaker=String(voice.id),params=new URLSearchParams({text:options.text,speaker});
  const q=await (await request('/audio_query?'+params,{method:'POST'})).json();
  Object.assign(q,options.query);
  const wav=await (await request('/synthesis?speaker='+speaker,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(q)})).arrayBuffer();
  await writeFile(path,Buffer.from(wav));
 }else if(voice.engine==='aquestalk'){
  const raw='out/aq-line-'+i+'.wav';
  execFileSync('python3',['scripts/aquestalk.py','--voice',voice.voice,'--speed',String(options.speed),'--reading',options.reading,'--output',raw],{stdio:'inherit',timeout:30000});
  execFileSync('ffmpeg',['-v','error','-y','-i',raw,'-ac','1','-ar','24000','-c:a','pcm_s16le',path],{stdio:'inherit'});
 }else throw Error('Unknown speech engine');
 console.log('Speech engine',i,voice.engine,voice.voice??voice.id);
 const duration=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',path],{encoding:'utf8'}));
 const pcm=execFileSync('ffmpeg',['-v','error','-i',path,'-ac','1','-ar','12000','-f','s16le','pipe:1'],{maxBuffer:4*1024*1024});
 const samples=new Int16Array(Math.floor(pcm.length/2));
 for(let j=0;j<samples.length;j++) samples[j]=pcm.readInt16LE(j*2);
 envelopes.push(mouthEnvelope(samples));
 durations.push(duration);console.log('Audio',i,duration);
}
const timeline=buildTimeline(episode,durations);
for(const [i,s] of timeline.scenes.entries()) s.mouth=Array.from({length:s.audioFrames},(_,f)=>envelopes[i][f]||0);
await writeFile('out/timeline.json',JSON.stringify(timeline,null,2));
await writeFile('out/prepare-metrics.json',JSON.stringify({audioSeconds:durations.reduce((a,b)=>a+b,0),sceneCount:durations.length,prepareSeconds:(Date.now()-begin)/1000},null,2));
