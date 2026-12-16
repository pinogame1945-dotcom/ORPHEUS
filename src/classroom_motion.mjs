import {sampleMotion} from './keyframes.mjs';
import {layerFx} from './effects.mjs';
import {transitionCoverage} from './visual_effects.mjs';
const clamp=x=>Math.max(0,Math.min(1,x));
export function track(frame,start,frames,keys){
 if(frame<start)return {...keys[0]};
 if(frame>=start+frames)return {...keys.at(-1)};
 return sampleMotion({from:start,to:start+frames,repeat:1,direction:'normal',pivot:{x:.5,y:.5},keyframes:keys},frame);
}
export function layoutProgress(frame,start,length=22){
 return track(frame,start,length,[{at:0,ease:'smooth',x:0},{at:1,x:1}]).x;
}
export function reveal(frame,start,length=18){
 const m=track(frame,start,length,[{at:0,ease:'spring',spring:{mass:1,stiffness:150,damping:18,seconds:.6},scale:.94,y:15},{at:1,scale:1,y:0}]);
 const f=layerFx([{type:'fade',target:'item',from:start,to:start+Math.min(length,10),start:0,end:1,ease:'smooth',hold:true}],'item',frame);
 return {opacity:frame<start?0:f.opacity,scale:m.scale,y:m.y};
}
export function underline(frame,start,length=15){
 return 1-transitionCoverage({type:'wipe',mode:'in',from:start,to:start+length,opacity:1},frame);
}
export function cueFrame(scenes,index,part=0){const s=scenes[index];return s?s.start+Math.floor(s.audioFrames*clamp(part)):Number.MAX_SAFE_INTEGER-100;}
export function focusOpacity(frame,from,to,active){
 if(active||frame<from||frame>=to)return 1;
 const f=layerFx([{type:'fade',target:'dim',from,to:from+9,start:1,end:.64,ease:'smooth',hold:true}],'dim',frame).opacity;
 const restore=clamp((frame-(to-10))/10);
 return f+(1-f)*restore;
}
