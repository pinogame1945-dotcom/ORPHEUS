import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileStage,stageAssets} from '../src/stage.mjs';
import {buildTimeline} from '../src/model.mjs';
import {trackVolume} from '../src/audio.mjs';
const load=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const ep=load('../episodes/assets-dialogue.json'),plan=load('../episodes/audio-proof.json'),manifest=load('../assets/manifest.json');
const legacy=buildTimeline(ep,ep.scenes.map(()=>1));
for(const s of legacy.scenes)s.mouth=Array(s.audioFrames).fill(.8);
test('audio intervals and registry credits resolve independently of visual layers',()=>{
 const s=compileStage(plan,legacy,manifest);
 const [music,cut,react]=s.audioTracks;
 assert.equal(music.to,s.durationInFrames);assert.equal(music.loop,true);
 assert.equal(cut.from,s.speech[2].from);assert.equal(cut.to-cut.from,12);
 assert.equal(react.from,s.speech[4].from);
 assert.ok(stageAssets(s).includes(music.src));assert.ok(s.assetCredits.some(a=>a.id==='test-music'));
 assert.ok(s.layers.some(l=>l.captionLines));
});
test('volume is frame-local, fading, ducking and restoring after speech',()=>{
 const t={from:20,to:100,gain:.5,fadeIn:4,fadeOut:5,duck:{gain:.4,attack:4,release:8}};
 const speech=[{from:40,to:50}];
 const eq=(f,v)=>assert.ok(Math.abs(trackVolume(t,f,speech)-v)<1e-9);
 eq(-1,0);eq(0,0);eq(2,.25);eq(10,.5);eq(18,.35);eq(20,.2);eq(30,.2);eq(34,.35);eq(38,.5);eq(79,0);eq(80,0);
});
test('bad audio asset, interval, gain, fade, loop and duck fail',()=>{
 for(const patch of [{asset:'market'},{asset:'unknown'},{to:0},{gain:2},{fadeIn:999},{loop:'yes'},{duck:{gain:-1}}]){
  const p=structuredClone(plan);Object.assign(p.audio[0],patch);assert.throws(()=>compileStage(p,legacy,manifest));
 }
 const p=structuredClone(plan);p.speech[0].gain=-1;assert.throws(()=>compileStage(p,legacy,manifest));
 const q=structuredClone(plan);q.layers[0].asset='test-music';assert.throws(()=>compileStage(q,legacy,manifest));
});
test('legacy plans need no audio configuration',()=>{
 const p=structuredClone(plan);delete p.audio;assert.deepEqual(compileStage(p,legacy,manifest).audioTracks,[]);
});
