// Explicit offline cache maintenance. Never call concurrently with a render.
import {readdir,stat,rm} from 'node:fs/promises';
import {join} from 'node:path';
const arg=process.argv[2]??'--maxMiB=4096',m=arg.match(/^--maxMiB=(\d+)$/);
if(!m||Number(m[1])<1||Number(m[1])>1048576)throw Error('Use --maxMiB=4096');
const max=Number(m[1])*1024*1024,root='assets-local/cache/segments';
const names=await readdir(root).catch(e=>{if(e.code==='ENOENT')return [];throw e;});
const entries=[];
for(const n of names.filter(n=>/^[a-f0-9]{64}\.(mp4|wav)$/.test(n))){
 const path=join(root,n),s=await stat(path);if(s.isFile())entries.push({path,bytes:s.size,mtime:s.mtimeMs});
}
entries.sort((a,b)=>a.mtime-b.mtime);let bytes=entries.reduce((sum,x)=>sum+x.bytes,0),removed=0;
for(const e of entries){if(bytes<=max)break;await rm(e.path,{force:true});await rm(e.path+'.sha256',{force:true});bytes-=e.bytes;removed++;}
console.log(JSON.stringify({removed,remainingBytes:bytes,maxBytes:max}));
