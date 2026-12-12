import {validateStage} from './acting.mjs';
export const FPS=30, WIDTH=1920, HEIGHT=1080;
export const VOICES={a:{id:3,name:'ずんだもん',credit:'VOICEVOX:ずんだもん'},b:{id:2,name:'四国めたん',credit:'VOICEVOX:四国めたん'}};
export const VISUALS=['intro','network','rules','limits','summary'];
export function wrap(text,width=23){
 const chars=Array.from(text),lines=[];
 for(let i=0;i<chars.length;i+=width) lines.push(chars.slice(i,i+width).join(''));
 return lines;
}
export function validateEpisode(e){
 if(!e||typeof e.title!=='string'||!e.title.trim()||Array.from(e.title).length>30||!Array.isArray(e.scenes)||e.scenes.length<2||e.scenes.length>40) throw Error('Invalid title/scenes');
 const speakers=new Set();
 for(const [i,s] of e.scenes.entries()){
  if(!s||!Object.hasOwn(VOICES,s.speaker)||!VISUALS.includes(s.visual)||typeof s.text!=='string'||!s.text.trim()||/[\r\n\t]/.test(s.text)||wrap(s.text).length>2) throw Error('Invalid scene '+i+' (max 46 characters)');
  validateStage(s.stage);
  speakers.add(s.speaker);
 }
 if(speakers.size!==2) throw Error('Both speakers required');
 return e;
}
export function buildTimeline(episode,seconds){
 validateEpisode(episode);
 if(seconds.length!==episode.scenes.length) throw Error('Duration count mismatch');
 let start=0;
 const scenes=episode.scenes.map((s,i)=>{
  if(!Number.isFinite(seconds[i])||seconds[i]<=0||seconds[i]>45) throw Error('Invalid audio duration '+i);
  const audioFrames=Math.ceil(seconds[i]*FPS),frames=audioFrames+12;
  const scene={...s,lines:wrap(s.text),start,frames,audioFrames,audio:'generated/line-'+i+'.wav'};
  start+=frames; return scene;
 });
 return {title:episode.title,scenes,durationInFrames:start,credits:Object.values(VOICES).map(v=>v.credit)};
}
