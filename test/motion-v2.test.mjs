import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileMotionTracks,sampleMotion,springProgress} from '../src/keyframes.mjs';
import {compileFlows} from '../src/flow.mjs';
import {graphAt,compileGraphGeometry} from '../src/graph.mjs';
const layer={id:'a',type:'shape',x:100,y:100,width:100,height:100,from:0,to:60};
const c=(keys,target='a')=>compileMotionTracks([{target,from:0,to:60,keyframes:keys}],[layer],x=>x,60)[0];
test('axis multipliers preserve scalar and sparse inheritance',()=>{
 const t=c([{at:0,scale:2,scaleX:1.2,ease:'linear'},{at:1,scaleY:.8}]);
 assert.equal(sampleMotion(t,0).scale,2);assert.equal(sampleMotion(t,59).scaleX,1.2);assert.equal(sampleMotion(t,59).scaleY,.8);
 assert.throws(()=>c([{at:0,scaleX:1},{at:1}], '@camera'));
 assert.throws(()=>c([{at:0,scaleY:0},{at:1}]));
});
test('damped spring is deterministic, finite, overshoots, and lands exactly',()=>{
 for(const damping of [0,12,2*Math.sqrt(170),50]){
  const s={mass:1,stiffness:170,damping,seconds:.6};
  assert.equal(springProgress(0,s),0);assert.equal(springProgress(1,s),1);
  assert.ok(Array.from({length:101},(_,i)=>springProgress(i/100,s)).every(Number.isFinite));
 }
 assert.ok(Array.from({length:100},(_,i)=>springProgress(i/100)).some(x=>x>1.01));
 const t=c([{at:0,scale:.1,ease:'spring'},{at:1,scale:1}]);
 assert.equal(sampleMotion(t,59).scale,1);
 assert.deepEqual(sampleMotion(t,15),sampleMotion(t,15));
 assert.throws(()=>c([{at:0,ease:'spring',spring:{mass:0}},{at:1}]));
 assert.throws(()=>c([{at:0,spring:{}},{at:1}]));
});
test('graph applies nonuniform scale around center',()=>{
 const layers=[{...layer}];compileGraphGeometry(layers);
 const t=c([{at:0,scaleX:2,scaleY:.5},{at:1}]);
 const m=graphAt(layers,[],[t],0).state('a').matrix;
 assert.deepEqual(m.map(v=>Math.round(v*100)/100),[2,0,0,.5,-150,75]);
});
test('all motion presets expand and validate',()=>{
 const lib=JSON.parse(readFileSync(new URL('../assets/motion-presets.json',import.meta.url),'utf8'));
 for(const [name,p] of Object.entries(lib)){
  const args=Object.fromEntries(p.params.map(k=>[k,k==='target'?'a':k==='frames'?30:100]));
  const f=compileFlows([{from:0,body:{op:'call',name,args}}],lib,x=>x,60);
  assert.equal(compileMotionTracks(f.motionTracks,[layer],x=>x,60).length,1);
 }
});
