import {readFile} from 'node:fs/promises';
import {irasutoyaUsage} from '../src/external_usage.mjs';
const [credits='out/stage-credits.json',thumbnail,mode='commercial']=process.argv.slice(2);
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const a=await read(credits),b=thumbnail?await read(thumbnail):[];
if(!['commercial','noncommercial'].includes(mode)||!Array.isArray(a.assets)||!Array.isArray(b))throw Error('Invalid credits/thumbnail/mode');
const r=irasutoyaUsage(a.assets,b);
console.log(JSON.stringify({...r,mode,thumbnailIncluded:Boolean(thumbnail)},null,2));
if(mode==='commercial'&&(r.overLimit||!thumbnail||r.uncertain.length))process.exitCode=1;
