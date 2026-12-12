import test from 'node:test';
import assert from 'node:assert/strict';
import {compileStage} from '../src/stage.mjs';
import {graphAt,transformPoint,pathGeometry,samplePath,partialPath} from '../src/graph.mjs';
import {visualInputs,cacheKey} from '../src/segment_cache.mjs';
const legacy={scenes:[{speaker:'a',text:'test',audio:'generated/line-0.wav',audioFrames:60,mouth:Array(60).fill(0)}]};
const shape=(id,x,y,width,height,extra={})=>({id,type:'shape',x,y,width,height,shape:{kind:'rect',fill:'#ffffff'},...extra});
const plan={version:1,speech:[{line:0}],layers:[
 {id:'group',type:'group',x:100,y:200,width:200,height:200,opacity:.5},
 {id:'nested',type:'group',parentId:'group',x:20,y:30,width:100,height:100},
 shape('pc',10,15,50,40,{parentId:'nested'}),
 shape('server',700,300,100,100),
 {id:'wire',type:'path',path:{points:[{target:'pc',x:1,y:.5},{x:500,y:300},{target:'server',x:0,y:.5}],arrow:true,draw:{from:0,to:30}}},
 shape('packet',0,0,20,20,{pathFollow:{path:'wire',rotate:true}})
 ],motionTracks:[{target:'group',keyframes:[{at:0,x:0,ease:'linear'},{at:1,x:100,rotation:0}]}]};
const at=(t,f)=>graphAt(t.layers,t.effects,t.motionTracks,f);
test('nested local coordinates, opacity, moving anchors and follower are deterministic',()=>{
 const t=compileStage(plan,legacy),pc=t.layers.find(l=>l.id==='pc');
 assert.equal(pc.x,130);assert.equal(pc.y,245);
 const a=at(t,0),b=at(t,59);
 assert.equal(a.state('pc').opacity,.5);
 assert.deepEqual(a.path('wire').samples[0],{x:180,y:265});
 assert.deepEqual(b.path('wire').samples[0],{x:280,y:265});
 assert.equal(a.path('wire').visible,0);assert.equal(b.path('wire').visible,1);
 const center=transformPoint(b.state('packet').matrix,{x:10,y:10});assert.ok(Math.abs(center.x-700)<1e-8&&Math.abs(center.y-350)<1e-8);
 assert.deepEqual(at(t,59).state('packet'),b.state('packet'));
});
test('rotation propagates around parent pivot',()=>{
 const p=structuredClone(plan);p.motionTracks[0].keyframes[1]={at:1,rotation:90};
 const t=compileStage(p,legacy),v=transformPoint(at(t,59).state('pc').matrix,{x:130,y:245});
 assert.ok(Math.abs(v.x-255)<1e-8&&Math.abs(v.y-230)<1e-8);
});
test('path length sampling, cubic endpoint, and progressive drawing',()=>{
 const g=pathGeometry([{x:0,y:0},{x:10,y:0},{x:10,y:30}]);assert.deepEqual(samplePath(g,.5),{x:10,y:10,angle:90});
 assert.equal(partialPath(g,0).length,0);assert.equal(partialPath(g,1).length,3);
 const c=pathGeometry([{x:0,y:0},{x:0,y:10},{x:10,y:10},{x:10,y:0}],'cubic');
 assert.equal(samplePath(c,1).x,10);assert.equal(samplePath(c,1).y,0);assert.ok(c.length>10);
});
test('bad parent, cycles, path anchor and intervals fail',()=>{
 for(const change of [
  p=>p.layers[0].parentId='nested',
  p=>p.layers[2].parentId='missing',
  p=>p.layers[4].path.points[0].target='packet',
  p=>p.layers[4].path.points[0].x=2,
  p=>p.layers[3].to=30,
  p=>p.layers[5].pathFollow.path='missing',
  p=>p.layers[1].to=30
 ]){const p=structuredClone(plan);change(p);assert.throws(()=>compileStage(p,legacy));}
});
test('graph dependencies are included in visual cache identity',()=>{
 const t=compileStage(plan,legacy),r={from:0,to:30},key=cacheKey(visualInputs(t,r));
 t.layers.find(l=>l.id==='group').opacity=.8;assert.notEqual(cacheKey(visualInputs(t,r)),key);
});
