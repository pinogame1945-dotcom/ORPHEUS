// Reusable scene layouts. Coordinates are defaults, not artistic requirements.
import {WIDTH,HEIGHT} from './model.mjs';
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const box=(x,y,width,height)=>({x,y,width,height});
const cap=(x,y,maxWidth,anchorX='left')=>({x,y,maxWidth,anchorX,fontSize:44,maxStack:2,maxLines:2});
const L=box(0,35,700,1130),R=box(1220,35,700,1130);
const LC=cap(45,685,850),RC=cap(1875,685,850,'right'),CC=cap(960,790,1640,'center');
const narration=cap(960,820,1720,'center');
export const FRAMINGS=Object.freeze({FULL_BODY:1,WAIST_UP:.64,BUST_UP:.48,SMALL_GUIDE:.62});
const framed=(x,y,width,height,framing,flip=false)=>({...box(x,y,width,height),framing,flip});
export function frameActor(base,framing,size){
 if(framing===undefined||framing==='FULL_BODY')return {...base};
 check(Object.hasOwn(FRAMINGS,framing),'Unknown actor framing');
 const ratio=size?.[0]>0&&size?.[1]>0?size[0]/size[1]:.58;
 const h=(HEIGHT-base.y)/FRAMINGS[framing],w=h*ratio;
 check(h>0&&w>0,'Invalid cropped actor framing');
 return {x:base.x+(base.width-w)/2,y:base.y,width:w,height:h};
}
function chapterLayers(ch,prefix,from,to){
 check(obj(ch)&&Object.keys(ch).every(k=>['number','title','kicker','subtitle','accent'].includes(k)),'Invalid chapter card');
 const txt=(v,max)=>typeof v==='string'&&v.trim()&&Array.from(v).length<=max&&!/[\r\n\t]/.test(v);
 check(txt(ch.number,16)&&txt(ch.title,32)&&(ch.kicker===undefined||txt(ch.kicker,48))&&(ch.subtitle===undefined||txt(ch.subtitle,48)),'Invalid chapter card text');
 const accent=ch.accent??'#61dfd0';check(/^#[0-9a-f]{6}$/i.test(accent),'Invalid chapter accent');
 const layers=[],effects=[],interval={from,to};
 const solid=(id,x,y,width,height,color,z=1)=>layers.push({id:prefix+id,type:'solid',...box(x,y,width,height),color,z,...interval});
 const text=(id,value,x,y,w,h,fontSize,color)=>layers.push({id:prefix+id,type:'text',text:value,...box(x,y,w,h),fontSize,color,background:'transparent',align:'left',padding:0,z:4,...interval});
 solid('card-panel',100,102,1720,876,'#101e33');
 solid('card-line',100,102,12,876,accent);
 solid('card-rule',184,414,1552,4,'#31475d');
 solid('card-accent',184,784,260,8,accent);
 for(let i=0;i<5;i++)solid('card-tick-'+i,1584+i*31,140,16,4,accent);
 if(ch.kicker)text('card-kicker',ch.kicker,184,156,1552,85,46,'#b6cedb');
 text('card-number',ch.number,184,256,1552,142,94,accent);
 text('card-title',ch.title,184,456,1552,268,104,'#ffffff');
 if(ch.subtitle)text('card-subtitle',ch.subtitle,184,824,1552,90,44,'#b6cedb');
 const len=Math.min(16,to-from);
 for(const l of layers.filter(l=>l.type==='text')){
  effects.push({id:l.id+'-fade',type:'fade',target:l.id,from,to:from+len,start:0,end:1});
  if(l.id.endsWith('card-title'))effects.push({id:l.id+'-move',type:'move',target:l.id,from,to:from+len,start:{x:38,y:0},end:{x:0,y:0}});
 }
 return {layers,effects};
}
export const PRESETS=Object.freeze({
 SOLO:{actors:{right:{...R,flip:true}},media:{},captions:{right:RC}},
 DIALOGUE:{actors:{left:L,right:{...R,flip:true}},media:{},captions:{left:LC,right:RC}},
 EVIDENCE:{actors:{left:box(0,90,540,1000),right:{...box(1380,90,540,1000),flip:true}},media:{center:box(560,90,800,550)},captions:{left:LC,right:RC}},
 NARRATION:{actors:{},media:{center:box(100,60,1720,700)},captions:{narrator:narration}},
 REACTION:{actors:{center:box(360,-220,1200,1650)},media:{},captions:{center:CC}},
 COMMENTARY:{actors:{right:{...box(1260,70,660,1060),flip:true}},media:{},captions:{right:RC},comments:box(65,100,1120,540)},
 COMPARE:{actors:{},media:{left:box(65,85,875,660),right:box(980,85,875,660)},captions:{narrator:narration}},
 DIALOGUE_WAIST:{actors:{left:framed(0,165,560,915,'WAIST_UP'),right:framed(1360,165,560,915,'WAIST_UP',true)},media:{},captions:{left:LC,right:RC}},
 DIALOGUE_BUST:{actors:{left:framed(0,80,650,1000,'BUST_UP'),right:framed(1270,80,650,1000,'BUST_UP',true)},media:{},captions:{left:LC,right:RC}},
 EVIDENCE_WIDE:{actors:{left:framed(0,700,360,380,'SMALL_GUIDE'),right:framed(1560,700,360,380,'SMALL_GUIDE',true)},media:{center:box(80,30,1760,660)},captions:{left:LC,right:RC}},
 EXPLAIN_FULL:{actors:{},media:{center:box(60,35,1800,745)},captions:{narrator:narration}},
 CHAPTER_CARD:{actors:{},media:{},captions:{narrator:narration}}
});
const safeId=v=>typeof v==='string'&&/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(v);
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
function geometry(base,override,allowCrop=false){
 check(override===undefined||obj(override)&&Object.keys(override).every(k=>['x','y','width','height'].includes(k)),'Invalid slot box');
 const g={...base,...override};
 check([g.x,g.y,g.width,g.height].every(Number.isFinite)&&g.width>0&&g.height>0,'Invalid slot dimensions');
 if(!allowCrop)check(g.x>=0&&g.y>=0&&g.x+g.width<=WIDTH&&g.y+g.height<=HEIGHT,'Media slot outside screen');
 else check(g.x<WIDTH&&g.y<HEIGHT&&g.x+g.width>0&&g.y+g.height>0,'Actor slot outside screen');
 return g;
}
function slots(input,defs,label){
 check(obj(input)&&Object.keys(input).length===Object.keys(defs).length&&Object.keys(input).every(k=>Object.hasOwn(defs,k)),'Invalid '+label+' slots');
 return Object.entries(input);
}
export function expandLayouts(input,speech,anchor,duration,registry,castSizes={}){
 if(input===undefined)return {layers:[],effects:[],captions:[],scenes:[]};
 check(Array.isArray(input)&&input.length>0&&input.length<=200,'Invalid layout scenes');
 const ids=new Set(),layers=[],effects=[],captions=[],scenes=[];
 let cursor=0;
 for(const s of input){
  check(obj(s)&&safeId(s.id)&&!ids.has(s.id)&&Object.hasOwn(PRESETS,s.layout),'Invalid layout scene');ids.add(s.id);
  const p=PRESETS[s.layout],from=anchor(s.from??cursor),to=anchor(s.to);
  check(Number.isSafeInteger(from)&&Number.isSafeInteger(to)&&from===cursor&&to>from&&to<=duration,'Layout scenes must cover the timeline in order');
  cursor=to;
  const lines=speech.map((clip,i)=>({...clip,i})).filter(clip=>clip.from>=from&&clip.from<to);
  check(!speech.some(clip=>clip.from<to&&clip.to>from&&(clip.from<from||clip.to>to)),'Scene boundary cuts speech');
  const prefix='layout-'+s.id+'-', interval={from,to};
  const actors=new Map();
  if(s.background!==undefined){
   check(typeof s.background==='string'&&['background','video','gif'].includes(registry.assets.get(s.background)?.kind),'Unknown background '+s.background);
   layers.push({id:prefix+'background',type:registry.assets.get(s.background).kind==='background'?'image':'media',asset:s.background,...(s.backgroundMedia?{media:s.backgroundMedia}:{}),fit:'cover',z:0,...interval});
  }else layers.push({id:prefix+'background',type:'solid',color:s.backgroundColor??(s.layout==='CHAPTER_CARD'?'#081423':'#20252b'),z:0,...interval});
  if(s.layout==='CHAPTER_CARD'){
   const card=chapterLayers(s.chapter,prefix,from,to);layers.push(...card.layers);effects.push(...card.effects);
  }else check(s.chapter===undefined,'Chapter data requires CHAPTER_CARD');
  for(const [slot,a] of slots(s.actors??{},p.actors,'actor')){
   check(obj(a)&&registry.actors.has(a.actor)&&![...actors.values()].includes(a.actor),'Unknown or duplicate actor');
   actors.set(slot,a.actor);
   const {flip,framing:defaultFraming,...base}=p.actors[slot];
   const framing=a.framing??defaultFraming;
   check(framing===undefined||Object.hasOwn(FRAMINGS,framing),'Unknown actor framing');
   const raw=geometry(base,a.box,true),def=registry.actors.get(a.actor),size=castSizes[def.portrait];
   const g=frameActor(raw,framing,size);
   check(a.shadow===undefined||typeof a.shadow==='boolean','Invalid actor shadow');
   if(a.shadow){
    check(framing===undefined||framing==='FULL_BODY','Ground shadow requires full body');
    const ratio=size?.[0]>0&&size?.[1]>0?size[0]/size[1]:.58;
    const w=Math.min(g.width,g.height*ratio)*.68,foot=g.y+g.height;
    for(let i=0;i<3;i++)layers.push({id:prefix+slot+'-shadow-'+i,type:'shape',x:g.x+g.width/2-w/2+i*w*.08,y:foot-22+i*3,width:w*(1-i*.16),height:34-i*8,opacity:.08,shape:{kind:'ellipse',fill:'#101923'},z:1,...interval});
   }
   const target=prefix+slot;
   for(const [key,entry] of [['enterFrames',true],['exitFrames',false]]){
    const n=a[key];check(n===undefined||Number.isSafeInteger(n)&&n>=0&&n<=120,'Invalid actor transition frames');
    if(n){const len=Math.min(n,to-from),start=entry?from:to-len,stop=entry?from+len:to;
     effects.push({id:target+'-'+key,type:'fade',target,from:start,to:stop,start:entry?0:1,end:entry?1:0});
     effects.push({id:target+'-'+key+'-move',type:'move',target,from:start,to:stop,start:{x:0,y:entry?48:0},end:{x:0,y:entry?0:48}});
    }
   }
   const roleLine=a.roleLine??lines.find(l=>l.actor===a.actor)?.line??lines[0]?.line;
   layers.push({id:prefix+slot,type:'actor',actor:a.actor,roleLine,...g,flip:a.flip??flip??false,blink:a.blink,lipSync:a.lipSync,eyes:a.eyes,mouth:a.mouth,acting:a.acting,...(a.anchors?{anchors:a.anchors}:{}),z:2,...interval});
  }
  for(const [slot,m] of slots(s.media??{},p.media,'media')){
   check(obj(m)&&[m.asset!==undefined,m.text!==undefined,m.chart!==undefined].filter(Boolean).length===1,'Media needs one asset, text or chart');
   const g=geometry(p.media[slot],m.box);
   if(m.asset!==undefined){
    check(['evidence','image','background','video','gif'].includes(registry.assets.get(m.asset)?.kind),'Unknown media asset '+m.asset);
    layers.push({id:prefix+'media-'+slot,type:['video','gif'].includes(registry.assets.get(m.asset).kind)?'media':'image',asset:m.asset,...(m.media?{media:m.media}:{}),fit:m.fit??'contain',z:3,...g,...interval});
   }else if(m.chart!==undefined)layers.push({id:prefix+'media-'+slot,type:'chart',chart:m.chart,z:3,...g,...interval});
   else layers.push({id:prefix+'media-'+slot,type:'text',text:m.text,fontSize:m.fontSize??62,...(m.fontPreset!==undefined?{fontPreset:m.fontPreset}:{}),color:m.color??'#19232d',background:m.background??'#ffffff',radius:16,padding:24,z:3,...g,...interval});
  }
  if(s.label!==undefined)layers.push({id:prefix+'label',type:'text',text:s.label,...box(560,10,800,70),fontSize:38,background:'#ffffff',z:6,...interval});
  const styles=Object.create(null);
  for(const [slot,c] of slots(s.captions??Object.fromEntries([...actors].map(([k,actor])=>[k,{actor}])),p.captions,'caption')){
   check(obj(c)&&registry.actors.has(c.actor)&&!Object.hasOwn(styles,c.actor),'Invalid caption actor');
   if(actors.has(slot))check(actors.get(slot)===c.actor,'Caption slot actor mismatch');
   check(c.style===undefined||obj(c.style),'Invalid caption style override');
   styles[c.actor]={...p.captions[slot],borderColor:slot==='left'?'#cc8800':'#39864c',...c.style};
  }
  const events=s.captionEvents??lines.map(l=>({at:l.from,actor:l.actor,op:'REPLACE',speech:l.i}));
  check(Array.isArray(events),'Invalid scene caption events');
  for(const e of events){
   const at=anchor(e.at);
   check(at>=from&&at<to,'Caption event outside scene');
   if(e.speech!==undefined)check(lines.some(l=>l.i===e.speech),'Caption speech outside scene');
  }
  captions.push({config:{styles,events},to,prefix:prefix+'caption-'});
  if(p.comments){
   check(Array.isArray(s.comments)&&s.comments.length>0,'COMMENTARY requires comments');
   effects.push({id:prefix+'comments',type:'comments',items:s.comments,...p.comments,interval:s.commentInterval??12,z:8,...interval});
  }else check(s.comments===undefined,'Comments require COMMENTARY layout');
  scenes.push({id:s.id,layout:s.layout,from,to});
 }
 check(cursor===duration,'Layouts do not cover the whole timeline');
 return {layers,effects,captions,scenes};
}
