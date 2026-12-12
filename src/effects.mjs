import {WIDTH,HEIGHT} from './model.mjs';
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const finite=Number.isFinite,int=Number.isSafeInteger;
const range=(v,min,max)=>finite(v)&&v>=min&&v<=max;
const color=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
const clamp=v=>Math.max(0,Math.min(1,v));
const lerp=(a,b,p)=>a+(b-a)*p;
export function compileEffects(config,layers,anchor,duration,ids){
 if(config===undefined)return [];
 check(Array.isArray(config)&&config.length<=2000,'Invalid effects');
 const byId=new Map(layers.map(l=>[l.id,l]));
 return config.map((e,i)=>{
  check(e&&typeof e.id==='string'&&e.id&&!ids.has(e.id),'Duplicate/missing effect ID');ids.add(e.id);
  const from=anchor(e.from??0),to=anchor(e.to??'end'),z=e.z??20;
  check(int(from)&&int(to)&&from>=0&&to>from&&to<=duration&&int(z),'Invalid effect interval '+e.id);
  const out={id:e.id,type:e.type,from,to,z,order:200000+i};
  if(e.type==='fade'||e.type==='zoom'){
   const target=byId.get(e.target);check(target&&!target.attachTo&&from>=target.from&&to<=target.to,'Invalid effect target '+e.id);
   const min=e.type==='fade'?0:.25,max=e.type==='fade'?1:4;
   check(range(e.start,min,max)&&range(e.end,min,max),'Invalid effect endpoints '+e.id);
   check(e.ease===undefined||['linear','smooth'].includes(e.ease),'Invalid easing');
   return {...out,target:e.target,start:e.start,end:e.end,ease:e.ease??'smooth',hold:e.hold??false};
  }
  if(e.type==='move'||e.type==='actor_shake'){
   const target=byId.get(e.target);check(target&&!target.attachTo&&(e.type==='move'||target.type==='portrait'||target.actorId)&&from>=target.from&&to<=target.to,'Invalid actor motion target '+e.id);
   if(e.type==='move'){
    const a=e.start,b=e.end;
    check(a&&b&&[a.x,a.y,b.x,b.y].every(v=>range(v,-1920,1920)),'Invalid move endpoints');
    check(e.ease===undefined||['linear','smooth'].includes(e.ease),'Invalid easing');
    return {...out,target:e.target,start:{x:a.x,y:a.y},end:{x:b.x,y:b.y},ease:e.ease??'smooth',hold:e.hold??false};
   }
   const amplitude=e.amplitude??16,frequency=e.frequency??2;
   check(range(amplitude,0,100)&&range(frequency,.1,3),'Invalid actor shake');
   return {...out,target:e.target,amplitude,frequency};
  }
  if(e.type==='shake'){
   const amplitude=e.amplitude??12,frequency=e.frequency??2;
   check(range(amplitude,0,60)&&range(frequency,.1,3),'Invalid shake '+e.id);
   return {...out,amplitude,frequency};
  }
  if(e.type==='dim'){
   const opacity=e.opacity??.65,fill=e.color??'#000000';
   check(range(opacity,0,1)&&color(fill),'Invalid dim '+e.id);
   return {...out,opacity,color:fill};
  }
  if(e.type==='spotlight'){
   const r=e.rect,opacity=e.opacity??.72,fill=e.color??'#000000';
   check(r&&[r.x,r.y,r.width,r.height].every(finite)&&r.x>=0&&r.y>=0&&r.width>0&&r.height>0&&r.x+r.width<=WIDTH&&r.y+r.height<=HEIGHT&&range(opacity,0,1)&&color(fill),'Invalid spotlight '+e.id);
   return {...out,rect:{x:r.x,y:r.y,width:r.width,height:r.height},opacity,color:fill};
  }
  if(e.type==='radial'){
   const cx=e.cx??WIDTH/2,cy=e.cy??HEIGHT/2,count=e.count??32,radius=e.radius??280,opacity=e.opacity??.8,fill=e.color??'#111111';
   check(range(cx,0,WIDTH)&&range(cy,0,HEIGHT)&&int(count)&&range(count,8,96)&&range(radius,20,1400)&&range(opacity,0,1)&&color(fill),'Invalid radial '+e.id);
   return {...out,cx,cy,count,radius,opacity,color:fill};
  }
  if(e.type==='time_skip'){
   check(typeof e.text==='string'&&e.text.trim()&&Array.from(e.text).length<=80,'Invalid time skip');
   const fill=e.color??'#ffffff',background=e.background??'#000000',fontSize=e.fontSize??80;
   check(color(fill)&&color(background)&&range(fontSize,20,120),'Invalid time skip style');
   return {...out,text:e.text,color:fill,background,fontSize};
  }
  if(e.type==='comments'){
   const x=e.x??520,y=e.y??100,width=e.width??880,height=e.height??360,rowHeight=e.rowHeight??72,fontSize=e.fontSize??36,interval=e.interval??15;
   check([x,y,width,height,rowHeight,fontSize].every(finite)&&x>=0&&y>=0&&width>0&&height>0&&x+width<=WIDTH&&y+height<=HEIGHT&&fontSize>=16&&rowHeight>=fontSize*1.5&&height>=rowHeight&&int(interval)&&interval>0,'Invalid comment layout');
   check(Array.isArray(e.items)&&e.items.length>0&&e.items.length<=100&&e.items.every(t=>typeof t==='string'&&t.trim()&&!/[\r\n]/.test(t)&&Array.from(t).length*fontSize*1.08<=width-40),'Invalid comment text');
   check((e.items.length-1)*interval<to-from,'Comment reveal exceeds effect interval');
   return {...out,x,y,width,height,rowHeight,fontSize,interval,items:e.items.slice()};
  }
  throw Error('Unknown effect '+e.type);
 }).map(e=>{check(e.hold===undefined||typeof e.hold==='boolean','Invalid hold flag');return e;});
}
export function progress(e,frame){
 const p=clamp((frame-e.from)/Math.max(1,e.to-e.from-1));
 return e.ease==='linear'?p:p*p*(3-2*p);
}
export function layerFx(effects,id,frame){
 let opacity=1,scale=1,x=0,y=0;
 for(const e of effects){
  if(e.target!==id||frame<e.from||(frame>=e.to&&!e.hold))continue;
  if(e.type==='move'){const p=progress(e,frame);x+=lerp(e.start.x,e.end.x,p);y+=lerp(e.start.y,e.end.y,p);continue;}
  if(e.type==='actor_shake'){const f=frame-e.from,a=e.amplitude*(1-progress(e,frame));x+=Math.sin(f*e.frequency)*a;y+=Math.sin(f*e.frequency*1.37)*a*.55;continue;}
  const v=lerp(e.start,e.end,progress(e,frame));
  if(e.type==='fade')opacity*=v;
  if(e.type==='zoom')scale*=v;
 }
 return {opacity,scale,x,y};
}
export function shakeFx(effects,frame){
 let x=0,y=0,pad=0;
 for(const e of effects){
  if(e.type!=='shake'||frame<e.from||frame>=e.to)continue;
  const f=frame-e.from,decay=1-progress(e,frame),a=e.amplitude*decay;
  x+=Math.sin(f*e.frequency)*a;y+=Math.sin(f*e.frequency*1.37)*a*.55;pad+=a;
 }
 return {x,y,scale:1+2*pad/Math.min(WIDTH,HEIGHT)};
}
export function activeOverlays(effects,frame){
 return effects.filter(e=>!['fade','zoom','shake','move','actor_shake'].includes(e.type)&&frame>=e.from&&frame<e.to);
}
export function commentRows(e,frame){
 const n=Math.min(e.items.length,Math.max(0,1+Math.floor((frame-e.from)/e.interval)));
 const capacity=Math.floor(e.height/e.rowHeight);
 return e.items.slice(Math.max(0,n-capacity),n);
}
export function radialPoints(e,i){
 const angle=i*Math.PI*2/e.count;
 const spread=(.18+(i%5)*.035)*Math.PI*2/e.count;
 const inner=e.radius*(.9+(i%7)*.04),outer=Math.hypot(WIDTH,HEIGHT)*1.6;
 const p=(r,a)=>[e.cx+Math.cos(a)*r,e.cy+Math.sin(a)*r].map(v=>v.toFixed(2)).join(',');
 return [p(inner,angle),p(outer,angle-spread),p(outer,angle+spread)].join(' ');
}
