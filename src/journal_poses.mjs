import {roleFor} from './acting.mjs';
export const POSES=['happy','confused','surprised','angry','explain'];
export const offsets={a:{happy:0,confused:-1,surprised:2,angry:0,explain:2},b:{happy:2,confused:-7,surprised:4,angry:-4,explain:3}};
export function reactionPose(scene,frame,id){
 if(!scene||scene.speaker===id)return 'normal';
 const local=frame-scene.start;
 if(local<Math.max(0,scene.audioFrames-30)||local>=scene.frames)return 'normal';
 const {emotion,pose}=roleFor(scene,id);
 if(POSES.includes(emotion))return emotion;
 if(emotion==='panic')return 'surprised';
 if(pose==='think')return 'confused';
 if(['point','raise','whisper'].includes(pose))return 'explain';
 return 'normal';
}
