import test from 'node:test';
import assert from 'node:assert/strict';
import {compileStage,stageAssets} from '../src/stage.mjs';
import {mediaFrame} from '../src/media.mjs';
import {audioInputs,visualInputs} from '../src/segment_cache.mjs';
const manifest={version:1,actors:[],assets:[{id:'clip',kind:'video',path:'fixture/clip.mp4',duration:2,hasAudio:true,source:'test',license:'test',credit:'test'}]};
const legacy={scenes:[{speaker:'a',text:'test',audio:'generated/line-0.wav',audioFrames:120,mouth:Array(120).fill(0)}]};
const plan={version:1,speech:[{line:0}],layers:[{id:'v',type:'media',asset:'clip',from:10,to:110,media:{start:.5,end:1.5,speed:2,loop:true,volume:.4}}]};
test('registered media with trim, speed and loop has deterministic frame positions and provenance',()=>{
 const t=compileStage(plan,legacy,manifest),l=t.layers[0];
 assert.equal(l.media.cycleFrames,15);assert.equal(mediaFrame(l,25),0);assert.equal(mediaFrame(l,24),14);
 assert.ok(stageAssets(t).includes('fixture/clip.mp4'));assert.equal(t.assetCredits[0].id,'clip');
 l.mediaAudio='generated/m.wav';l.renderSrc='generated/m.mp4';
 assert.equal(audioInputs(t).mediaAudio[0].gain,.4);assert.equal(visualInputs(t,{from:0,to:30}).layers[0].renderSrc,l.renderSrc);
});
test('reject unknown asset, malformed trim/speed, audio on GIF, bad masks and keys',()=>{
 for(const m of [{speed:0},{end:9},{start:1.8,end:1},{volume:2},{mask:{left:60,right:60}},{key:{color:'bad'}},{loop:'yes'}]){
  const p=structuredClone(plan);Object.assign(p.layers[0].media,m);assert.throws(()=>compileStage(p,legacy,manifest));
 }
 const p=structuredClone(plan);p.layers[0].asset='missing';assert.throws(()=>compileStage(p,legacy,manifest));
 const gif=structuredClone(manifest);gif.assets[0].kind='gif';assert.throws(()=>compileStage(plan,legacy,gif));
});
test('alpha and chromakey use frame addressing with nonloop hold',()=>{
 const p=structuredClone(plan);p.layers[0].media={alpha:true,key:{color:'#00ff00'},mask:{left:10},reverse:true};
 const l=compileStage(p,legacy,manifest).layers[0];assert.equal(l.media.alpha,true);assert.equal(mediaFrame(l,109),59);
});
