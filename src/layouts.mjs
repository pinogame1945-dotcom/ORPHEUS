// Reusable scene layouts. Coordinates are defaults, not artistic requirements.
import {WIDTH,HEIGHT} from './model.mjs';
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const box=(x,y,width,height)=>({x,y,width,height});
const cap=(x,y,maxWidth,anchorX='left')=>({x,y,maxWidth,anchorX,fontSize:44,maxStack:2,maxLines:2});
const L=box(0,35,700,1130),R=box(1220,35,700,1130);
const LC=cap(45,685,850),RC=cap(1875,685,850,'right'),CC=cap(960,790,1640,'center');
const narration=cap(960,820,1720,'center');
export const PRESETS=Object.freeze({
 SOLO:{actors:{right:{...R,flip:true}},media:{},captions:{right:RC}},
 DIALOGUE:{actors:{left:L,right:{...R,flip:true}},media:{},captions:{left:LC,right:RC}},
 EVIDENCE:{actors:{left:box(0,90,540,1000),right:{...box(1380,90,540,1000),flip:true}},media:{center:box(560,90,800,550)},captions:{left:LC,right:RC}},
 NARRATION:{actors:{},media:{center:box(100,60,1720,700)},captions:{narrator:narration}},
 REACTION:{actors:{center:box(360,-220,1200,1650)},media:{},captions:{center:CC}},
 COMMENTARY:{actors:{right:{...box(1260,70,660,1060),flip:true}},media:{},captions:{right:RC},comments:box(65,100,1120,540)},
 COMPARE:{actors:{},media:{left:box(65,85,875,660),right:box(980,85,875,660)},captions:{narrator:narration}}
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
export function expandLayouts(input,speech,anchor,duration,registry){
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
  }else layers.push({id:prefix+'background',type:'solid',color:s.backgroundColor??'#20252b',z:0,...interval});
  for(const [slot,a] of slots(s.actors??{},p.actors,'actor')){
   check(obj(a)&&registry.actors.has(a.actor)&&![...actors.values()].includes(a.actor),'Unknown or duplicate actor');
   actors.set(slot,a.actor);
   const {flip,...base}=p.actors[slot],g=geometry(base,a.box,true);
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
