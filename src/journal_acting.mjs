import {roleFor} from './acting.mjs';
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const mix=(a,b,t)=>a+(b-a)*t;
const moods={
 normal:[1,0,0,0],happy:[.91,-2,0,1],confused:[.85,-1,4,-.7],
 surprised:[1.09,-5,-4,.1],angry:[.88,1,5,-1],panic:[1.06,-4,-3,-.5]
};
function target(scene,id){
 if(!scene)return {eye:1,browY:0,browR:0,mood:0,gx:0,gy:0,amp:0};
 const r=roleFor(scene,id),active=scene.speaker===id;
 const [eye,browY,browR,mood]=moods[r.emotion]??moods.normal;
 const sign=id==='a'?1:-1;
 const gx=r.pose==='think'?0:r.pose==='point'?sign*2:!active?sign*3:0;
 return {eye,browY,browR,mood,gx,gy:r.pose==='think'?2:0,amp:active?1:.35};
}
export function actingAt(scene,previous,frame,id){
 const local=scene?frame-scene.start:0, t=frame/30, a=target(previous,id),b=target(scene,id),fade=ease(local/12);
 const o=Object.fromEntries(Object.keys(b).map(k=>[k,mix(a[k],b[k],fade)]));
 const active=scene?.speaker===id&&local<scene.audioFrames, role=scene?roleFor(scene,id):{};
 const pulse=(start,len)=>local>=start&&local<=start+len?Math.sin(Math.PI*(local-start)/len)**2:0;
 const nod=!active&&role.motion==='bounce'?pulse(Math.floor((scene?.audioFrames??60)*.36),24):0;
 const gesture=active&&(role.pose==='point'||role.pose==='raise')?pulse(8,40):0;
 o.gx=Math.round(clamp(o.gx,-3,3));o.gy=Math.round(clamp(o.gy,0,2));
 o.nod=nod;o.gesture=gesture;
 o.ears=Math.round(clamp(Math.sin(t*2.5)*(.7+1.1*o.amp)+gesture*2,-4,4));
 o.hand=Math.round(clamp(Math.sin(t*2.2)*o.amp+gesture*3,-4,4));
 return o;
}
export function gazeName(name,gx,gy){return gx===0&&gy===0?name:name+'_g'+gx+'_'+gy}
