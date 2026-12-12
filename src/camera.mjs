import {WIDTH,HEIGHT} from './model.mjs';
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const point=p=>p&&[p.x,p.y].every(v=>Number.isFinite(v)&&v>=0&&v<=1);
export const ANCHORS=Object.freeze({HEAD:{x:.5,y:.15},FACE:{x:.5,y:.29},MOUTH:{x:.5,y:.36},HAND:{x:.77,y:.57},BODY:{x:.5,y:.65},FEET:{x:.5,y:.97}});
export function fittedActorBox(l){
 const [w,h]=l.portraitSize??[l.width,l.height];
 const s=Math.min(l.width/w,l.height/h);
 return {x:l.x+(l.width-w*s)/2,y:l.y+(l.height-h*s),width:w*s,height:h*s};
}
export function anchorBox(target,prop){
 const r=fittedActorBox(target),p=target.anchors?.[prop.anchor]??ANCHORS[prop.anchor];
 check(point(p),'Unknown or invalid anchor '+prop.anchor);
 const mirror=target.flip===true&&prop.mirrorWithActor!==false;
 return {x:r.x+(mirror?1-p.x-prop.x-prop.width:p.x+prop.x)*r.width,y:r.y+(p.y+prop.y)*r.height,width:prop.width*r.width,height:prop.height*r.height,flip:Boolean(prop.flip)!==mirror};
}
export function validateAnchors(a){
 check(a&&typeof a==='object'&&!Array.isArray(a)&&Object.values(a).every(point),'Invalid actor anchors');
 return a;
}
export const SHOTS=Object.freeze({FULL:{y:.5,height:1},MEDIUM:{y:.38,height:.72},BUST:{y:.29,height:.55},CLOSE_UP:{y:.25,height:.4},EXTREME_CLOSE_UP:{y:.3,height:.23}});
export function compileCameras(input,layers,anchor,duration){
 if(input===undefined)return [];
 check(Array.isArray(input),'Invalid cameras');
 const result=input.map(c=>{
  const from=anchor(c.from),to=anchor(c.to);
  check(Number.isSafeInteger(from)&&Number.isSafeInteger(to)&&from>=0&&to>from&&to<=duration,'Invalid camera interval');
  if(c.shot==='WIDE'||c.shot==='TWO_SHOT')return {from,to,scale:1,x:0,y:0};
  const l=layers.find(l=>l.id===c.target);
  check(l&&l.from<=from&&l.to>=to,'Invalid camera target');
  const r=l.type==='portrait'||l.actorId?fittedActorBox(l):l;
  const p=c.shot==='OBJECT'?{y:.5,height:1}:SHOTS[c.shot];
  check(p,'Unknown shot '+c.shot);
  const focus=c.focus??{x:.5,y:p.y};
  check(point(focus),'Invalid camera focus');
  const scale=c.scale??clamp((c.shot==='FULL'?HEIGHT*.9:HEIGHT*.75)/(r.height*p.height),1,4);
  check(Number.isFinite(scale)&&scale>=1&&scale<=6,'Invalid camera scale');
  const cx=r.x+(l.flip?1-focus.x:focus.x)*r.width,cy=r.y+focus.y*r.height;
  return {from,to,scale,x:clamp(WIDTH/2-cx*scale,WIDTH*(1-scale),0),y:clamp(HEIGHT*.43-cy*scale,HEIGHT*(1-scale),0)};
 }).sort((a,b)=>a.from-b.from);
 for(let i=1;i<result.length;i++)check(result[i-1].to<=result[i].from,'Overlapping camera shots');
 return result;
}
export function cameraAt(cameras,frame){return cameras.find(c=>c.from<=frame&&frame<c.to)??{scale:1,x:0,y:0};}
