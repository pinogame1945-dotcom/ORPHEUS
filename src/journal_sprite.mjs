import {blinkAt,mouthAt} from './motion.mjs';
export function eyeState(frame,id){
 const b=blinkAt(frame,id==='a'?22:57);
 return b>=.9?'open':b>=.2?'half':'closed';
}
export function mouthState(scene,frame,id){
 const local=scene?frame-scene.start:-1;
 if(!scene||scene.speaker!==id||local<0||local>=scene.audioFrames)return 'closed';
 const v=mouthAt(scene.mouth||[],local,true);
 if(v<.12)return 'closed';
 // Two-frame sample-and-hold for non-silent frames, without delaying silence.
 const prior=mouthAt(scene.mouth||[],local-local%2,true);
 const a=prior>=.12?prior:v;
 return a<.35?'small':a<.65?'mid':'open';
}
