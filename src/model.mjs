import {validateStage} from './acting.mjs';
import {speechOptions} from './speech_options.mjs';
export const FPS=30, WIDTH=1920, HEIGHT=1080;
export const MAX_UTTERANCES=600, MAX_SCENES=200;
export const VOICES={
 a:{engine:'voicevox',id:3,name:'ずんだもん',credit:'VOICEVOX:ずんだもん',role:'聞き手'},
 b:{engine:'voicevox',id:2,name:'四国めたん',credit:'VOICEVOX:四国めたん',role:'解説役'},
 narrator:{engine:'aquestalk',voice:'f1',speed:100,name:'ナレーション',credit:'AquesTalk1',role:'語り'},
 mob_male:{engine:'aquestalk',voice:'m1',speed:105,name:'男性モブ',credit:'AquesTalk1',role:'登場人物'},
 mob_female:{engine:'aquestalk',voice:'f2',speed:105,name:'女性モブ',credit:'AquesTalk1',role:'登場人物'}
};
export const CAST=['a','b'];
export function visibleCast(scene){return scene.cast??(CAST.includes(scene.speaker)?CAST:[]);}
export const VISUALS=['intro','network','rules','limits','summary'];
export function wrap(text,width=23){
 const chars=Array.from(text),lines=[];
 for(let i=0;i<chars.length;i+=width) lines.push(chars.slice(i,i+width).join(''));
 return lines;
}
export function validateEpisode(e){
 if(!e||typeof e.title!=='string'||!e.title.trim()||Array.from(e.title).length>30||!Array.isArray(e.scenes)||e.scenes.length<2||e.scenes.length>MAX_UTTERANCES) throw Error('Invalid title/scenes');
 const captionWidth=e.captionProfile==='classroom-long'?36:23;
 const speakers=new Set();
 for(const [i,s] of e.scenes.entries()){
  if(!s||!Object.hasOwn(VOICES,s.speaker)||!VISUALS.includes(s.visual)||typeof s.text!=='string'||!s.text.trim()||/[\r\n\t]/.test(s.text)||wrap(s.text,captionWidth).length>2) throw Error('Invalid scene '+i+' (max 46 characters)');
  validateStage(s.stage);
  speechOptions(s,VOICES[s.speaker]);
  if(s.cast!==undefined&&(!Array.isArray(s.cast)||new Set(s.cast).size!==s.cast.length||s.cast.some(c=>!CAST.includes(c))))throw Error('Invalid cast visibility');
  if(VOICES[s.speaker].engine==='aquestalk'&&(typeof s.reading!=='string'||!s.reading.trim()||Array.from(s.reading).length>400||/[\u0000-\u001f]/u.test(s.reading)))throw Error('AquesTalk requires kana phonetic reading');
  if(s.speakerName!==undefined&&(typeof s.speakerName!=='string'||!s.speakerName.trim()||Array.from(s.speakerName).length>20||/[\r\n]/.test(s.speakerName)))throw Error('Invalid speaker name');
  speakers.add(s.speaker);
 }

 return e;
}
export function buildTimeline(episode,seconds){
 validateEpisode(episode);
 if(seconds.length!==episode.scenes.length) throw Error('Duration count mismatch');
 let start=0;
 const scenes=episode.scenes.map((s,i)=>{
  if(!Number.isFinite(seconds[i])||seconds[i]<=0||seconds[i]>45) throw Error('Invalid audio duration '+i);
  const audioFrames=Math.ceil(seconds[i]*FPS),frames=audioFrames+12;
  const scene={...s,lines:wrap(s.text,episode.captionProfile==='classroom-long'?36:23),start,frames,audioFrames,audio:'generated/line-'+i+'.wav'};
  start+=frames; return scene;
 });
 return {title:episode.title,scenes,durationInFrames:start,credits:[...new Set(episode.scenes.map(s=>VOICES[s.speaker].credit))]};
}
