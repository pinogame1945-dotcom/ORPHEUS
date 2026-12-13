import test from 'node:test';
import assert from 'node:assert/strict';
import {actingAt,gazeName} from '../src/journal_acting.mjs';
const scene={speaker:'a',start:100,audioFrames:120,frames:132,stage:{a:{emotion:'surprised',pose:'raise'},b:{emotion:'confused',motion:'bounce'}}};
test('listener gaze, reaction and active gesture follow scene cues',()=>{
 const a=actingAt(scene,null,128,'a'),b=actingAt(scene,null,154,'b');
 assert(a.gesture>0&&a.eye>1);
 assert.equal(b.gx,-3);assert(b.nod>0&&b.eye<1);
 assert.equal(gazeName('eye_L',0,0),'eye_L');assert.equal(gazeName('eye_R',-3,2),'eye_R_g-3_2');
});
test('scene changes preserve continuous emotion values at start',()=>{
 const prev={...scene,start:0,speaker:'b'};
 const a=actingAt(prev,null,90,'a'),b=actingAt(scene,prev,100,'a');
 for(const key of ['eye','browY','browR','mood','amp'])assert.equal(a[key],b[key]);
});
test('bounded layer indices and safe fallback',()=>{
 for(let f=100;f<232;f++)for(const id of ['a','b']){
 const a=actingAt(scene,null,f,id);
 assert(Number.isInteger(a.gx)&&Math.abs(a.gx)<=3&&a.gy>=0&&a.gy<=2);
 for(const key of ['ears','hand'])assert(Number.isInteger(a[key])&&Math.abs(a[key])<=4);
 }
 assert.equal(actingAt(undefined,undefined,0,'a').eye,1);
});
