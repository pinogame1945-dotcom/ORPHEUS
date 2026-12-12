import {expandPerformances} from './performance.mjs';
import {expandSceneTemplates,boundedScriptCopy} from './flow.mjs';
import {compileRegistry} from './asset_registry.mjs';
import {validateEpisode,MAX_SCENES,MAX_UTTERANCES} from './model.mjs';
import {PRESETS} from './layouts.mjs';
import {EMOTIONS,POSES} from './acting.mjs';
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
const id=v=>typeof v==='string'&&/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(v);
const frame=(v,min=0,max=1800)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
const at=(speech,offset=0)=>({speech,edge:'start',offset});
function keys(o,allowed,label){
 check(obj(o)&&Object.keys(o).every(k=>allowed.includes(k)),'Invalid '+label+' fields');
}
function role(change,previous){
 check(obj(change),'Invalid role');
 const r={...previous};
 for(const k of ['emotion','pose'])if(change[k]!==undefined){
  check((k==='emotion'?EMOTIONS:POSES).includes(change[k]),'Invalid '+k);r[k]=change[k];
 }
 return r;
}
function music(input,registry){
 if(input===undefined||input===null)return null;
 const v=typeof input==='string'?{asset:input}:input;
 keys(v,['asset','gain','fadeIn','fadeOut','duck'],'BGM');
 check(registry.assets.get(v.asset)?.kind==='music','Unknown BGM '+v.asset);
 return {asset:v.asset,gain:v.gain??.12,loop:true,fadeIn:v.fadeIn??0,fadeOut:v.fadeOut??0,duck:v.duck??{gain:.45,attack:3,release:7}};
}
export function compileScript(script,manifest){
 keys(script,['version','title','scenes','extraLayers','extraEffects','extraAudio','extraMotions','extraVisualEffects','flows','flowTemplates','sceneTemplates','typography'],'script');
 check(script.version===1&&Array.isArray(script.scenes)&&script.scenes.length>0&&script.scenes.length<=MAX_SCENES,'Invalid script version/scenes');
 const registry=compileRegistry(manifest);
 script=expandPerformances(expandSceneTemplates(boundedScriptCopy(script)),registry);
 const episode={title:script.title,scenes:[]},plan={version:1,speech:[],layers:[],layoutScenes:[],audio:[],effects:[]};
 if(script.typography!==undefined)plan.typography=structuredClone(script.typography);
 const names=new Set(),beds=[];
 for(const s of script.scenes){
  keys(s,['id','layout','background','backgroundMedia','backgroundColor','label','actors','narrator','media','comments','commentInterval','captionStyles','props','bgm','dialogue','chapter'],'scene');
  check(id(s.id)&&!names.has(s.id)&&Object.hasOwn(PRESETS,s.layout),'Invalid scene ID/layout');names.add(s.id);
  check(Array.isArray(s.dialogue)&&s.dialogue.length>0&&s.dialogue.length<=200&&episode.scenes.length+s.dialogue.length<=MAX_UTTERANCES,'Invalid scene dialogue or total utterance limit');
  const preset=PRESETS[s.layout],from=episode.scenes.length,actors=s.actors??{};
  check(obj(actors)&&Object.keys(actors).length===Object.keys(preset.actors).length&&Object.keys(actors).every(k=>Object.hasOwn(preset.actors,k)),'Invalid actor slots '+s.id);
  const rendered={},byActor=new Map(),roles=new Map(),eyes=new Map(),mouths=new Map(),portraits=new Set();
  for(const [slot,raw] of Object.entries(actors)){
   const a=typeof raw==='string'?{actor:raw}:raw;
   keys(a,['actor','emotion','pose','box','flip','blink','lipSync','eyes','mouth','anchors','framing','shadow','enterFrames','exitFrames'],'actor');
   const def=registry.actors.get(a.actor);
   check(def&&!byActor.has(a.actor),'Unknown/duplicate actor '+a.actor);
   byActor.set(a.actor,{slot,def});
   if(def.kind==='portrait'){
    check(!portraits.has(def.portrait),'Two actors cannot share one PSD role in a scene');portraits.add(def.portrait);
    roles.set(a.actor,role(a,{emotion:'normal',pose:'neutral'}));
   }else check(a.emotion===undefined&&a.pose===undefined&&a.eyes===undefined&&a.mouth===undefined,'Static actor does not support PSD acting');
   eyes.set(a.actor,a.eyes??'auto');mouths.set(a.actor,a.mouth??'auto');
   const {emotion,pose,...rest}=a;
   rendered[slot]={...rest,roleLine:from,acting:[]};
  }
  const captions={},captionActors=new Set();
  for(const slot of Object.keys(preset.captions)){
   const actor=slot==='narrator'?s.narrator:rendered[slot]?.actor;
   check(registry.actors.has(actor)&&!captionActors.has(actor),'Invalid caption actor '+actor);
   captionActors.add(actor);captions[slot]={actor,...(s.captionStyles?.[slot]?{style:s.captionStyles[slot]}:{})};
  }
  if(s.captionStyles!==undefined)check(obj(s.captionStyles)&&Object.keys(s.captionStyles).every(k=>Object.hasOwn(captions,k)),'Unknown caption style slot');
  const captionEvents=[];
  for(const l of s.dialogue){
   keys(l,['actor','text','reading','prosody','emotion','pose','eyes','mouth','reactions','gapFrames','gain','caption','captionText','highlight','clear','se','fx','camera'],'dialogue');
   const i=episode.scenes.length,def=registry.actors.get(l.actor);
   check(def&&captionActors.has(l.actor),'Actor not in scene '+l.actor);
   const changes=new Map();
   if(l.reactions!==undefined){
    check(obj(l.reactions),'Invalid reactions');
    for(const [who,c] of Object.entries(l.reactions)){
     keys(c,['emotion','pose','eyes','mouth'],'reaction');
     check(who!==l.actor&&roles.has(who),'Reaction must target another visible PSD actor');changes.set(who,c);
    }
   }
   const own=Object.fromEntries(['emotion','pose','eyes','mouth'].filter(k=>l[k]!==undefined).map(k=>[k,l[k]]));
   if(Object.keys(own).length){check(roles.has(l.actor),'Acting requires visible PSD actor');changes.set(l.actor,own);}
   for(const [who,c] of changes){
    roles.set(who,role(c,roles.get(who)));
    if(c.eyes!==undefined){check(['auto','open','closed'].includes(c.eyes),'Invalid eyes');eyes.set(who,c.eyes);}
    if(c.mouth!==undefined){check(['auto','closed','mid','open'].includes(c.mouth),'Invalid mouth');mouths.set(who,c.mouth);}
   }
   const stage={};
   for(const [who,r] of roles){
    const {slot,def}=byActor.get(who);
    stage[def.portrait]={...r};
    const a=rendered[slot];
    if(i===from){a.eyes=eyes.get(who);a.mouth=mouths.get(who);}
    else if(changes.has(who))a.acting.push({at:at(i),roleLine:i,eyes:eyes.get(who),mouth:mouths.get(who)});
   }
   episode.scenes.push({speaker:def.speaker,text:l.text,visual:'intro',stage,...(l.reading!==undefined?{reading:l.reading}:{}),...(l.prosody!==undefined?{prosody:l.prosody}:{})});
   const gap=l.gapFrames??4;
   check(frame(gap),'Invalid gapFrames');
   const gain=l.gain??1;check(Number.isFinite(gain)&&gain>=0&&gain<=1,'Invalid speech gain');
   plan.speech.push({line:i,actor:l.actor,gapAfterFrames:gap,gain});
   if(l.clear!==undefined){
    check(Array.isArray(l.clear)&&l.clear.every(a=>captionActors.has(a)),'Invalid clear actors');
    for(const actor of l.clear)captionEvents.push({at:at(i),op:'CLEAR',actor});
   }
   const op=(l.caption??'REPLACE');
   check(['REPLACE','APPEND','KEEP','CLEAR','CLEAR_ALL'].includes(op),'Invalid caption op');
   check(['REPLACE','APPEND'].includes(op)||l.captionText===undefined&&l.highlight===undefined,'Caption content not allowed for operation');
   const c={at:at(i),op,actor:l.actor};
   if(['REPLACE','APPEND'].includes(op)){
    if(l.captionText!==undefined)c.text=l.captionText;else c.speech=i;
    if(l.highlight!==undefined)c.highlight=l.highlight;
   }
   captionEvents.push(c);
   if(l.se!==undefined){
    const list=Array.isArray(l.se)?l.se:[l.se];
    for(const [j,raw] of list.entries()){
     const e=typeof raw==='string'?{asset:raw}:raw;
     keys(e,['asset','frames','offset','gain','fadeOut'],'sound effect');
     const a=registry.assets.get(e.asset);
     check(a?.kind==='sfx','Unknown SFX '+e.asset);
     const len=e.frames??(Number.isFinite(a.duration)?Math.floor(a.duration*30):undefined),offset=e.offset??0;
     check(frame(len,1)&&frame(offset),'SFX requires frames or measured asset duration');
     plan.audio.push({id:'script-se-'+i+'-'+j,asset:e.asset,from:at(i,offset),to:at(i,offset+len),gain:e.gain??.3,fadeOut:e.fadeOut??0});
    }
   }
   if(l.fx!==undefined){
    check(Array.isArray(l.fx),'Invalid fx list');
    for(const [j,e] of l.fx.entries()){
     check(obj(e)&&['shake','actor_shake','radial','dim','zoom','fade','move','spotlight'].includes(e.type),'Invalid line effect');
     const {frames,offset=0,target,...rest}=e;
     check(frame(frames,1)&&frame(offset)&&!['id','from','to','order'].some(k=>Object.hasOwn(rest,k)),'Invalid effect timing');
     if(['actor_shake','zoom','fade','move'].includes(e.type))check(Object.hasOwn(rendered,target),'Unknown effect actor slot');
     else check(target===undefined,'Unexpected effect target');
     plan.effects.push({...rest,id:'script-fx-'+i+'-'+j,from:at(i,offset),to:at(i,offset+frames),...(target?{target:'layout-'+s.id+'-'+target}:{})});
    }
   }
  }
  const next=episode.scenes.length;
  for(const [j,l] of s.dialogue.entries())if(l.camera!==undefined){
   const c=l.camera;keys(c,['shot','target','focus','scale'],'camera');
   check(typeof c.shot==='string','Camera shot required');
   const target=c.target??byActor.get(l.actor)?.slot;
   const wide=['WIDE','TWO_SHOT'].includes(c.shot);
   check(wide||Object.hasOwn(rendered,target),'Unknown camera actor slot');
   (plan.cameras??=[]).push({...c,...(!wide?{target:'layout-'+s.id+'-'+target}:{}),from:at(from+j),to:at(from+j+1)});
  }
  const scene={id:s.id,layout:s.layout,from:at(from),to:at(next),actors:rendered,captions,captionEvents};
  for(const k of ['background','backgroundMedia','backgroundColor','label','media','comments','commentInterval','chapter'])if(s[k]!==undefined)scene[k]=s[k];
  if(s.props!==undefined){
   check(Array.isArray(s.props),'Invalid props');
   for(const [j,p] of s.props.entries()){
    keys(p,['asset','slot','x','y','width','height','flip','mirrorWithActor','anchor'],'prop');
    check(Object.hasOwn(rendered,p.slot)&&registry.assets.get(p.asset)?.kind==='prop','Invalid prop slot/asset');
    const {slot,...rest}=p;
    plan.layers.push({...rest,id:'script-prop-'+s.id+'-'+j,type:'image',attachTo:'layout-'+s.id+'-'+slot});
   }
  }
  plan.layoutScenes.push(scene);
  const bgm=music(s.bgm,registry),prev=beds.at(-1);
  if(bgm){
   const sig=JSON.stringify(bgm);
   if(prev&&prev.next===from&&prev.sig===sig)prev.next=next;
   else beds.push({from,next,sig,bgm});
  }
 }
 if(script.extraMotions!==undefined){check(Array.isArray(script.extraMotions),'Invalid extraMotions');plan.motionTracks=structuredClone(script.extraMotions);}
 for(const [input,key] of [['extraVisualEffects','visualEffects'],['flows','flows'],['flowTemplates','flowTemplates']])if(script[input]!==undefined)plan[key]=structuredClone(script[input]);
 validateEpisode(episode);
 const total=episode.scenes.length;
 plan.layoutScenes.at(-1).to='end';
 for(const c of plan.cameras??[])if(c.to.speech===total)c.to='end';
 for(const [i,b] of beds.entries())plan.audio.push({id:'script-bgm-'+i,...b.bgm,from:at(b.from),to:b.next===total?'end':at(b.next)});
 for(const [input,key] of [['extraLayers','layers'],['extraEffects','effects'],['extraAudio','audio']]){
  if(script[input]!==undefined){check(Array.isArray(script[input]),'Invalid '+input);plan[key].push(...structuredClone(script[input]));}
 }
 return {episode,plan};
}
