import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {buildTimeline} from '../src/model.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const ep=read('../episodes/assets-dialogue.json'),plan=read('../episodes/caption-proof.json'),manifest=read('../assets/manifest.json');
const legacy=buildTimeline(ep,ep.scenes.map(()=>1));
for(const s of legacy.scenes)s.mouth=Array(s.audioFrames).fill(.8);
const active=(stage,frame)=>visibleLayers(stage,frame).filter(l=>l.captionLines);
test('caption replacement, append, keep and scene clear follow speech anchors',()=>{
 const s=compileStage(plan,legacy,manifest),[a,b,c,d,e]=s.speech;
 assert.equal(active(s,a.from).length,1);
 const stack=active(s,b.from);assert.equal(stack.length,2);
 assert.equal(stack[1].y,stack[0].y+stack[0].height+10);
 assert.equal(stack[0].x+stack[0].width,1870);
 assert.ok(stack[0].captionLines.flat().some(g=>g.color==='#b51d1d'));
 assert.equal(active(s,c.from).length,1);
 assert.equal(active(s,d.from).length,2);
 assert.equal(active(s,e.from).length,2);
 assert.equal(active(s,e.from).find(l=>l.actorId==='clerk').text,ep.scenes[3].text);
 assert.equal(active(s,e.from).find(l=>l.actorId==='zundamon').text,ep.scenes[4].text);
});
test('CLEAR removes only the named actor; same-frame replacement leaves no ghost layer',()=>{
 const p=structuredClone(plan);
 p.captions.events.push({at:{speech:4,edge:'start'},op:'CLEAR',actor:'clerk'});
 p.captions.events.push({at:{speech:4,edge:'start'},op:'REPLACE',actor:'zundamon',text:'完了'});
 const s=compileStage(p,legacy,manifest),now=active(s,s.speech[4].from);
 assert.equal(now.length,1);assert.equal(now[0].text,'完了');
 assert.ok(s.layers.every(l=>l.to>l.from));
});
test('invalid actor, stack overflow, offscreen and overlapping captions fail',()=>{
 for(const mutate of [
 p=>p.captions.events[0].actor='unknown',
 p=>p.captions.events[0].speech=3,
 p=>p.captions.styles.zundamon.maxStack=1,
 p=>p.captions.styles.zundamon.y=1060,
 p=>Object.assign(p.captions.styles.clerk,{x:1870,anchorX:'right'}),
 p=>p.captions.events[0].highlight[0].end=999
 ]){
  const p=structuredClone(plan);mutate(p);assert.throws(()=>compileStage(p,legacy,manifest));
 }
});
