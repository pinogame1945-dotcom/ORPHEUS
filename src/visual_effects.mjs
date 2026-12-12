// Stateless visual effects. Deterministic seeds; no per-frame random state.
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const num=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b;
const col=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
const point=(v,a,b)=>num(v,a,b);
export const FILTER_TYPES=['glow','shadow','blur','audioPulse'];
export function compileVisualEffects(input,layers,anchor,duration,ids){
 if(input===undefined)return [];
 check(Array.isArray(input)&&input.length<=2000,'Invalid visual effects');
 const byId=new Map(layers.map(l=>[l.id,l]));
 return input.map(e=>{
  check(e&&typeof e.id==='string'&&e.id&&!ids.has(e.id),'Duplicate visual effect id');ids.add(e.id);
  const from=anchor(e.from??0),to=anchor(e.to??'end');
  check(Number.isSafeInteger(from)&&Number.isSafeInteger(to)&&from>=0&&to<=duration&&to>from,'Invalid visual effect interval');
  const base={id:e.id,type:e.type,from,to};
  const color=e.color??'#ffffff';check(col(color),'Invalid visual effect color');
  if(FILTER_TYPES.includes(e.type)||e.type==='parallax'){
   const l=byId.get(e.target);
   check(l&&!['group','path'].includes(l.type)&&from>=l.from&&to<=l.to,'Invalid visual effect target');
   if(e.type==='parallax'){
    const factor=e.factor??.5;check(num(factor,0,2)&&!l.screenSpace&&!l.captionLines&&!l.parentId&&!l.attachTo&&!l.pathFollow&&!layers.some(c=>c.parentId===l.id||c.attachTo===l.id||c.path?.points?.some(p=>p.target===l.id)),'Parallax requires an isolated world-space root layer');
    return {...base,target:e.target,factor};
   }
   const radius=e.radius??12,x=e.x??8,y=e.y??8,strength=e.strength??1;
   check(num(radius,0,80)&&num(x,-100,100)&&num(y,-100,100)&&num(strength,0,3),'Invalid filter values');
   return {...base,target:e.target,color,radius,x,y,strength};
  }
  const opacity=e.opacity??1;check(num(opacity,0,1),'Invalid visual opacity');
  if(['fadeColor','flash','wipe','slide'].includes(e.type)){
   const direction=e.direction??'left',mode=e.mode??'through';
   check(['left','right','up','down'].includes(direction)&&['in','out','through'].includes(mode),'Invalid transition direction/mode');
   return {...base,color,opacity,direction,mode};
  }
  if(['particles','smoke','flame','shockwave'].includes(e.type)){
   const x=e.x??960,y=e.y??540,radius=e.radius??220,count=e.count??40,seed=e.seed??1;
   check(point(x,-1920,3840)&&point(y,-1080,2160)&&num(radius,1,1600)&&Number.isSafeInteger(count)&&num(count,1,120)&&Number.isSafeInteger(seed)&&num(seed,0,2147483647),'Invalid particle config');
   return {...base,color,opacity,x,y,radius,count,seed};
  }
  throw Error('Unknown visual effect '+e.type);
 });
}
const active=(e,f)=>e.from<=f&&f<e.to;
export const visualProgress=(e,f)=>Math.max(0,Math.min(1,(f-e.from)/Math.max(1,e.to-e.from-1)));
export function transitionCoverage(e,f){
 const p=visualProgress(e,f);
 if(e.type==='flash')return (1-p)*e.opacity;
 return (e.mode==='in'?1-p:e.mode==='out'?p:1-Math.abs(2*p-1))*e.opacity;
}
function random(seed,i){
 let x=(seed+Math.imul(i+1,0x9e3779b9))|0;x^=x>>>16;x=Math.imul(x,0x21f0aaad);x^=x>>>15;x=Math.imul(x,0x735a2d97);x^=x>>>15;return (x>>>0)/4294967296;
}
export function particleState(e,f){
 const p=visualProgress(e,f);
 return Array.from({length:e.count},(_,i)=>{
  const angle=random(e.seed,i*3)*Math.PI*2,dist=e.radius*(.25+.75*random(e.seed,i*3+1)),s=random(e.seed,i*3+2);
  const rising=e.type==='smoke'||e.type==='flame';
  const t=rising?(p+s)%1:p;
  return {x:e.x+(rising?Math.cos(angle)*dist*.3*t:Math.cos(angle)*dist*t),y:e.y+(rising?-dist*t:Math.sin(angle)*dist*t),r:e.type==='smoke'?12+45*t:e.type==='flame'?4+18*(1-t):3+7*s,opacity:e.opacity*(1-t)*(rising?Math.min(1,t*8):1)};
 });
}
export function filterAt(effects,id,frame,speech){
 const e=effects.filter(e=>e.target===id&&active(e,frame)),parts=[];
 for(const f of e){
  if(f.type==='blur')parts.push('blur('+f.radius+'px)');
  if(f.type==='glow')parts.push('drop-shadow(0 0 '+f.radius+'px '+f.color+')');
  if(f.type==='shadow')parts.push('drop-shadow('+f.x+'px '+f.y+'px '+f.radius+'px '+f.color+')');
  if(f.type==='audioPulse'){
   const s=speech.find(s=>s.from<=frame&&frame<s.to),v=s?.mouth?.[frame-s.from]??0;
   parts.push('brightness('+(1+v*f.strength)+')');
  }
 }
 return parts.length?parts.join(' '):undefined;
}
export function cameraFor(effects,id,frame,camera){
 const e=effects.find(e=>e.type==='parallax'&&e.target===id&&active(e,frame));
 if(!e)return camera;
 return {x:camera.x*e.factor,y:camera.y*e.factor,scale:Math.max(.05,1+(camera.scale-1)*e.factor)};
}
export function activeVisualOverlays(effects,frame){return effects.filter(e=>!e.target&&active(e,frame));}
