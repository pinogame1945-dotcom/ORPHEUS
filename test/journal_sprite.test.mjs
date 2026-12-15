import test from 'node:test';
import assert from 'node:assert/strict';
import {eyeState,mouthState} from '../src/journal_sprite.mjs';
test('blink uses three distinct drawings, no transform',()=>{assert.deepEqual([82,83,84,85,86,87,88,89].map(f=>eyeState(f,'a')),['open','half','half','closed','closed','half','half','open']);});
test('mouth selects four fixed drawings and listener stays closed',()=>{const s={start:10,audioFrames:8,speaker:'a',mouth:[0,0,.2,.2,.5,.5,.9,.9]};assert.deepEqual(Array.from({length:8},(_,i)=>mouthState(s,10+i,'a')),['closed','closed','small','small','mid','mid','open','open']);for(let f=10;f<18;f++)assert.equal(mouthState(s,f,'b'),'closed');assert.equal(mouthState(s,18,'a'),'closed');});
