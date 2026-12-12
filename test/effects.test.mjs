import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileStage} from '../src/stage.mjs';
import {buildTimeline} from '../src/model.mjs';
import {layerFx,shakeFx,activeOverlays,commentRows,radialPoints} from '../src/effects.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const ep=read('../episodes/assets-dialogue.json'),plan=read('../episodes/effects-proof.json'),manifest=read('../assets/manifest.json');
const legacy=buildTimeline(ep,ep.scenes.map(()=>1));
for(const s of legacy.scenes)s.mouth=Array(s.audioFrames).fill(.8);
test('all effect types compile with exact speech anchors and preserve audio',()=>{
 const s=compileStage(plan,legacy,manifest),find=id=>s.effects.find(e=>e.id===id);
 assert.equal(s.effects.length,8);assert.equal(s.audioTracks.length,3);
 assert.equal(find('time-card').from,s.speech[1].to);
 assert.equal(find('time-card').to,s.speech[2].from);
 assert.equal(layerFx(s.effects,'market',0).opacity,0);
 assert.equal(layerFx(s.effects,'market',11).opacity,1);
 assert.equal(layerFx(s.effects,'diagram',s.speech[3].from).scale,.7);
 assert.equal(layerFx(s.effects,'diagram',s.speech[3].from+16).scale,1);
 assert.equal(activeOverlays(s.effects,s.speech[3].from+15)[0].type,'spotlight');
 const shock=s.speech[4].from;
 assert.notEqual(shakeFx(s.effects,shock+2).x,0);
 assert.ok(shakeFx(s.effects,shock+2).scale>1);
 assert.deepEqual(shakeFx(s.effects,shock+15),{x:0,y:0,scale:1});
 assert.equal(radialPoints(find('shock-lines'),0).split(' ').length,3);
 assert.equal(commentRows(find('comments'),shock+15).length,1);
 assert.equal(commentRows(find('comments'),shock+27).length,3);
});
test('invalid effect IDs, anchors, target, geometry and comment timing fail',()=>{
 for(const patch of [{id:'market'},{type:'unknown'},{from:-1},{target:'missing'},{end:2},{hold:'yes'}]){
  const p=structuredClone(plan);Object.assign(p.effects[0],patch);assert.throws(()=>compileStage(p,legacy,manifest));
 }
 for(const [id,patch] of [['diagram-focus',{rect:{x:1900,y:0,width:200,height:50}}],['shock',{amplitude:900}],['comments',{interval:100}]]){
  const p=structuredClone(plan);Object.assign(p.effects.find(e=>e.id===id),patch);assert.throws(()=>compileStage(p,legacy,manifest));
 }
});
test('old stages without effects still compile',()=>{
 const p=structuredClone(plan);delete p.effects;assert.deepEqual(compileStage(p,legacy,manifest).effects,[]);
});
