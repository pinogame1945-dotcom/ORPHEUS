import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compileScript} from '../src/script_compiler.mjs';
import {buildTimeline} from '../src/model.mjs';
import {compileStage} from '../src/stage.mjs';
import {segmentRanges,visualInputs,cacheKey,audioInputs} from '../src/segment_cache.mjs';
import {exportSubtitles} from '../src/subtitles.mjs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
test('10-minute speech timeline and scene boundaries compile with >40 utterances',()=>{
 const s=read('../episodes/script-proof.json'),manifest=read('../assets/manifest.json');
 const sample=s.scenes.at(-1);delete sample.bgm;
 s.scenes=Array.from({length:60},(_,i)=>({...structuredClone(sample),id:'scene'+i,dialogue:[{actor:'clerk',text:'確認します。',gapFrames:0},{actor:'clerk',text:'次へ進みます。',gapFrames:0}]}));
 const {episode,plan}=compileScript(s,manifest);
 assert.equal(episode.scenes.length,120);
 const legacy=buildTimeline(episode,episode.scenes.map(()=>5));
 for(const s of legacy.scenes)s.mouth=Array(s.audioFrames).fill(0);
 const t=compileStage(plan,legacy,manifest);
 assert.equal(t.durationInFrames,18000);
 const r=segmentRanges(t,180);
 assert.equal(r[0].from,0);assert.equal(r.at(-1).to,18000);assert.ok(r.every((x,i)=>x.to-x.from<=180&&(!i||r[i-1].to===x.from)));
});
test('segment size preserves cuts and exact coverage',()=>{
 const t={durationInFrames:75,layoutScenes:[{from:0,to:35},{from:35,to:75}]};
 assert.deepEqual(segmentRanges(t,20),[{from:0,to:20},{from:20,to:35},{from:35,to:55},{from:55,to:75}]);
 assert.throws(()=>segmentRanges(t,0));
});
test('SRT and VTT use exact speech boundaries, not decorative captions',()=>{
 const t={durationInFrames:300,speech:[{from:0,to:30,text:'開始'},{from:60,to:90,text:'A < B'}]};
 assert.match(exportSubtitles(t),/00:00:00,000 --> 00:00:01,000\n開始/);
 assert.match(exportSubtitles(t,'vtt'),/^WEBVTT\n\n00:00:00\.000 --> 00:00:01\.000/);
 assert.match(exportSubtitles(t),/A < B/);
 assert.match(exportSubtitles(t,'vtt'),/A &lt; B/);
 assert.throws(()=>exportSubtitles({...t,speech:[{from:3,to:2,text:'x'}]}));
});
