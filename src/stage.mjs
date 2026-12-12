import {FPS, WIDTH, HEIGHT, CAST} from './model.mjs';
import {roleFor} from './acting.mjs';
import {mouthAt, blinkAt} from './motion.mjs';

const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const int=(n)=>Number.isSafeInteger(n);
export function assetPath(s){
 check(typeof s==='string' && /^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)+$/.test(s),'Invalid asset path: '+s);
 return s;
}
export function compileStage(plan,legacy){
 check(plan?.version===1 && Array.isArray(plan.speech) && plan.speech.length && Array.isArray(plan.layers),'Invalid stage plan');
 check(Array.isArray(legacy?.scenes),'Missing prepared dialogue');
 let cursor=0;
 const speech=plan.speech.map((s,i)=>{
  const source=legacy.scenes[s.line],gap=s.gapAfterFrames??0;
  check(int(s.line)&&source&&int(gap)&&gap>=0,'Invalid speech '+i);
  check(int(source.audioFrames)&&source.audioFrames>0&&Array.isArray(source.mouth),'Invalid prepared speech '+i);
  const out={line:s.line,speaker:source.speaker,text:source.text,audio:assetPath(source.audio),mouth:source.mouth,from:cursor,to:cursor+source.audioFrames};
  cursor=out.to+gap;return out;
 });
 const durationInFrames=cursor;
 check(durationInFrames>0&&durationInFrames<=FPS*3600,'Invalid stage duration');
 function anchor(a){
  if(a==='end')return durationInFrames;
  if(int(a))return a;
  check(a&&int(a.speech)&&speech[a.speech]&&['start','end'].includes(a.edge)&&int(a.offset??0),'Invalid anchor');
  return speech[a.speech][a.edge==='start'?'from':'to']+(a.offset??0);
 }
 const ids=new Set();
 const layers=plan.layers.map((l,i)=>{
  check(l&&typeof l.id==='string'&&l.id&&!ids.has(l.id),'Duplicate/missing layer id');ids.add(l.id);
  const from=anchor(l.from??0),to=anchor(l.to??'end'),z=l.z??0;
  check(int(from)&&int(to)&&from>=0&&to>from&&to<=durationInFrames&&int(z),'Invalid interval '+l.id);
  check(['solid','image','text','portrait'].includes(l.type),'Unknown layer type '+l.id);
  const x=l.x??0,y=l.y??0,width=l.width??WIDTH,height=l.height??HEIGHT;
  check([x,y,width,height].every(Number.isFinite)&&width>0&&height>0,'Invalid geometry '+l.id);
  check(l.opacity===undefined||(Number.isFinite(l.opacity)&&l.opacity>=0&&l.opacity<=1),'Invalid opacity');
  const out={...l,from,to,z,x,y,width,height,order:i};
  if(l.type==='image')assetPath(l.src);
  if(l.type==='solid')check(typeof l.color==='string'&&l.color.length>0,'Missing color');
  if(l.type==='text'){
   if(l.speech!==undefined){check(int(l.speech)&&speech[l.speech],'Invalid text speech');out.text=speech[l.speech].text;}
   check(typeof out.text==='string'&&out.text.length>0,'Missing text '+l.id);
   check(l.fontSize===undefined||(Number.isFinite(l.fontSize)&&l.fontSize>0),'Invalid font size');
  }
  if(l.type==='portrait'){
   check(CAST.includes(l.actor)&&int(l.roleLine)&&legacy.scenes[l.roleLine],'Invalid portrait '+l.id);
   out.role=roleFor(legacy.scenes[l.roleLine],l.actor);
   for(const k of ['flip','blink','lipSync'])check(l[k]===undefined||typeof l[k]==='boolean','Invalid portrait '+k);
  }
  return out;
 }).sort((a,b)=>a.z-b.z||a.order-b.order);
 return {durationInFrames,speech,layers};
}
export function visibleLayers(stage,frame){
 return stage.layers.filter(l=>frame>=l.from&&frame<l.to);
}
export function stagePortraitKey(layer,speech,frame){
 const line=speech.find(s=>s.speaker===layer.actor&&frame>=s.from&&frame<s.to);
 const level=layer.lipSync===false||!line?0:mouthAt(line.mouth,frame-line.from,true);
 const mouth=level<0.12?'closed':level<0.55?'mid':'open';
 const eyes=layer.blink!==false&&blinkAt(frame,layer.actor==='a'?22:57)<0.5?'blink':'eyes';
 return [layer.actor,layer.role.emotion,layer.role.pose,eyes,mouth].join('-');
}
export function stageAssets(stage){
 const assets=new Set(stage.speech.map(s=>s.audio));
 for(const l of stage.layers){
  if(l.type==='image')assets.add(l.src);
  if(l.type==='portrait')for(const eyes of ['eyes','blink'])for(const mouth of ['closed','mid','open'])
   assets.add('generated/cast/'+[l.actor,l.role.emotion,l.role.pose,eyes,mouth].join('-')+'.png');
 }
 return [...assets];
}
