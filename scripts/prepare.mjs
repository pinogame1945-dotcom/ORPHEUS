import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {validateEpisode,buildTimeline,VOICES} from '../src/model.mjs';
const episode=validateEpisode(JSON.parse(await readFile(process.argv[2]||'episodes/demo.json','utf8')));
const base=process.env.VOICEVOX_URL||'http://127.0.0.1:50021',begin=Date.now();
async function request(path,options={}){
 const r=await fetch(base+path,{...options,signal:AbortSignal.timeout(120000)});
 if(!r.ok) throw Error(path+' HTTP '+r.status);
 return r;
}
const speakers=await (await request('/speakers')).json();
for(const v of Object.values(VOICES)) if(!speakers.some(s=>s.name===v.name&&s.styles.some(st=>st.id===v.id))) throw Error('Unexpected VOICEVOX speaker '+v.name);
await mkdir('public/generated',{recursive:true}); await mkdir('out',{recursive:true});
const durations=[];
for(const [i,s] of episode.scenes.entries()){
 const speaker=String(VOICES[s.speaker].id),params=new URLSearchParams({text:s.text,speaker});
 const q=await (await request('/audio_query?'+params,{method:'POST'})).json();
 Object.assign(q,{speedScale:1.08,prePhonemeLength:0.08,postPhonemeLength:0.12});
 const wav=await (await request('/synthesis?speaker='+speaker,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(q)})).arrayBuffer();
 const path='public/generated/line-'+i+'.wav';
 await writeFile(path,Buffer.from(wav));
 const duration=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',path],{encoding:'utf8'}));
 durations.push(duration);console.log('Audio',i,duration);
}
const timeline=buildTimeline(episode,durations);
await writeFile('out/timeline.json',JSON.stringify(timeline,null,2));
await writeFile('out/prepare-metrics.json',JSON.stringify({audioSeconds:durations.reduce((a,b)=>a+b,0),sceneCount:durations.length,prepareSeconds:(Date.now()-begin)/1000},null,2));
