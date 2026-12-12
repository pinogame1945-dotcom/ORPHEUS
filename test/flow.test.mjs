import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileFlows} from '../src/flow.mjs';
import {compileStage} from '../src/stage.mjs';
import {compileScript} from '../src/script_compiler.mjs';
import {compileVisualEffects,transitionCoverage,particleState,filterAt,cameraFor} from '../src/visual_effects.mjs';
import {cacheKey,visualInputs,audioInputs} from '../src/segment_cache.mjs';
const wait=frames=>({op:'wait',frames});
const effect=frames=>({op:'effect',frames,data:{type:'shake',amplitude:12}});
const run=(body,templates,from=0)=>compileFlows([{from,body}],templates,a=>a==='end'?120:typeof a==='object'?60+a.offset:a,120);
test('sequence parallel stagger repeat wait cue compose on absolute timeline',()=>{
 const f=run({op:'sequence',steps:[wait(5),{op:'parallel',steps:[effect(10),wait(20)]},{op:'stagger',stepFrames:3,steps:[effect(4),effect(4)]},{op:'repeat',count:2,body:effect(5)},{op:'cue',at:{speech:1,edge:'start',offset:0},body:effect(5)}]});
 assert.deepEqual(f.effects.map(x=>[x.from,x.to]),[[5,15],[25,29],[28,32],[32,37],[37,42],[60,65]]);
 assert.equal(new Set(f.effects.map(x=>x.id)).size,6);
});
test('parameterized templates and nested calls do not mutate inputs',()=>{
 const templates={pulse:{params:['target','frames'],body:{op:'visual',frames:{$arg:'frames'},data:{type:'glow',target:{$arg:'target'}}}},two:{params:['target'],body:{op:'repeat',count:2,body:{op:'call',name:'pulse',args:{target:{$arg:'target'},frames:8}}}}};
 const orig=structuredClone(templates);
 const f=run({op:'call',name:'two',args:{target:'a'}},templates);
 assert.deepEqual(f.visualEffects.map(x=>[x.target,x.from,x.to]),[['a',0,8],['a',8,16]]);
 assert.deepEqual(templates,orig);
});
test('invalid flow, expansion overflow, backwards cue and recursive template reject',()=>{
 for(const body of [{op:'wait',frames:-1},{op:'wait',frames:121},{op:'repeat',count:121,body:wait(1)},{op:'sequence',steps:[wait(20),{op:'cue',at:10,body:wait(1)}]},{op:'unknown'},{op:'effect',frames:5,data:{type:'shake',from:1}}])assert.throws(()=>run(body));
 const templates={loop:{params:[],body:{op:'call',name:'loop',args:{}}}};
 assert.throws(()=>run({op:'call',name:'loop'},templates));
 assert.throws(()=>run({op:'call',name:'loop',args:{extra:1}},templates));
});
const legacy={scenes:[{speaker:'a',text:'test',audio:'generated/line-0.wav',audioFrames:120,mouth:Array(120).fill(.5)}]};
const plan={version:1,speech:[{line:0}],layers:[{id:'a',type:'solid',color:'#ffffff',width:100,height:100}],flows:[{from:10,body:{op:'parallel',steps:[{op:'motion',frames:20,data:{target:'a',keyframes:[{at:0},{at:1,x:100}]}},{op:'visual',frames:20,data:{type:'audioPulse',target:'a',strength:2}}]}}],visualEffects:[{id:'flash',type:'flash',from:50,to:61},{id:'wipe',type:'wipe',from:70,to:81,mode:'through'}]};
test('compiled stage combines flow and direct effects with deterministic cache identity',()=>{
 const t=compileStage(plan,legacy);assert.equal(t.motionTracks[0].from,10);assert.equal(t.visualEffects.length,3);
 assert.equal(filterAt(t.visualEffects,'a',15,t.speech),'brightness(2)');
 assert.equal(transitionCoverage(t.visualEffects[0],50),1);
 assert.equal(transitionCoverage(t.visualEffects[1],75),1);
 const r={from:0,to:40},later={from:90,to:120},old=cacheKey(visualInputs(t,r)),other=cacheKey(visualInputs(t,later)),audio=cacheKey(audioInputs(t));
 t.visualEffects.at(-1).strength=1;
 assert.notEqual(cacheKey(visualInputs(t,r)),old);assert.equal(cacheKey(visualInputs(t,later)),other);assert.equal(cacheKey(audioInputs(t)),audio);
});
test('visual particles and parallax are deterministic; invalid targets reject',()=>{
 const effects=compileVisualEffects([{id:'p',type:'particles',from:0,to:20,seed:12,count:8},{id:'d',type:'parallax',target:'a',factor:.5}], [{id:'a',type:'solid',from:0,to:120}],x=>x==='end'?120:x,120,new Set());
 assert.equal(particleState(effects[0],10).length,8);
 assert.deepEqual(particleState(effects[0],10),particleState(effects[0],10));
 assert.deepEqual(cameraFor(effects,'a',10,{x:100,y:40,scale:2}),{x:50,y:20,scale:1.5});
 for(const e of [{id:'x',type:'blur',target:'missing'},{id:'x',type:'particles',count:1000},{id:'x',type:'flash',color:'red'}])assert.throws(()=>compileVisualEffects([e],[],x=>x==='end'?120:x,120,new Set()));
});
test('scene template materializes full scene, old script unchanged, flow library accepted',()=>{
 const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8')),s=read('../episodes/script-proof.json'),manifest=read('../assets/manifest.json');
 const expected=compileScript(s,manifest);
 const body=structuredClone(s.scenes[0]);body.id={$arg:'id'};
 s.sceneTemplates={market:{params:['id'],body}};s.scenes[0]={template:'market',args:{id:'market'}};
 const actual=compileScript(s,manifest);assert.deepEqual(actual,expected);
 assert.equal(s.scenes[0].template,'market');
});
