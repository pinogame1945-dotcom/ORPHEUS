import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildTimeline} from '../src/model.mjs';
import {reactionPose,POSES} from '../src/journal_poses.mjs';
test('demo uses all ten poses with normal speaker and bounded reaction duration',()=>{
 const e=JSON.parse(fs.readFileSync('episodes/journal-cast-v09.json'));
 const t=buildTimeline(e,e.scenes.map(()=>3));
 const seen={a:new Set(),b:new Set()};
 for(const s of t.scenes){
  const listener=s.speaker==='a'?'b':'a';
  assert.equal(reactionPose(s,s.start,listener),'normal');
  assert.equal(reactionPose(s,s.start+s.frames,listener),'normal');
  for(let f=s.start;f<s.start+s.frames;f++)assert.equal(reactionPose(s,f,s.speaker),'normal');
  seen[listener].add(reactionPose(s,s.start+s.audioFrames,listener));
 }
 for(const id of ['a','b'])assert.deepEqual([...seen[id]].sort(),[...POSES].sort());
});
