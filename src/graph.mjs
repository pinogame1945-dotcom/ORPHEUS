// Affine transforms and frame-addressable graph evaluation. No playback state.
import {layerFx} from './effects.mjs';
import {motionAt} from './keyframes.mjs';
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
const num=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b;
const unit=v=>num(v,0,1);
const color=v=>typeof v==='string'&&(/^#[0-9a-f]{6}$/i.test(v)||v==='none');
const identity=()=>[1,0,0,1,0,0];
export function multiply(a,b){
 return [a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
}
export function transformPoint(m,p){return {x:m[0]*p.x+m[2]*p.y+m[4],y:m[1]*p.x+m[3]*p.y+m[5]};}
function affine(x,y,scale,rotation,p,scaleY=scale){
 const a=rotation*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
 const xx=c*scale,xy=s*scale,yx=-s*scaleY,yy=c*scaleY;
 return [xx,xy,yx,yy,x+p.x-xx*p.x-yx*p.y,y+p.y-xy*p.x-yy*p.y];
}
const center=l=>({x:l.x+l.width/2,y:l.y+l.height/2});
const contains=(a,b)=>a.from<=b.from&&a.to>=b.to;
const world=l=>!l.screenSpace&&!l.captionLines;
export function compileGraphGeometry(layers){
 const byId=new Map(layers.map(l=>[l.id,l])),done=new Set(),active=new Set();
 function visit(l){
  if(done.has(l.id))return;
  check(!active.has(l.id),'Cyclic graph parent '+l.id);active.add(l.id);
  if(l.parentId!==undefined){
   const p=byId.get(l.parentId);
   check(p&&p!==l&&p.type!=='path'&&!p.attachTo&&!l.attachTo&&l.type!=='path'&&world(p)&&world(l)&&contains(p,l),'Invalid graph parent '+l.id);
   visit(p);l.x+=p.x;l.y+=p.y;
   check(Number.isFinite(l.x)&&Number.isFinite(l.y),'Invalid accumulated graph coordinates');
  }
  active.delete(l.id);done.add(l.id);
 }
 for(const l of layers)visit(l);
}
export function compileShape(raw){
 check(obj(raw)&&Object.keys(raw).every(k=>['kind','fill','stroke','strokeWidth','radius','points'].includes(k)),'Invalid shape');
 const kind=raw.kind,fill=raw.fill??'#ffffff',stroke=raw.stroke??'none',strokeWidth=raw.strokeWidth??0,radius=raw.radius??0;
 check(['rect','ellipse','polygon'].includes(kind)&&color(fill)&&color(stroke)&&num(strokeWidth,0,100)&&num(radius,0,.5),'Invalid shape style');
 let points;
 if(kind==='polygon'){
  check(Array.isArray(raw.points)&&raw.points.length>=3&&raw.points.length<=64&&raw.points.every(p=>obj(p)&&unit(p.x)&&unit(p.y)),'Invalid polygon points');
  points=raw.points.map(p=>({x:p.x,y:p.y}));
 }else check(raw.points===undefined,'Points require polygon');
 return {kind,fill,stroke,strokeWidth,radius,...(points?{points}:{})};
}
export function compileGraphLinks(layers,anchor,effects,motions){
 const byId=new Map(layers.map(l=>[l.id,l]));
 const dependencies=new Map();
 for(const l of layers){
  const deps=[];if(l.parentId)deps.push(l.parentId);if(l.attachTo)deps.push(l.attachTo);
  if(l.type==='path'){
   check(!l.parentId&&!l.attachTo&&!l.pathFollow&&world(l),'Path must be world-space root');
   check(!effects.some(e=>e.target===l.id)&&!motions.some(m=>m.target===l.id),'Use path draw instead of path transform');
   const p=l.path;
   check(obj(p)&&Object.keys(p).every(k=>['kind','points','stroke','strokeWidth','arrow','draw'].includes(k)),'Invalid path '+l.id);
   const kind=p.kind??'polyline',stroke=p.stroke??'#ffffff',strokeWidth=p.strokeWidth??5,arrow=p.arrow??false;
   check(['polyline','cubic'].includes(kind)&&color(stroke)&&stroke!=='none'&&num(strokeWidth,1,100)&&typeof arrow==='boolean','Invalid path style');
   check(Array.isArray(p.points)&&(kind==='cubic'?p.points.length===4:p.points.length>=2&&p.points.length<=64),'Invalid path points');
   const points=p.points.map(q=>{
    check(obj(q)&&Object.keys(q).every(k=>['x','y','target'].includes(k)),'Invalid path point');
    if(q.target!==undefined){
     const target=byId.get(q.target);
     check(target&&target.type!=='path'&&world(target)&&contains(target,l)&&unit(q.x)&&unit(q.y),'Invalid path anchor '+l.id);
     deps.push(q.target);return {target:q.target,x:q.x,y:q.y};
    }
    check(num(q.x,-7680,7680)&&num(q.y,-4320,4320),'Invalid path coordinate');return {x:q.x,y:q.y};
   });
   let draw;
   if(p.draw!==undefined){
    check(obj(p.draw)&&Object.keys(p.draw).every(k=>['from','to'].includes(k)),'Invalid draw interval');
    draw={from:p.draw.from===undefined?l.from:anchor(p.draw.from),to:p.draw.to===undefined?l.to:anchor(p.draw.to)};
    check(Number.isSafeInteger(draw.from)&&Number.isSafeInteger(draw.to)&&contains(l,draw)&&draw.to-draw.from>=2,'Invalid draw timing');
   }
   l.path={kind,stroke,strokeWidth,arrow,points,...(draw?{draw}:{})};
  }
  if(l.pathFollow!==undefined){
   const p=l.pathFollow;
   check(obj(p)&&Object.keys(p).every(k=>['path','from','to','start','end','rotate'].includes(k))&&!l.parentId&&!l.attachTo&&l.type!=='path'&&world(l),'Invalid path follower '+l.id);
   const path=byId.get(p.path);
   const from=p.from===undefined?l.from:anchor(p.from),to=p.to===undefined?l.to:anchor(p.to);
   const start=p.start??0,end=p.end??1,rotate=p.rotate??false;
   check(path?.type==='path'&&contains(path,l)&&Number.isSafeInteger(from)&&Number.isSafeInteger(to)&&contains(l,{from,to})&&to-from>=2&&unit(start)&&unit(end)&&typeof rotate==='boolean','Invalid path follower timing or target');
   l.pathFollow={path:p.path,from,to,start,end,rotate};deps.push(p.path);
  }
  dependencies.set(l.id,deps);
 }
 const done=new Set(),active=new Set();
 function visit(id){
  if(done.has(id))return;
  check(!active.has(id),'Cyclic graph dependency '+id);active.add(id);
  for(const d of dependencies.get(id)??[])visit(d);
  active.delete(id);done.add(id);
 }
 for(const id of dependencies.keys())visit(id);
}
export function pathGeometry(points,kind='polyline'){
 let samples=points;
 if(kind==='cubic'){
  const [a,b,c,d]=points;samples=Array.from({length:97},(_,i)=>{
   const t=i/96,u=1-t;
   return {x:u*u*u*a.x+3*u*u*t*b.x+3*u*t*t*c.x+t*t*t*d.x,y:u*u*u*a.y+3*u*u*t*b.y+3*u*t*t*c.y+t*t*t*d.y};
  });
 }
 let length=0;const distances=[0];
 for(let i=1;i<samples.length;i++){length+=Math.hypot(samples[i].x-samples[i-1].x,samples[i].y-samples[i-1].y);distances.push(length);}
 return {samples,distances,length};
}
export function samplePath(g,p){
 const distance=Math.max(0,Math.min(1,p))*g.length;
 if(!g.length)return {...g.samples[0],angle:0};
 let i=1;while(i<g.samples.length-1&&(g.distances[i]<distance||g.distances[i]===g.distances[i-1]))i++;
 const a=g.samples[i-1],b=g.samples[i],d=g.distances[i]-g.distances[i-1],u=d?(distance-g.distances[i-1])/d:1;
 return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,angle:Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI};
}
export function partialPath(g,p){
 if(p<=0||!g.length)return [];
 if(p>=1)return g.samples;
 const n=p*g.length;return [...g.samples.filter((_,i)=>g.distances[i]<n),samplePath(g,p)];
}
const progress=(from,to,f)=>Math.max(0,Math.min(1,(f-from)/Math.max(1,to-from-1)));
export function graphAt(layers,effects,motions,frame){
 const byId=new Map(layers.map(l=>[l.id,l])),states=new Map(),paths=new Map();
 function getPath(l){
  if(paths.has(l.id))return paths.get(l.id);
  const points=l.path.points.map(p=>{
   if(!p.target)return p;
   const t=byId.get(p.target);return transformPoint(state(t).matrix,{x:t.x+(t.flip?1-p.x:p.x)*t.width,y:t.y+p.y*t.height});
  });
  const g=pathGeometry(points,l.path.kind),visible=l.path.draw?progress(l.path.draw.from,l.path.draw.to,frame):1;
  const result={...g,visible};paths.set(l.id,result);return result;
 }
 function state(l){
  if(states.has(l.id))return states.get(l.id);
  if(l.attachTo){const v=state(byId.get(l.attachTo));states.set(l.id,v);return v;}
  const f=layerFx(effects,l.id,frame),m=motionAt(motions,l.id,frame);
  let matrix=affine(f.x,f.y,f.scale,0,center(l)),opacity=f.opacity;
  if(m){matrix=multiply(matrix,affine(m.x,m.y,m.scale*(m.scaleX??1),m.rotation,{x:l.x+l.width*m.pivot.x,y:l.y+l.height*m.pivot.y},m.scale*(m.scaleY??1)));opacity*=m.opacity;}
  if(l.parentId){const p=byId.get(l.parentId),v=state(p);matrix=multiply(v.matrix,matrix);opacity*=v.opacity*(p.opacity??1);}
  if(l.pathFollow){
   const p=l.pathFollow,g=getPath(byId.get(p.path)),u=progress(p.from,p.to,frame),point=samplePath(g,p.start+(p.end-p.start)*u),c=transformPoint(matrix,center(l));
   const angle=p.rotate?point.angle+(p.end<p.start?180:0):0;
   matrix=multiply(affine(point.x-c.x,point.y-c.y,1,angle,c),matrix);
  }
  const v={matrix,opacity};states.set(l.id,v);return v;
 }
 return {state:id=>state(byId.get(id)),path:id=>getPath(byId.get(id))};
}

export function graphMode(layers){return layers.some(l=>l.parentId||l.pathFollow||l.type==='group'||l.type==='path');}
