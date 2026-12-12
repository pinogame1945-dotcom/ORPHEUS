import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {speechKey,createSpeechCache,mapLimited} from '../src/speech_cache.mjs';
const wav=()=>{const b=Buffer.alloc(48);b.write('RIFF');b.write('WAVE',8);return b;};
test('canonical key separates settings and version',()=>{
 assert.equal(speechKey({a:1,b:{x:2,y:3}}),speechKey({b:{y:3,x:2},a:1}));
 assert.notEqual(speechKey({version:1}),speechKey({version:2}));
});
test('reuse, dedupe concurrent calls and recover corrupt data',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'orpheus-cache-'));try{
 const c=createSpeechCache(dir),key=speechKey({line:'hello'});let n=0;
 const produce=async()=>{n++;return {bytes:wav(),duration:1,envelope:[.1,.5]};};
 const result=await Promise.all([c.get(key,produce),c.get(key,produce)]);
 assert.equal(n,1);assert.equal(result.filter(r=>r.hit).length,1);
 assert.equal((await createSpeechCache(dir).get(key,produce)).hit,true);
 await writeFile(join(dir,key+'.wav'),'corrupt');assert.equal((await c.get(key,produce)).hit,false);assert.equal(n,2);
 }finally{await rm(dir,{recursive:true,force:true});}
});
test('worker cap preserves input order',async()=>{
 let active=0,max=0;const result=await mapLimited([3,2,1,0],2,async n=>{active++;max=Math.max(max,active);await new Promise(r=>setTimeout(r,n*5));active--;return n;});
 assert.equal(max,2);assert.deepEqual(result,[3,2,1,0]);
});
