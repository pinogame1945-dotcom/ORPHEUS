import test from 'node:test';
import assert from 'node:assert/strict';
import {mouthEnvelope,mouthAt,blinkAt} from '../src/motion.mjs';
test('mouth follows PCM and stays shut during silence',()=>{
 const pcm=new Int16Array(1600);
 pcm.fill(16000,400,800); pcm.fill(8000,800,1200);
 const e=mouthEnvelope(pcm);
 assert.equal(e.length,4);assert.equal(e[0],0);assert.equal(e[1],1);
 assert.ok(e[2]>0&&e[2]<1);assert.ok(e[3]<e[2]);
 assert.equal(mouthAt(e,1,false),0);assert.equal(mouthAt(e,10,true),0);
});
test('all-zero audio yields closed mouth',()=>assert.deepEqual(mouthEnvelope(new Int16Array(800)),[0,0]));
test('blink deterministic and bounded',()=>{
 assert.equal(blinkAt(107),0.08);assert.equal(blinkAt(0),1);assert.equal(blinkAt(220),0.08);
});
