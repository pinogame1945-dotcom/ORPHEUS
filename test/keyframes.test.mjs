import test from 'node:test';
import assert from 'node:assert/strict';
import {compileMotionTracks,motionAt,sampleMotion} from '../src/keyframes.mjs';
import {compileStage} from '../src/stage.mjs';
import {compileScript} from '../src/script_compiler.mjs';
import {visualInputs,cacheKey,audioInputs} from '../src/segment_cache.mjs';
import {readFileSync} from 'node:fs';
const layer={id:'packet',type:'solid',from:0,to:30};
const base={target:'packet',from:0,to:21,keyframes:[{at:0,x:0,ease:'linear'},{at:.5,x:100,rotation:90,scale:2,opacity:.5,ease:'linear'},{at:1,x:200,rotation:180}]};
const compile=t=>compileMotionTracks(t,[layer],x=>x,30);
test('exact endpoints, sparse properties, linear motion, seek independent',()=>{
 const [t]=compile([base]);
 assert.equal(sampleMotion(t,0).x,0);
 assert.equal(sampleMotion(t,5).x,50);
 assert.equal(sampleMotion(t,10).rotation,90);
 assert.equal(sampleMotion(t,20).rotation,180);
 assert.equal(sampleMotion(t,20).scale,2);
 assert.equal(sampleMotion(t,20).opacity,.5);
 assert.equal(sampleMotion(t,21),null);
 assert.deepEqual(sampleMotion(t,5),sampleMotion(t,5));
});
test('repeat and pingpong include both endpoints even with uneven cycle lengths',()=>{
 const [t]=compile([{...base,to:11,repeat:2,direction:'pingpong',keyframes:[{at:0,x:0,ease:'linear'},{at:1,x:100}]}]);
 assert.deepEqual([0,5,6,10].map(f=>sampleMotion(t,f).x),[0,100,100,0]);
});
test('easing, hold and explicit pivot',()=>{
 const [t]=compile([{...base,pivot:{x:0,y:1},keyframes:[{at:0,x:0,ease:'hold'},{at:.5,x:100,ease:'easeIn'},{at:1,x:200}]}]);
 assert.equal(sampleMotion(t,9).x,0);assert.equal(sampleMotion(t,10).x,100);assert.equal(sampleMotion(t,15).x,125);
 assert.deepEqual(sampleMotion(t,0).pivot,{x:0,y:1});
});
test('reject invalid targets, intervals, overlap, keys and pivot',()=>{
 for(const patch of [{target:'missing'},{to:31},{repeat:20},{pivot:{x:2,y:0}},{keyframes:[{at:0},{at:0}]},{keyframes:[{at:0},{at:1,opacity:2}]},{keyframes:[{at:0,ease:'oops'},{at:1}]}])
  assert.throws(()=>compile([{...base,...patch}]));
 assert.throws(()=>compile([base,{...base,from:10,to:30}]));
 assert.throws(()=>compile([{...base,target:'@camera'}]));
});
test('compiled stage uses motion tracks, camera motion and cache invalidation',()=>{
 const legacy={scenes:[{speaker:'a',text:'demo',audio:'generated/line-0.wav',audioFrames:30,mouth:Array(30).fill(.5)}]};
 const plan={version:1,speech:[{line:0}],layers:[{id:'packet',type:'solid',color:'#ff0000',width:100,height:100}],motionTracks:[base,{target:'@camera',from:0,to:30,keyframes:[{at:0,scale:1},{at:1,x:-100,y:-100,scale:1.5}]}]};
 const t=compileStage(plan,legacy);
 assert.equal(motionAt(t.motionTracks,'@camera',29).scale,1.5);
 assert.equal(motionAt(t.motionTracks,'packet',10).x,100);
 const r={from:0,to:10},other={from:21,to:30};
 const a=cacheKey(visualInputs(t,r)),b=cacheKey(visualInputs(t,other)),audio=cacheKey(audioInputs(t));
 t.motionTracks[0].keyframes[1].x=123;
 assert.notEqual(cacheKey(visualInputs(t,r)),a);
 assert.equal(cacheKey(visualInputs(t,other)),b);
 assert.equal(cacheKey(audioInputs(t)),audio);
});
test('script accepts extraMotions without mutating source',()=>{
 const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
 const script=read('../episodes/script-proof.json'),manifest=read('../assets/manifest.json');
 script.extraMotions=[{target:'@camera',keyframes:[{at:0},{at:1,scale:1.2}]}];
 const {plan}=compileScript(script,manifest);
 assert.deepEqual(plan.motionTracks,script.extraMotions);assert.notEqual(plan.motionTracks,script.extraMotions);
});
