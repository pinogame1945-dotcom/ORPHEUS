// Deterministic frame-addressable motion tracks. No mutable playback state.
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
const range=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export const IDENTITY=Object.freeze({x:0,y:0,scale:1,rotation:0,opacity:1,scaleX:1,scaleY:1});
const easings={
 linear:t=>t, hold:()=>0, smooth:t=>t*t*(3-2*t),
 easeIn:t=>t*t, easeOut:t=>1-(1-t)*(1-t),
 back:t=>1+2.70158*(t-1)**3+1.70158*(t-1)**2
};
const bounds={x:[-7680,7680],y:[-4320,4320],scale:[.05,8],scaleX:[.05,8],scaleY:[.05,8],rotation:[-3600,3600],opacity:[0,1]};
// Analytic damped oscillator. Duration is the physical time per segment.
// Endpoint correction makes the normalized segment land exactly on its target.
export function springProgress(p,{mass=1,stiffness=170,damping=12,seconds=.6}={}){
 const w=Math.sqrt(stiffness/mass),a=damping/(2*mass);
 const response=t=>{
  const d=w*w-a*a;
  if(Math.abs(d)<1e-8)return 1-Math.exp(-a*t)*(1+a*t);
  if(d>0){const q=Math.sqrt(d);return 1-Math.exp(-a*t)*(Math.cos(q*t)+a/q*Math.sin(q*t));}
  const q=Math.sqrt(-d),r1=-a+q,r2=-a-q;
  return 1-(r2*Math.exp(r1*t)-r1*Math.exp(r2*t))/(r2-r1);
 };
 if(p===0||p===1)return p;
 return response(p*seconds)+p*(1-response(seconds));
}
function springConfig(v){
 check(obj(v)&&Object.keys(v).every(k=>['mass','stiffness','damping','seconds'].includes(k)),'Invalid spring settings');
 const s={mass:1,stiffness:170,damping:12,seconds:.6,...v};
 check(range(s.mass,.1,10)&&range(s.stiffness,1,1000)&&range(s.damping,0,100)&&range(s.seconds,.05,5),'Invalid spring parameter');
 return s;
}
export function compileMotionTracks(input,layers,anchor,duration){
 if(input===undefined)return [];
 check(Array.isArray(input)&&input.length<=2000,'Invalid motion tracks');
 const byId=new Map(layers.map(l=>[l.id,l]));
 const tracks=input.map(t=>{
  check(obj(t)&&Object.keys(t).every(k=>['target','from','to','pivot','repeat','direction','keyframes'].includes(k)),'Invalid motion track');
  const camera=t.target==='@camera',l=byId.get(t.target);
  check(camera||l&&!l.attachTo,'Invalid motion target '+t.target);
  const from=t.from===undefined?(camera?0:l.from):anchor(t.from);
  const to=t.to===undefined?(camera?duration:l.to):anchor(t.to);
  check(Number.isSafeInteger(from)&&Number.isSafeInteger(to)&&from>=0&&to>from&&to<=duration&&(camera||from>=l.from&&to<=l.to),'Invalid motion interval');
  const repeat=t.repeat??1,direction=t.direction??'normal';
  check(Number.isSafeInteger(repeat)&&repeat>=1&&repeat<=120&&to-from>=2*repeat,'Motion needs at least two frames per cycle');
  check(['normal','pingpong'].includes(direction),'Invalid motion direction');
  const pivot=t.pivot??{x:.5,y:.5};
  check(obj(pivot)&&Object.keys(pivot).length===2&&range(pivot.x,0,1)&&range(pivot.y,0,1)&&(!camera||t.pivot===undefined),'Invalid motion pivot');
  check(Array.isArray(t.keyframes)&&t.keyframes.length>=2&&t.keyframes.length<=120,'Invalid keyframe count');
  let prev=-1,value={...IDENTITY};
  const keyframes=t.keyframes.map(k=>{
   check(obj(k)&&Object.keys(k).every(p=>p==='at'||p==='ease'||p==='spring'||Object.hasOwn(bounds,p))&&range(k.at,0,1)&&k.at>prev,'Invalid/unsorted keyframe');
   const ease=k.ease??'smooth';check(ease==='spring'||Object.hasOwn(easings,ease),'Invalid motion easing');
   check(k.spring===undefined||ease==='spring','Spring settings require spring ease');
   const spring=ease==='spring'?springConfig(k.spring??{}):undefined;
   for(const p of Object.keys(bounds))if(k[p]!==undefined){
    check((!camera||!['rotation','opacity','scaleX','scaleY'].includes(p))&&range(k[p],...bounds[p]),'Invalid motion value '+p);
    value={...value,[p]:k[p]};
   }
   prev=k.at;return {at:k.at,ease,...value,...(spring?{spring}:{})};
  });
  check(keyframes[0].at===0&&keyframes.at(-1).at===1,'Motion must include at=0 and at=1');
  return {target:t.target,from,to,pivot:{...pivot},repeat,direction,keyframes};
 }).sort((a,b)=>a.from-b.from);
 const last=new Map();
 for(const t of tracks){check((last.get(t.target)??0)<=t.from,'Overlapping motion tracks '+t.target);last.set(t.target,t.to);}
 return tracks;
}
export function sampleMotion(t,frame){
 const len=t.to-t.from,offset=frame-t.from;
 if(offset<0||offset>=len)return null;
 const cycle=Math.min(t.repeat-1,Math.floor(offset*t.repeat/len));
 const start=Math.ceil(cycle*len/t.repeat),end=Math.ceil((cycle+1)*len/t.repeat);
 let p=(offset-start)/(end-start-1);
 if(t.direction==='pingpong'&&cycle%2)p=1-p;
 const keys=t.keyframes;
 const bIndex=keys.findIndex(k=>k.at>=p);
 const b=keys[bIndex<0?keys.length-1:bIndex];
 if(bIndex<=0||b.at===p)return {...Object.fromEntries(Object.keys(bounds).map(k=>[k,b[k]??IDENTITY[k]])),pivot:t.pivot};
 const a=keys[bIndex-1],u=(p-a.at)/(b.at-a.at),f=a.ease==='spring'?springProgress(u,a.spring):easings[a.ease](u);
 const v=Object.fromEntries(Object.keys(bounds).map(k=>[k,clamp((a[k]??IDENTITY[k])+((b[k]??IDENTITY[k])-(a[k]??IDENTITY[k]))*f,...bounds[k])]));
 return {...v,pivot:t.pivot};
}
export function motionAt(tracks,target,frame){
 const t=tracks.find(t=>t.target===target&&t.from<=frame&&frame<t.to);
 return t?sampleMotion(t,frame):null;
}
