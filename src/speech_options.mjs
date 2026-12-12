const ranges={speedScale:[.5,2],pitchScale:[-.15,.15],intonationScale:[0,2],volumeScale:[0,2],prePhonemeLength:[0,1],postPhonemeLength:[0,1]};
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
export function speechOptions(scene,voice){
 const p=scene.prosody??{};
 check(p&&typeof p==='object'&&!Array.isArray(p),'Invalid prosody');
 const reading=scene.reading;
 if(reading!==undefined)check(typeof reading==='string'&&reading.trim()&&Array.from(reading).length<=400&&!/[\u0000-\u001f]/u.test(reading),'Invalid reading');
 if(voice.engine==='aquestalk'){
  check(typeof reading==='string'&&reading.trim(),'AquesTalk requires reading');
  for(const [k,v] of Object.entries(p))check(k==='speed'&&Number.isInteger(v)&&v>=50&&v<=300,'Invalid AquesTalk prosody '+k);
  return {reading,speed:p.speed??voice.speed};
 }
 for(const [k,v] of Object.entries(p)){
  const r=ranges[k];check(Object.hasOwn(ranges,k)&&Number.isFinite(v)&&v>=r[0]&&v<=r[1],'Invalid VOICEVOX prosody '+k);
 }
 return {text:reading??scene.text,query:{speedScale:1.08,prePhonemeLength:.08,postPhonemeLength:.12,...p}};
}
