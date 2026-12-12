// Local content-addressed preprocessing cache. Do not share private media on public CI.
import {createHash} from 'node:crypto';
import {createReadStream} from 'node:fs';
import {mkdir,mkdtemp,readFile,readdir,rename,rm,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
export async function hashFile(path){const h=createHash('sha256');for await(const chunk of createReadStream(path))h.update(chunk);return h.digest('hex');}
let ffmpegIdentity;
export async function preparationKey(source,options,implementation){
 ffmpegIdentity??=execFileSync('ffmpeg',['-version'],{encoding:'utf8'}).split('\n')[0];
 return createHash('sha256').update(JSON.stringify({schema:2,source:await hashFile(source),options,ffmpegIdentity,implementation:await hashFile(implementation),cache:await hashFile(new URL(import.meta.url))})).digest('hex');
}
const safeName=n=>typeof n==='string'&&/^[a-zA-Z0-9_-]+\.(png|mp4|wav)$/.test(n);
export async function materializePrepared(root,key,names,produce){
 if(!/^[a-f0-9]{64}$/.test(key)||!names.length||new Set(names).size!==names.length||!names.every(safeName))throw Error('Invalid prepared cache key/files');
 await mkdir(root,{recursive:true});
 const name='prepared-'+key,dir=join(root,name),marker=join(dir,'complete.json');
 try{
  const m=JSON.parse(await readFile(marker,'utf8'));
  if(m.key!==key||Object.keys(m.files).length!==names.length)throw Error('Marker mismatch');
  for(const n of names)if(m.files[n]!==await hashFile(join(dir,n)))throw Error('Prepared file mismatch');
  return {name,hit:true};
 }catch{}
 const tmp=await mkdtemp(join(root,'prepare-tmp-'));
 try{
  await produce(tmp);
  const actual=(await readdir(tmp)).sort();
  if(JSON.stringify(actual)!==JSON.stringify([...names].sort()))throw Error('Unexpected prepared output files');
  const hashes={};for(const n of names)hashes[n]=await hashFile(join(tmp,n));
  await writeFile(join(tmp,'complete.json'),JSON.stringify({key,files:hashes}));
  // One project preparation at a time, as with existing generated speech files.
  await rm(dir,{recursive:true,force:true});await rename(tmp,dir);
  return {name,hit:false};
 }finally{await rm(tmp,{recursive:true,force:true});}
}
