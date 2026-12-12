import {mouthAt,blinkAt} from './motion.mjs';
export const EMOTIONS=['normal','happy','confused','surprised','angry','panic'];
export const POSES=['neutral','point','think','raise','whisper'];
export const MOVES=['none','bounce','shake'];
const DEFAULT={emotion:'normal',pose:'neutral',motion:'none'};
export function validateStage(stage){
 if(stage===undefined)return;
 if(!stage||typeof stage!=='object'||Array.isArray(stage))throw Error('Invalid stage');
 for(const [speaker,role] of Object.entries(stage)){
  if(!['a','b'].includes(speaker)||!role||typeof role!=='object'||Array.isArray(role))throw Error('Invalid cast role');
  for(const [k,v] of Object.entries(role)){
   const choices={emotion:EMOTIONS,pose:POSES,motion:MOVES}[k];
   if(!Array.isArray(choices)||!choices.includes(v))throw Error('Invalid stage '+speaker+'.'+k);
  }
 }
}
export function roleFor(scene,speaker){return {...DEFAULT,...scene.stage?.[speaker]};}
export function portraitState(scene,speaker,frame){
 const role=roleFor(scene,speaker),active=scene.speaker===speaker;
 const amount=mouthAt(scene.mouth||[],frame,active);
 const mouth=amount<0.12?'closed':amount<0.55?'mid':'open';
 const eyes=blinkAt(scene.start+frame,speaker==='a'?22:57)<0.5?'blink':'eyes';
 return {...role,mouth,eyes,key:[speaker,role.emotion,role.pose,eyes,mouth].join('-')};
}
export function characterMotion(scene,speaker,frame){
 const role=roleFor(scene,speaker),active=scene.speaker===speaker;
 const bob=Math.sin((scene.start+frame)/15+(speaker==='a'?0:2))*(active?3:1.5);
 const damp=Math.max(0,1-frame/18);
 if(role.motion==='bounce')return {x:0,y:bob-Math.sin(Math.min(frame,18)/18*Math.PI)*24,scale:1};
 if(role.motion==='shake')return {x:Math.sin(frame*1.9)*12*damp,y:bob,scale:1};
 return {x:0,y:bob,scale:1};
}
