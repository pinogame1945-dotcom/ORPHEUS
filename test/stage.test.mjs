import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileStage,visibleLayers,stagePortraitKey,stageAssets,assetPath} from '../src/stage.mjs';
import {buildTimeline} from '../src/model.mjs';
const load=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const episode=load('../episodes/demo.json');
const legacy=buildTimeline(episode,episode.scenes.map(()=>1));
for(const s of legacy.scenes)s.mouth=Array(s.audioFrames).fill(0.8);
const plan=load('../episodes/stage-proof.json');
test('independent tracks and configurable gaps',()=>{
 const s=compileStage(plan,legacy);
 assert.deepEqual(s.speech.map(x=>[x.from,x.to]),[[0,30],[33,63],[69,99]]);
 assert.equal(s.durationInFrames,111);
 const ids=f=>visibleLayers(s,f).map(x=>x.id);
 assert.ok(ids(32).includes('a-caption-1'));
 assert.ok(ids(33).includes('a-caption-1')&&ids(33).includes('b-caption'));
 assert.ok(!ids(69).includes('a-caption-1')&&ids(69).includes('a-caption-2'));
 assert.ok(ids(68).includes('a-first')&&ids(69).includes('a-reaction'));
 assert.ok(ids(33).includes('background')&&ids(69).includes('background'));
 assert.ok(stageAssets(s).includes('stage-proof/room.svg'));
});
test('portrait role remains independent and mouth follows matching actor only',()=>{
 const s=compileStage(plan,legacy),a=s.layers.find(x=>x.id==='a-first');
 assert.equal(stagePortraitKey(a,s.speech,10),'a-confused-think-eyes-open');
 assert.equal(stagePortraitKey(a,s.speech,33),'a-confused-think-eyes-closed');
 assert.equal(stagePortraitKey(a,s.speech,30),'a-confused-think-eyes-closed');
});
test('invalid intervals, duplicate IDs, invalid assets and actors fail',()=>{
 for(const patch of [{to:0},{id:'room'},{type:'image',src:'../bad.png'},{type:'portrait',actor:'bad',roleLine:0},{from:{speech:99,edge:'start'}}]){
  const p=structuredClone(plan);Object.assign(p.layers[0],patch);assert.throws(()=>compileStage(p,legacy));
 }
 for(const p of ['/a.png','../a.png','https://example.com/a.png','foo/../a.png'])assert.throws(()=>assetPath(p));
});
