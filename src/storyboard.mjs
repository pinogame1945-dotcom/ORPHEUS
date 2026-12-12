// Visual review samples. No audio is needed to select frames.
import {FPS,buildTimeline} from './model.mjs';
export function storyboardTimeline(episode,plan,seconds){
 if(seconds===undefined){
  const offsets=Array(episode.scenes.length).fill(0);
  function visit(o){if(!o||typeof o!=='object')return;if(Number.isSafeInteger(o.speech)&&o.edge==='start'&&Number.isSafeInteger(o.offset)&&o.offset>0&&o.speech<offsets.length)offsets[o.speech]=Math.max(offsets[o.speech],o.offset);for(const v of Object.values(o))visit(v);}
  visit(plan);
  seconds=episode.scenes.map((l,i)=>Math.max(1.5,Array.from(l.reading??l.text).length/(8*(l.prosody?.speedScale??1))+.5,(offsets[i]+2)/FPS));
 }
 const t=buildTimeline(episode,seconds);
 for(const l of t.scenes)l.mouth=Array(l.audioFrames).fill(0);
 return t;
}
export function storyboardFrames(stage,sampling='speech'){
 if(!['speech','scene'].includes(sampling))throw Error('Invalid storyboard sampling');
 const scenes=stage.layoutScenes??[],rows=[];
 const midpoint=l=>l.from+Math.floor((l.to-l.from-1)/2);
 for(const [i,l] of (sampling==='speech'?stage.speech:scenes).entries()){
  const frame=midpoint(l);
  const scene=scenes.find(s=>frame>=s.from&&frame<s.to);
  const speech=stage.speech.findIndex(s=>frame>=s.from&&frame<s.to);
  rows.push({frame,scene:scene?.id??'stage',speech:speech>=0?speech:null,label:scene?.id??'stage'});
 }
 if(!rows.length||rows.some(r=>!Number.isSafeInteger(r.frame)||r.frame<0||r.frame>=stage.durationInFrames))throw Error('Invalid storyboard frames');
 return rows;
}
