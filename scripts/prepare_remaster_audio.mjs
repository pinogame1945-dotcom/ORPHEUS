import {readFile,writeFile} from 'node:fs/promises';
import {compileAudio} from '../src/audio.mjs';
import {prepareAudio} from './prepare_audio.mjs';
const t=JSON.parse(await readFile('out/timeline.json','utf8'));
const m=JSON.parse(await readFile('assets-local/audio-manifest.json','utf8'));
const registry={assets:new Map(m.assets.map(a=>[a.id,a]))};
const at=(id)=>{const s=t.scenes.find(s=>s.id===id);if(!s)throw Error('Unknown cue '+id);return s.start;};
const music=(id,asset,from,to)=>({id,asset,from,to,gain:.12,fadeIn:18,fadeOut:18,loop:true,duck:{gain:.55,attack:4,release:8}});
const introEnd=at('L00-15')+t.scenes.find(s=>s.id==='L00-15').frames;
const cues=[music('intro','bgm-honwaka',at('L00-01'),introEnd),music('classroom','bgm-nandeshou',at('L01-01'),at('L02-01')),music('mission','bgm-kaeru',at('L02-01'),at('L02-33')),music('requirements','bgm-nandeshou',at('L02-33'),at('L02-77')),music('summary','bgm-noraneko',at('L02-77'),t.durationInFrames)];
for(const [id,asset,gain] of [['L00-04','se-piko',.14],['L00-05','se-tsukkomi',.22],['L00-06','se-chiin',.15],['title','se-news',.24],['L01-04','se-pa',.14],['L01-05','se-tsukkomi',.2],['L01-07','se-cut',.14],['L01-17','se-pa',.14],['L01-29','se-piko',.14],['L01-37','se-cut',.14],['L02-05','se-pa',.14],['L02-14','se-cut',.14],['L02-20','se-piko',.14],['L02-37','se-tsukkomi',.22],['L02-43','se-chiin',.14],['L02-48','se-pa',.14],['L02-63','se-cut',.14],['L02-77','se-cut',.14]]){
 const a=registry.assets.get(asset);if(!a)throw Error('Missing '+asset);
 const from=id==='title'?introEnd:at(id),limit=id==='title'?at('L01-01'):t.durationInFrames,to=Math.min(limit,from+Math.max(1,Math.floor(a.duration*30)));
 if(to>from)cues.push({id:'se-'+id,asset,from,to,gain,fadeOut:Math.min(3,to-from)});
}
t.audioTracks=compileAudio(cues,registry,x=>x,t.durationInFrames);
await prepareAudio(t);
const used=[...new Set(t.audioTracks.map(a=>a.asset))].map(id=>registry.assets.get(id));
await writeFile('out/remaster-audio-cues.json',JSON.stringify({tracks:t.audioTracks,credits:used.map(({id,credit,source,license})=>({id,credit,source,license}))},null,2));
await writeFile('out/remaster-description.txt','ずんだもんの情報セキュリティ教室 — NIST CSF 2.0 実践編 —\n第1回 GOVERN CH00〜02\n参考：NIST CSWP 29 https://doi.org/10.6028/NIST.CSWP.29\nIPA https://www.ipa.go.jp/security/economics/practices_navi/practice211.html\nVOICEVOX:ずんだもん・四国めたん\n音源：\n'+used.map(a=>a.credit+' / '+a.source+' / '+a.license).join('\n')+'\n');
await writeFile('out/timeline.json',JSON.stringify(t,null,2));
