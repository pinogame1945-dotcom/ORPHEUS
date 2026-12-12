import test from 'node:test';
import assert from 'node:assert/strict';
import {wrapCaptionGlyphs,badBreak} from '../src/captions.mjs';
import {frameActor,expandLayouts,PRESETS} from '../src/layouts.mjs';
import {RENDER_PROFILES,validRenderScale} from '../src/render_profiles.mjs';
import {compileStage} from '../src/stage.mjs';
import {compileScript} from '../src/script_compiler.mjs';
import {readFileSync} from 'node:fs';
const manifest=JSON.parse(readFileSync(new URL('../assets/manifest.json',import.meta.url)));
const line=t=>Array.from(t,c=>({text:c,color:'#111111'}));
test('automatic wrap preserves text and prevents stranded punctuation',()=>{
 for(const text of ['あいうえお。かきくけこ','あいうえ「かきくけこ」','あいうえおかきくけこ。']){
  const rows=wrapCaptionGlyphs(line(text),5);
  assert.equal(rows.flat().map(g=>g.text).join(''),text);
  assert.ok(rows.every(r=>r.length<=5));
  assert.ok(rows.slice(1).every((r,i)=>!badBreak(rows[i].at(-1).text,r[0].text)));
 }
});
test('cropped portrait honors source aspect ratio and visible fraction',()=>{
 const g=frameActor({x:0,y:180,width:560,height:900},'WAIST_UP',[600,1000]);
 assert.ok(g.y+g.height>1080);assert.ok(Math.abs(g.width/g.height-.6)<1e-10);
 assert.ok(Math.abs((1080-g.y)/g.height-.64)<1e-10);
 assert.throws(()=>frameActor({x:0,y:0,width:560,height:900},'bad'));
});
test('new scene cards and wide evidence compile through ordinary script pipeline',()=>{
 const script={version:1,title:'テスト',scenes:[
 {id:'title',layout:'CHAPTER_CARD',narrator:'zundamon',chapter:{number:'第一章',title:'映像の文法'},dialogue:[{actor:'zundamon',text:'第一章。',caption:'CLEAR_ALL'}]},
 {id:'graph',layout:'EVIDENCE_WIDE',actors:{left:{actor:'zundamon',enterFrames:10},right:'clerk'},media:{center:{chart:{type:'bar',title:'架空データ',unit:'件',source:'例示用',values:[{label:'A',value:2},{label:'B',value:8}]}}},dialogue:[{actor:'zundamon',text:'図解が主役なのだ。'}]}
 ]};
 const {episode,plan}=compileScript(script,manifest);
 const legacy={scenes:episode.scenes.map((l,i)=>({...l,audio:'generated/line-'+i+'.wav',audioFrames:90,mouth:Array(90).fill(0)}))};
 const stage=compileStage(plan,legacy,manifest,{a:[600,1000]});
 assert.ok(stage.layers.some(l=>l.id==='layout-title-card-title'&&l.text==='映像の文法'));
 assert.ok(stage.layers.find(l=>l.id==='layout-graph-left').y+stage.layers.find(l=>l.id==='layout-graph-left').height>1080);
 assert.equal(stage.layers.find(l=>l.id==='layout-graph-media-center').width,1760);
 assert.ok(stage.effects.some(e=>e.id==='layout-graph-left-enterFrames'));
});
test('render profile output sizes and old scales',()=>{
 assert.deepEqual(['draft','preview','review','final'].map(k=>[Math.round(1920*RENDER_PROFILES[k]),Math.round(1080*RENDER_PROFILES[k])]),[[960,540],[1280,720],[1600,900],[1920,1080]]);
 assert.ok(validRenderScale(.25));assert.ok(!validRenderScale(.6));
});

test('editorial chart keeps values, supports per-bar accents and reveal',async()=>{
 const {compileChart,chartGeometry}=await import('../src/charts.mjs');
 const c=compileChart({type:'bar',title:'例示',unit:'件',source:'架空の数値',style:'editorial',revealFrames:30,values:[{label:'A',value:3},{label:'B',value:12,color:'#e65b68'}]});
 assert.deepEqual(c.values.map(p=>p.value),[3,12]);assert.equal(c.values[1].color,'#e65b68');assert.equal(c.revealFrames,30);assert.ok(chartGeometry(c).right>1000);
});
