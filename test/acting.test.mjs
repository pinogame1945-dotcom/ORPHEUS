import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateStage,portraitState,characterMotion} from '../src/acting.mjs';
import {validateEpisode} from '../src/model.mjs';
const scene={speaker:'a',start:0,mouth:[0,0.2,0.9],stage:{a:{emotion:'happy',pose:'raise',motion:'bounce'}}};
test('mouth follows actual audio for active speaker only',()=>{
 assert.equal(portraitState(scene,'a',0).mouth,'closed');
 assert.equal(portraitState(scene,'a',1).mouth,'mid');
 assert.equal(portraitState(scene,'a',2).mouth,'open');
 assert.equal(portraitState(scene,'b',2).mouth,'closed');
 assert.equal(portraitState(scene,'a',3).mouth,'closed');
});
test('stage controls emotion pose and deterministic blink independently',()=>{
 const s=portraitState(scene,'a',85);
 assert.equal(s.key,'a-happy-raise-blink-closed');
 assert.equal(portraitState(scene,'b',0).key,'b-normal-neutral-eyes-closed');
 assert.deepEqual(characterMotion(scene,'a',9),characterMotion(scene,'a',9));
 assert.ok(characterMotion(scene,'a',9).y< -20);
});
test('stage rejects unsupported selections',()=>{
 for(const stage of [{a:{emotion:'bad'}},{c:{}},{b:{pose:'bad'}},{a:{motion:'bad'}},null,{a:{x:'bad'}}])assert.throws(()=>validateStage(stage));
 validateStage(undefined);validateStage(scene.stage);
});
test('demo stage is valid and exercises both actors',()=>{
 const e=validateEpisode(JSON.parse(readFileSync(new URL('../episodes/demo.json',import.meta.url))));
 assert.ok(e.scenes.every(s=>s.stage.a&&s.stage.b));
 assert.ok(new Set(e.scenes.map(s=>s.stage.a.emotion)).size>=4);
});
