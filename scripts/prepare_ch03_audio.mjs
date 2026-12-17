import {readFile,writeFile} from 'node:fs/promises';
import {compileAudio} from '../src/audio.mjs';
import {prepareAudio} from './prepare_audio.mjs';
const t=JSON.parse(await readFile('out/timeline.json','utf8'));
const m=JSON.parse(await readFile('assets-local/audio-manifest.json','utf8'));
const registry={assets:new Map(m.assets.map(a=>[a.id,a]))};
const at=(id)=>{const s=t.scenes.find(s=>s.id===id);if(!s)throw Error('Unknown cue '+id);return s.start;};
const music=(id,asset,from,to)=>({id,asset,from,to,gain:.12,fadeIn:18,fadeOut:18,loop:true,duck:{gain:.55,attack:4,release:8}});
const cues=[music('classroom','bgm-nandeshou',0,at('L03-26')),music('response','bgm-kaeru',at('L03-26'),at('L03-46')),music('calculation','bgm-nandeshou',at('L03-46'),at('L03-55')),music('opportunity','bgm-noraneko',at('L03-55'),t.durationInFrames)];
for(const [id,asset,gain] of [['L03-03','se-tsukkomi',.22],['L03-06','se-pa',.14],['L03-16','se-piko',.14],['L03-22','se-piko',.14],['L03-28','se-cut',.16],['L03-36','se-tsukkomi',.22],['L03-37','se-chiin',.15],['L03-43','se-pa',.14],['L03-49','se-piko',.18],['L03-54','se-cut',.14],['L03-59','se-pa',.14],['L03-63','se-cut',.14]]){
 const a=registry.assets.get(asset);if(!a)throw Error('Missing '+asset);
 const from=at(id),to=Math.min(t.durationInFrames,from+Math.max(1,Math.floor(a.duration*30)));
 if(to>from)cues.push({id:'se-'+id,asset,from,to,gain,fadeOut:Math.min(3,to-from)});
}
t.audioTracks=compileAudio(cues,registry,x=>x,t.durationInFrames);
await prepareAudio(t);
const used=[...new Set(t.audioTracks.map(a=>a.asset))].map(id=>registry.assets.get(id));
await writeFile('out/ch03-audio-cues.json',JSON.stringify({tracks:t.audioTracks,credits:used.map(({id,credit,source,license})=>({id,credit,source,license}))},null,2));
await writeFile('out/ch03-description.txt','ずんだもんの情報セキュリティ教室 — NIST CSF 2.0 実践編 —\n第1回 GOVERN 第3章 リスク管理戦略\n参考：NIST CSWP 29 https://doi.org/10.6028/NIST.CSWP.29\nIPA https://www.ipa.go.jp/security/economics/practices_navi/practice211.html\nVOICEVOX:ずんだもん・四国めたん\n音源：\n'+used.map(a=>a.credit+' / '+a.source+' / '+a.license).join('\n')+'\n');
await writeFile('out/timeline.json',JSON.stringify(t,null,2));
