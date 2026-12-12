import test from 'node:test';import assert from 'node:assert/strict';
import {storyboardFrames,storyboardTimeline} from '../src/storyboard.mjs';
test('storyboard selects actual scene and utterance midpoint frames',()=>{
const t={durationInFrames:180,layoutScenes:[{id:'a',from:0,to:100},{id:'b',from:100,to:180}],speech:[{from:0,to:40},{from:45,to:95},{from:100,to:170}]};
assert.deepEqual(storyboardFrames(t).map(x=>[x.frame,x.scene,x.speech]),[[19,'a',0],[69,'a',1],[134,'b',2]]);
assert.deepEqual(storyboardFrames(t,'scene').map(x=>x.frame),[49,139]);
assert.throws(()=>storyboardFrames(t,'bad'));
});
test('estimated timeline preserves positive frame lengths and honors anchors',()=>{
const episode={title:'test',scenes:[{speaker:'a',text:'こんにちは',visual:'intro'},{speaker:'b',text:'そうね',visual:'intro'}]};
const t=storyboardTimeline(episode,{layers:[{from:{speech:0,edge:'start',offset:80}}]});
assert.ok(t.scenes[0].audioFrames>80);assert.equal(t.scenes[0].mouth.length,t.scenes[0].audioFrames);
});
