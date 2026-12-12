import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileScript} from '../src/script_compiler.mjs';
import {buildTimeline} from '../src/model.mjs';
import {compileStage,visibleLayers,stagePortraitKey,stageAssets} from '../src/stage.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const script=read('../episodes/script-proof.json'),manifest=read('../assets/manifest.json');
function prepare(input=script){
 const {episode,plan}=compileScript(input,manifest);
 const legacy=buildTimeline(episode,episode.scenes.map(()=>2));
 for(const s of legacy.scenes)s.mouth=Array(s.audioFrames).fill(.8);
 return {episode,plan,stage:compileStage(plan,legacy,manifest)};
}
test('one script produces dialogue, layouts, captions, prop, continuous music and cues',()=>{
 const {episode,plan,stage:s}=prepare();
 assert.equal(episode.scenes.length,6);assert.equal(s.layoutScenes.length,3);
 assert.equal(episode.scenes[0].reading,'おこめがうりきれなのだ。');
 assert.equal(episode.scenes[3].stage.a.emotion,'surprised');
 assert.equal(s.audioTracks.filter(x=>x.kind==='music').length,1);
 assert.equal(s.audioTracks.find(x=>x.kind==='music').to,s.durationInFrames);
 assert.equal(s.audioTracks.filter(x=>x.kind==='sfx').length,2);
 assert.equal(s.effects.length,2);
 const caps=f=>visibleLayers(s,f).filter(l=>l.captionLines);
 assert.equal(caps(s.speech[1].from).length,2);
 assert.equal(caps(s.speech[2].from).length,1);
 const z=s.layers.find(l=>l.id==='layout-shop-right');
 assert.equal(stagePortraitKey(z,s.speech,s.speech[3].from),'a-surprised-raise-eyes-closed');
 assert.equal(stagePortraitKey(z,s.speech,s.speech[4].from),'a-surprised-raise-eyes-open');
 assert.ok(stageAssets(s).includes('generated/cast/a-surprised-raise-eyes-closed.png'));
 const prop=s.layers.find(l=>l.id==='script-prop-market-0');
 assert.equal(prop.to,s.speech[2].from);
 assert.equal(plan.layoutScenes.at(-1).to,'end');
});
test('invalid references, roles, properties and timing fail',()=>{
 for(const mutate of [
 p=>p.scenes[0].dialogue[0].actor='bad',
 p=>p.scenes[0].dialogue[0].emotion='bad',
 p=>p.scenes[0].dialogue[0].gapFrames=-1,
 p=>p.scenes[0].dialogue[0].typo=true,
 p=>p.scenes[0].bgm='basket',
 p=>p.scenes[1].dialogue[1].reactions.clerk={emotion:'happy'},
 p=>p.scenes[1].dialogue[0].se='test-cut',
 p=>p.scenes[0].props[0].slot='left',
 p=>p.scenes[2].narrator='missing'
 ]){
  const p=structuredClone(script);mutate(p);assert.throws(()=>prepare(p));
 }
});
test('caption clear and music stop at scene transitions',()=>{
 const p=structuredClone(script);p.scenes[1].bgm=null;p.scenes[2].bgm=null;
 p.scenes[1].dialogue[2].clear=['clerk'];
 const {stage:s}=prepare(p);
 assert.equal(s.audioTracks.find(t=>t.kind==='music').to,s.speech[2].from);
 assert.equal(visibleLayers(s,s.speech[4].from).filter(l=>l.captionLines).length,1);
});
