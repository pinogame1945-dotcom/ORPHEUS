// Independent audio clips share the visual/speech frame timeline.
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const integer=Number.isSafeInteger;
const validGain=v=>Number.isFinite(v)&&v>=0&&v<=1;
export function compileAudio(config,registry,anchor,duration){
 if(config===undefined)return [];
 check(Array.isArray(config)&&config.length<=1024,'Invalid audio tracks');
 const ids=new Set();
 return config.map((t,i)=>{
  check(t&&typeof t.id==='string'&&t.id&&!ids.has(t.id),'Invalid/duplicate audio ID');ids.add(t.id);
  const a=registry.assets.get(t.asset);
  check(a&&['music','sfx'].includes(a.kind),'Unknown audio asset '+t.asset);
  const from=anchor(t.from??0),to=anchor(t.to??'end'),length=to-from;
  check(integer(from)&&integer(to)&&from>=0&&to<=duration&&length>0,'Invalid audio interval '+t.id);
  const gain=t.gain??(a.kind==='music'?.12:.3),fadeIn=t.fadeIn??0,fadeOut=t.fadeOut??0,loop=t.loop??false;
  check(validGain(gain)&&integer(fadeIn)&&integer(fadeOut)&&fadeIn>=0&&fadeOut>=0&&fadeIn+fadeOut<=length,'Invalid audio gain/fade '+t.id);
  check(typeof loop==='boolean','Invalid loop flag '+t.id);
  let duck;
  if(t.duck!==undefined){
   check(a.kind==='music'&&t.duck&&typeof t.duck==='object'&&!Array.isArray(t.duck),'Ducking requires music');
   duck={gain:t.duck.gain??.4,attack:t.duck.attack??4,release:t.duck.release??8};
   check(validGain(duck.gain)&&integer(duck.attack)&&integer(duck.release)&&duck.attack>=0&&duck.release>=0&&duck.attack<=300&&duck.release<=300,'Invalid duck settings');
  }
  return {id:t.id,asset:t.asset,kind:a.kind,src:a.path,renderSrc:'generated/stage-audio-'+i+'.wav',from,to,gain,fadeIn,fadeOut,loop,duck};
 });
}
export function trackVolume(t,frame,speech){
 const len=t.to-t.from;
 if(frame<0||frame>=len)return 0;
 const a=t.fadeIn?Math.min(1,frame/t.fadeIn):1;
 const b=t.fadeOut?Math.min(1,(len-1-frame)/Math.max(1,t.fadeOut-1)):1;
 let duck=1;
 if(t.duck){
  const now=t.from+frame,{gain,attack,release}=t.duck;
  for(const s of speech){
   let weight=0;
   if(now>=s.from&&now<s.to)weight=1;
   else if(attack&&now>=s.from-attack&&now<s.from)weight=(now-s.from+attack)/attack;
   else if(release&&now>=s.to&&now<s.to+release)weight=1-(now-s.to)/release;
   duck=Math.min(duck,1-(1-gain)*weight);
  }
 }
 return t.gain*Math.min(a,b)*duck;
}
