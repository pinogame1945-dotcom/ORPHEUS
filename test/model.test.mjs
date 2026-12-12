import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateEpisode,wrap,buildTimeline} from '../src/model.mjs';
const demo=JSON.parse(readFileSync(new URL('../episodes/demo.json',import.meta.url),'utf8'));
test('demo episode is valid',()=>assert.equal(validateEpisode(demo),demo));
test('wrap width',()=>assert.deepEqual(wrap('あ'.repeat(46)),['あ'.repeat(23),'あ'.repeat(23)]));
test('reject invalid speaker/caption/visual',()=>{
 for(const patch of [{speaker:'x'},{text:'あ'.repeat(47)},{visual:'bad'}]){
  const e=structuredClone(demo);Object.assign(e.scenes[0],patch);assert.throws(()=>validateEpisode(e));
 }
});
test('timeline is gapless and frame-aligned',()=>{
 const t=buildTimeline(demo,demo.scenes.map(()=>1.01));
 assert.equal(t.scenes[0].audioFrames,31);assert.equal(t.scenes[0].frames,43);assert.equal(t.scenes[1].start,43);assert.equal(t.durationInFrames,43*demo.scenes.length);
});
test('reject duration mismatch and nonpositive values',()=>{
 assert.throws(()=>buildTimeline(demo,[1]));assert.throws(()=>buildTimeline(demo,demo.scenes.map(()=>0)));
});
