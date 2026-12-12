import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {compileScript} from '../src/script_compiler.mjs';
import {compileStage,stageAssets} from '../src/stage.mjs';
import {buildTimeline} from '../src/model.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url)));
test('firewall remake compiles without engine changes at several speech speeds',()=>{
 const manifest=read('assets/firewall-remake.json');
 const {episode,plan}=compileScript(read('episodes/firewall-remake.json'),manifest);
 assert.equal(plan.layoutScenes.length,9);
 for(const rate of [4,6,9]){
  const t=buildTimeline(episode,episode.scenes.map(s=>Math.max(1.6,Array.from(s.text).length/rate)));
  for(const s of t.scenes)s.mouth=Array(s.audioFrames).fill(.5);
  const stage=compileStage(plan,t,manifest);
  assert.equal(stage.speech.length,episode.scenes.length);
  assert.ok(stage.audioTracks.length>1);
  for(const p of stageAssets(stage).filter(p=>p.startsWith('firewall-remake/')))assert.ok(existsSync(new URL('../public/'+p,import.meta.url)));
 }
});
