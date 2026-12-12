// Metadata registry for local, authorized visual assets. No fetching or redistribution.
import {CAST,VOICES} from './model.mjs';
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const id=s=>typeof s==='string'&&/^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/.test(s);
export function assetPath(s){
 check(typeof s==='string' && /^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)+$/.test(s),'Invalid asset path: '+s);
 return s;
}
export function compileRegistry(manifest={version:1,assets:[],actors:[]}){
 check(manifest?.version===1&&Array.isArray(manifest.assets)&&Array.isArray(manifest.actors),'Invalid asset manifest');
 const assets=new Map(),actors=new Map();
 for(const a of manifest.assets){
  check(a&&id(a.id)&&!assets.has(a.id),'Invalid/duplicate asset id');
  check(['background','character','prop','evidence','image','music','sfx','video','gif'].includes(a.kind),'Invalid asset kind '+a.id);
  assetPath(a.path);
  for(const key of ['source','license','credit'])check(typeof a[key]==='string'&&a[key].trim().length>0,'Missing asset '+key+' '+a.id);
  assets.set(a.id,{...a});
 }
 for(const a of manifest.actors){
  check(a&&id(a.id)&&!actors.has(a.id),'Invalid/duplicate actor id');
  check(Object.hasOwn(VOICES,a.speaker),'Invalid actor voice '+a.id);
  if(a.kind==='portrait'){
   check(CAST.includes(a.portrait)&&a.speaker===a.portrait,'Invalid PSD actor '+a.id);
   check(a.blinkOffset===undefined||Number.isSafeInteger(a.blinkOffset)&&a.blinkOffset>=0&&a.blinkOffset<=10000,'Invalid actor blink offset '+a.id);
   check(a.portraitCredit===undefined||typeof a.portraitCredit==='string'&&a.portraitCredit.trim().length>0&&a.portraitCredit.length<=300,'Invalid portrait credit '+a.id);
  }
  else check(a.kind==='static'&&assets.get(a.asset)?.kind==='character','Invalid static actor '+a.id);
  actors.set(a.id,{...a});
 }
 return {assets,actors};
}
