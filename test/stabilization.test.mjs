import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileFlows,expandSceneTemplates} from '../src/flow.mjs';
import {compileScript} from '../src/script_compiler.mjs';
import {compileStage} from '../src/stage.mjs';
import {buildTimeline} from '../src/model.mjs';
import {cacheKey,segmentRanges,visualInputs} from '../src/segment_cache.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
test('M-1 insertion in first scene does not invalidate unrelated later scenes',()=>{
 const s=read('episodes/script-proof.json'),manifest=read('assets/manifest.json');
 const keys=script=>{
  const {episode,plan}=compileScript(script,manifest),legacy=buildTimeline(episode,episode.scenes.map(()=>4));
  for(const l of legacy.scenes)l.mouth=Array(l.audioFrames).fill(0);
  const t=compileStage(plan,legacy,manifest);
  return segmentRanges(t).map(r=>cacheKey(visualInputs(t,r)));
 };
 const before=keys(s);s.scenes[0].props.push({...s.scenes[0].props[0],x:.2});
 const after=keys(s);assert.notEqual(after[0],before[0]);assert.deepEqual(after.slice(1),before.slice(1));
});
test('M-1 preserves relative z/order across overlays, L-1 graph mode invalidates old path',()=>{
 const l={id:'l',from:0,to:10,z:1,order:1,type:'solid'},e={id:'e',from:0,to:10,z:1,order:2,type:'dim'};
 const t={layers:[l],effects:[e],speech:[]},r={from:0,to:10};
 const key=()=>cacheKey(visualInputs(t,r)),a=key();
 l.order=100;e.order=200;assert.equal(key(),a);
 e.order=0;assert.notEqual(key(),a);e.order=200;
 t.layers.push({id:'later',type:'group',from:10,to:20,z:1,order:5});assert.notEqual(key(),a);
});
test('M-2 bounded argument expansion rejects exponential cloning before allocation',()=>{
 const library={};
 for(let i=0;i<23;i++)library['T'+i]={params:['x'],body:{op:'call',name:'T'+(i+1),args:{x:[{$arg:'x'},{$arg:'x'}]}}};
 library.T23={params:['x'],body:{op:'wait',frames:1}};
 assert.throws(()=>compileFlows([{body:{op:'call',name:'T0',args:{x:'v'}}}],library,x=>x,30),/expansion limit/);
 const deep='x'.repeat(8000001);
 assert.throws(()=>expandSceneTemplates({sceneTemplates:{T:{params:['x'],body:{label:{$arg:'x'}}}},scenes:[{template:'T',args:{x:deep}}]}),/expansion limit/);
});
