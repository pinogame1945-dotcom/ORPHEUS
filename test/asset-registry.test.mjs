import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileStage,visibleLayers,stagePortraitKey,stageAssets} from '../src/stage.mjs';
import {buildTimeline} from '../src/model.mjs';
import {compileRegistry} from '../src/asset_registry.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const ep=read('../episodes/assets-dialogue.json'),plan=read('../episodes/assets-proof.json'),manifest=read('../assets/manifest.json');
const legacy=buildTimeline(ep,ep.scenes.map(()=>1));
for(const s of legacy.scenes)s.mouth=Array(s.audioFrames).fill(.8);
test('registry, static actor, scene cut, relative prop and credits',()=>{
 const s=compileStage(plan,legacy,manifest),p=s.layers.find(l=>l.id==='basket'),z=s.layers.find(l=>l.id==='z-market');
 const clerk=s.layers.find(l=>l.id==='clerk'),cut=s.speech[2].from;
 assert.equal(clerk.type,'image');assert.equal(clerk.src,'stage-proof/clerk.svg');
 assert.equal(p.from,z.from);assert.equal(p.to,cut);assert.equal(p.z,z.z+1);
 assert.ok(Math.abs(p.x-(z.x+(1-.64-.45)*z.width))<.001);
 assert.equal(p.flip,true);assert.equal(p.width,.45*z.width);
 const ids=f=>visibleLayers(s,f).map(l=>l.id);
 assert.ok(ids(cut-1).includes('market')&&ids(cut-1).includes('basket'));
 assert.ok(ids(cut).includes('shop')&&ids(cut).includes('clerk')&&!ids(cut).includes('basket'));
 assert.equal(s.assetCredits.length,4);assert.ok(stageAssets(s).includes('stage-proof/basket.svg'));
 assert.equal(stagePortraitKey(z,s.speech,0),'a-confused-think-eyes-open');
 const zz=s.layers.find(l=>l.id==='z-shop');
 assert.equal(stagePortraitKey(zz,s.speech,s.speech[3].from),'a-happy-neutral-eyes-closed');
});
test('reject invalid registry, speaker, attachment and missing asset',()=>{
 const m=structuredClone(manifest);m.assets[0].path='../bad.png';assert.throws(()=>compileRegistry(m));
 const n=structuredClone(manifest);n.assets[0].license='';assert.throws(()=>compileRegistry(n));
 for(const patch of [{asset:'not-found'},{attachTo:'market'},{to:'end'},{z:1}]){
  const p=structuredClone(plan);Object.assign(p.layers.find(l=>l.id==='basket'),patch);
  assert.throws(()=>compileStage(p,legacy,manifest));
 }
 const p=structuredClone(plan);p.speech[0].actor='clerk';assert.throws(()=>compileStage(p,legacy,manifest));
});
