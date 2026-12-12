import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileScript} from '../src/script_compiler.mjs';
import {compileStage} from '../src/stage.mjs';
import {buildTimeline} from '../src/model.mjs';
import {segmentRanges,visualInputs,audioInputs,cacheKey} from '../src/segment_cache.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
test('IDEA expands opt-in shot, acting and anchored image; no mutation',()=>{
 const script=read('../episodes/script-proof.json'),manifest=read('../assets/manifest.json');
 manifest.assets.push({id:'fx-idea-01',kind:'image',path:'stage-proof/basket.svg',source:'test',license:'test',credit:'test'});
 script.scenes[0].dialogue[0].performance='IDEA';
 const {episode,plan}=compileScript(script,manifest);
 assert.equal(script.scenes[0].dialogue[0].performance,'IDEA');assert.equal(episode.scenes[0].stage.a.emotion,'happy');
 const legacy=buildTimeline(episode,episode.scenes.map(()=>2));for(const s of legacy.scenes)s.mouth=Array(s.audioFrames).fill(.5);
 const t=compileStage(plan,legacy,manifest);
 assert.equal(t.cameras.length,1);assert.ok(t.layers.some(l=>l.id==='performance-0-symbol'&&l.attachTo==='layout-market-right'));
});
test('missing optional assets do not block; manual camera and emotion win',()=>{
 const script=read('../episodes/script-proof.json'),manifest=read('../assets/manifest.json');
 Object.assign(script.scenes[0].dialogue[0],{performance:'PANIC',camera:{shot:'WIDE'},emotion:'happy'});
 const {episode,plan}=compileScript(script,manifest);assert.equal(plan.cameras[0].shot,'WIDE');assert.equal(episode.scenes[0].stage.a.emotion,'happy');
});
test('cache scope: visual edit in scene 2 leaves scene 1 and global audio unchanged',()=>{
 const t={durationInFrames:60,layoutScenes:[{from:0,to:30},{from:30,to:60}],layers:[{id:'a',from:0,to:30,text:'one'},{id:'b',from:30,to:60,text:'two'}],speech:[],audioTracks:[],effects:[]};
 const [a,b]=segmentRanges(t);const before=[cacheKey(visualInputs(t,a)),cacheKey(visualInputs(t,b)),cacheKey(audioInputs(t))];
 t.layers[1].text='changed';
 assert.equal(cacheKey(visualInputs(t,a)),before[0]);assert.notEqual(cacheKey(visualInputs(t,b)),before[1]);assert.equal(cacheKey(audioInputs(t)),before[2]);
});
test('held effects and absolute range contribute to cache identity',()=>{
 const r={from:30,to:60},t={layers:[{id:'a',from:0,to:60}],effects:[{target:'a',from:0,to:5,hold:true,end:1.2}],speech:[]};
 assert.equal(visualInputs(t,r).effects.length,1);
 const old=cacheKey(visualInputs(t,r));t.effects[0].end=1.4;assert.notEqual(cacheKey(visualInputs(t,r)),old);
});
