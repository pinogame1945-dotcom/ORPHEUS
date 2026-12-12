import {roleFor} from './acting.mjs';
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const eyes=['auto','open','closed'], mouths=['auto','closed','mid','open'];
export function compilePortraitActing(layer,legacy,anchor){
 const base={eyes:layer.eyes??'auto',mouth:layer.mouth??'auto',role:layer.role};
 check(eyes.includes(base.eyes)&&mouths.includes(base.mouth),'Invalid portrait eye/mouth control '+layer.id);
 const input=layer.acting??[];
 check(Array.isArray(input)&&input.length<=200,'Invalid portrait acting list');
 const cues=input.map(c=>{
  check(c&&typeof c==='object','Invalid acting cue');
  const at=anchor(c.at);
  check(Number.isSafeInteger(at)&&at>=layer.from&&at<layer.to,'Acting cue outside layer '+layer.id);
  check(Object.keys(c).every(k=>['at','roleLine','eyes','mouth'].includes(k)),'Invalid acting cue property');
  const out={at};
  if(c.roleLine!==undefined){
   check(Number.isSafeInteger(c.roleLine)&&legacy.scenes[c.roleLine],'Invalid acting roleLine');
   out.role=roleFor(legacy.scenes[c.roleLine],layer.actor);
  }
  if(c.eyes!==undefined){check(eyes.includes(c.eyes),'Invalid cue eyes');out.eyes=c.eyes;}
  if(c.mouth!==undefined){check(mouths.includes(c.mouth),'Invalid cue mouth');out.mouth=c.mouth;}
  return out;
 }).sort((a,b)=>a.at-b.at);
 for(let i=1;i<cues.length;i++)check(cues[i-1].at!==cues[i].at,'Duplicate acting time '+layer.id);
 return {base,cues};
}
export function actingAt(layer,frame){
 const a=layer.actingState;
 if(!a)return {role:layer.role,eyes:'auto',mouth:'auto'};
 const state={...a.base};
 for(const cue of a.cues){if(cue.at>frame)break;Object.assign(state,cue);}
 return state;
}
export function actingRoles(layer){
 const a=layer.actingState;
 return a?[a.base.role,...a.cues.filter(c=>c.role).map(c=>c.role)]:[layer.role];
}
