import fs from 'node:fs';
import {validateEpisode} from '../../src/model.mjs';
const scenes=[];
let chapter='',num=0;
const acting={'.':['normal','neutral','none'],'+':['happy','raise','bounce'],'?':['confused','think','none'],'!':['surprised','point','bounce'],'*':['panic','raise','shake'],'-':['normal','think','none']};
const last={a:'.',b:'.'};
for(const row of fs.readFileSync('productions/noon/dialogue.txt','utf8').trim().split('\n')){
 if(row.startsWith('#')){chapter=row.slice(5);num++;continue}
 const [who,cut,line]=row.trim().split(' '), [speaker,mood]=who, [text,override]=line.split('|');
 const reading=override??text.replaceAll('二〇二五年','にせんにじゅうごねん').replaceAll('二百個','にひゃっこ').replaceAll('一個','いっこ').replaceAll('一トン','いっとん').replaceAll('合鍵','あいかぎ').replaceAll('ＶＰＮ','ブイピーエヌ').replaceAll('一行','いちぎょう').replaceAll('開店初日','かいてんしょにち').replaceAll('手作業','てさぎょう').replaceAll('二重恐喝','にじゅうきょうかつ').replaceAll('多要素認証','たようそにんしょう');
 last[speaker]=mood;
 const stage={};
 for(const k of ['a','b']){
 const [emotion,pose,motion]=acting[last[k]];
 stage[k]={emotion,pose:k===speaker?pose:'neutral',motion:k===speaker?motion:'none'};
 }
 const gap=cut==='end'?50:cut==='quiz'&&speaker==='a'?38:cut==='missing'&&speaker==='a'?23:cut==='title'||cut==='rewind'?13:mood==='-'?6:cut==='close'?7:4;
 const speedScale=(num===1?1.21:1.16)+(mood==='-'?-.06:mood==='!'?.065:mood==='+'?.04:0);
 scenes.push({speaker,text,reading,stage,visual:'intro',chapter,num,cut,mood,gap,prosody:{speedScale,intonationScale:mood==='!'||mood==='*'?1.24:mood==='-'?.94:1.08,prePhonemeLength:.055,postPhonemeLength:.085}});
}
fs.mkdirSync('out',{recursive:true});
fs.writeFileSync('out/noon.json',JSON.stringify(validateEpisode({title:'正午までに、餅を届けろ！｜ランサムウェア',scenes}),null,2));
console.log(scenes.length,scenes.reduce((a,l)=>a+l.text.length,0));
