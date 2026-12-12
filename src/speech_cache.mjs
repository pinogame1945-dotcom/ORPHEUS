import {createHash,randomUUID} from 'node:crypto';
import {mkdir,readFile,rename,writeFile,rm} from 'node:fs/promises';
import {join} from 'node:path';
const digest=b=>createHash('sha256').update(b).digest('hex');
function canonical(v){if(Array.isArray(v))return v.map(canonical);if(v&&typeof v==='object')return Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]));return v;}
export function speechKey(input){return digest(JSON.stringify(canonical(input)));}
export function validAnalysis(a){return Number.isFinite(a?.duration)&&a.duration>0&&a.duration<=45&&Array.isArray(a.envelope)&&a.envelope.length>0&&a.envelope.length<=1400&&a.envelope.every(v=>Number.isFinite(v)&&v>=0&&v<=1);}
const wav=b=>Buffer.isBuffer(b)&&b.length>44&&b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WAVE';
export function createSpeechCache(dir){
 const pending=new Map();
 async function get(key,produce){
  if(!/^[a-f0-9]{64}$/.test(key))throw Error('Invalid speech cache key');
  if(pending.has(key))return {...await pending.get(key),hit:true,shared:true};
  const task=(async()=>{
   await mkdir(dir,{recursive:true});
   const w=join(dir,key+'.wav'),j=join(dir,key+'.json');
   try{const [bytes,raw]=await Promise.all([readFile(w),readFile(j,'utf8')]);const m=JSON.parse(raw);if(wav(bytes)&&m.sha256===digest(bytes)&&validAnalysis(m))return {bytes,duration:m.duration,envelope:m.envelope,hit:true};}catch{}
   const data=await produce();
   if(!wav(data.bytes)||!validAnalysis(data))throw Error('Invalid synthesized speech');
   const suffix='.'+randomUUID()+'.tmp';
   try{
    await writeFile(w+suffix,data.bytes);
    await writeFile(j+suffix,JSON.stringify({sha256:digest(data.bytes),duration:data.duration,envelope:data.envelope}));
    await rename(w+suffix,w);await rename(j+suffix,j);
   }finally{await Promise.all([rm(w+suffix,{force:true}),rm(j+suffix,{force:true})]);}
   return {...data,hit:false};
  })();
  pending.set(key,task);
  try{return await task;}finally{pending.delete(key);}
 }
 return {get};
}
export async function mapLimited(items,limit,fn){
 if(!Number.isInteger(limit)||limit<1||limit>8)throw Error('Speech workers must be 1–8');
 const out=new Array(items.length);let next=0,failed=false,error;
 await Promise.all(Array.from({length:Math.min(limit,items.length)},async()=>{
  while(!failed&&next<items.length){const i=next++;try{out[i]=await fn(items[i],i);}catch(e){failed=true;error=e;}}
 }));
 if(failed)throw error;return out;
}
