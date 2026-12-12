import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {buildTimeline} from '../src/model.mjs';
import {PRESETS} from '../src/layouts.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const ep=read('../episodes/acting-dialogue.json'),plan=read('../episodes/layout-proof.json'),manifest=read('../assets/manifest.json');
const legacy=buildTimeline(ep,ep.scenes.map(()=>1));
for(const s of legacy.scenes)s.mouth=Array(s.audioFrames).fill(.8);
test('all seven layout presets compile and switch with no old scene captions',()=>{
 const s=compileStage(plan,legacy,manifest);
 assert.deepEqual(s.layoutScenes.map(x=>x.layout),['SOLO','DIALOGUE','EVIDENCE','NARRATION','REACTION','COMMENTARY','COMPARE']);
 for(const sc of s.layoutScenes){
  const l=visibleLayers(s,sc.from);
  assert.ok(l.length>=3);assert.ok(l.every(x=>x.id.startsWith('layout-'+sc.id+'-')));
  const captions=l.filter(x=>x.captionLines);assert.equal(captions.length,1);
  for(const c of captions)assert.ok(c.x>=0&&c.y>=0&&c.x+c.width<=1920&&c.y+c.height<=1080);
 }
 assert.equal(s.effects.filter(e=>e.type==='comments').length,1);
 assert.equal(s.audioTracks.length,1);
});
test('scene override and raw layer remain possible',()=>{
 const p=structuredClone(plan);
 p.layoutScenes[0].actors.right.box={x:1100};
 p.layoutScenes[0].captions={right:{actor:'zundamon',style:{fontSize:40}}};
 p.layers.push({id:'global-label',type:'text',text:'raw',width:100,height:50,z:50});
 const s=compileStage(p,legacy,manifest);
 assert.equal(s.layers.find(l=>l.id==='layout-solo-right').x,1100);
 assert.equal(s.layers.find(l=>l.id==='layout-solo-caption-0').fontSize,40);
 assert.ok(s.layers.some(l=>l.id==='global-label'));
});
test('reject invalid layout, slots, discontinuous timeline and caption region',()=>{
 for(const mutate of [
 p=>p.layoutScenes[0].layout='BAD',
 p=>p.layoutScenes[0].actors.left={actor:'clerk'},
 p=>p.layoutScenes[1].from=1,
 p=>p.layoutScenes[2].media.center.box={x:1900},
 p=>p.layoutScenes[3].captions.narrator.style={y:1079},
 p=>p.layoutScenes[5].comments=[],
 p=>p.layoutScenes[0].captionEvents=[{at:{speech:1,edge:'start'},op:'REPLACE',actor:'zundamon',speech:0}]
 ]){
  const p=structuredClone(plan);mutate(p);assert.throws(()=>compileStage(p,legacy,manifest));
 }
});
