import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {speechOptions} from '../src/speech_options.mjs';
import {VOICES,buildTimeline,validateEpisode} from '../src/model.mjs';
import {compileStage,stagePortraitKey,stageAssets} from '../src/stage.mjs';
import {layerFx,activeOverlays} from '../src/effects.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const ep=read('../episodes/acting-dialogue.json'),plan=read('../episodes/acting-proof.json'),manifest=read('../assets/manifest.json');
const legacy=buildTimeline(ep,ep.scenes.map(()=>1));
for(const s of legacy.scenes)s.mouth=Array(s.audioFrames).fill(.8);
test('synthesis reading and voice options preserve displayed text',()=>{
 const s=ep.scenes[0],o=speechOptions(s,VOICES.a);
 assert.equal(o.text,'おこめがぜんぶうりきれなのだ。');assert.equal(o.query.speedScale,1.02);
 assert.equal(legacy.scenes[0].text,s.text);
 assert.equal(speechOptions({reading:'テスト',prosody:{speed:110}},VOICES.mob_male).speed,110);
 for(const prosody of [{speedScale:10},{foo:1},{pitchScale:.9}]){
  const p=structuredClone(ep);p.scenes[0].prosody=prosody;assert.throws(()=>validateEpisode(p));
 }
 assert.throws(()=>speechOptions({reading:'テスト',prosody:{pitchScale:.1}},VOICES.mob_male));
});
test('acting cues switch expression during another speaker and force eyes/mouth',()=>{
 const s=compileStage(plan,legacy,manifest),market=s.layers.find(l=>l.id==='z-market'),shop=s.layers.find(l=>l.id==='z-shop'),clerk=s.speech[3].from;
 assert.equal(stagePortraitKey(market,s.speech,8),'a-confused-think-blink-open');
 assert.equal(stagePortraitKey(shop,s.speech,clerk),'a-surprised-raise-eyes-closed');
 assert.equal(stagePortraitKey(shop,s.speech,clerk+12),'a-confused-think-eyes-closed');
 assert.ok(stageAssets(s).includes('generated/cast/a-surprised-raise-eyes-closed.png'));
 const move=s.speech[1].from;
 assert.equal(layerFx(s.effects,'z-market',move+12).x,-65);
 assert.notEqual(layerFx(s.effects,'z-react',s.speech[4].from+2).x,0);
 assert.ok(!activeOverlays(s.effects,move+2).some(e=>e.type==='move'));
});
test('invalid acting cues fail before rendering',()=>{
 for(const cue of [{at:-1,eyes:'closed'},{at:0,eyes:'bad'},{at:0,roleLine:999},{at:0,mouth:'bad'}]){
  const p=structuredClone(plan);p.layers.find(l=>l.id==='z-market').acting=[cue];assert.throws(()=>compileStage(p,legacy,manifest));
 }
});
