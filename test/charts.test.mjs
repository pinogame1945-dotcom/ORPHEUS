import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileChart,chartGeometry} from '../src/charts.mjs';
import {compileScript} from '../src/script_compiler.mjs';
import {compileStage} from '../src/stage.mjs';
import {buildTimeline} from '../src/model.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const manifest=read('../assets/manifest.json'),plan=read('../episodes/chart-proof.json'),script=read('../episodes/script-proof.json');
const chart=plan.layoutScenes[0].media.center.chart;
test('bar geometry uses a zero baseline and represents exact ratios',()=>{
 const c=compileChart(chart),g=chartGeometry(c);
 assert.equal(g.points[0].y,g.bottom);
 assert.ok(g.points[2].y<g.points[1].y);
 assert.ok(Math.abs((g.bottom-g.points[1].y)/(g.bottom-g.points[2].y)-8/15)<1e-9);
 assert.ok(g.ceiling>=15);
 const zero=chartGeometry(compileChart({...chart,values:[{label:'A',value:0},{label:'B',value:0}]}));
 assert.ok(zero.ceiling>0&&zero.points.every(p=>p.y===zero.bottom));
});
test('both chart kinds compile as scene media, script media remains compatible',()=>{
 const input=structuredClone(script);
 input.scenes[2].media.center={chart:plan.layoutScenes[1].media.center.chart};
 const compiled=compileScript(input,manifest),legacy=buildTimeline(compiled.episode,compiled.episode.scenes.map(()=>2));
 for(const s of legacy.scenes)s.mouth=Array(s.audioFrames).fill(.8);
 const stage=compileStage(plan,legacy,manifest);
 assert.deepEqual(stage.layers.filter(l=>l.type==='chart').map(l=>l.chart.type),['bar','line']);
 assert.equal(compileStage(compiled.plan,legacy,manifest).layers.find(l=>l.type==='chart').chart.type,'line');
});
test('reject missing sources, negative and invalid values, ambiguous media',()=>{
 for(const patch of [{source:''},{type:'pie'},{values:[{label:'A',value:-1},{label:'B',value:2}]},{values:[{label:'A',value:1},{label:'A',value:2}]},{color:'url(x)'}])
  assert.throws(()=>compileChart({...chart,...patch}));
 const p=structuredClone(plan);p.layoutScenes[0].media.center.text='ambiguous';
 const {episode}=compileScript(script,manifest),legacy=buildTimeline(episode,episode.scenes.map(()=>2));
 for(const s of legacy.scenes)s.mouth=Array(s.audioFrames).fill(.8);
 assert.throws(()=>compileStage(p,legacy,manifest));
});

test('chart source can remain in data without displaying it',()=>{
 const c=compileChart({...chart,showSource:false});
 assert.equal(c.source,chart.source);assert.equal(c.showSource,false);
 assert.equal(compileChart(chart).showSource,undefined);
 assert.throws(()=>compileChart({...chart,showSource:'false'}));
 assert.throws(()=>compileChart({...chart,showSource:false,source:''}));
});
