import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateEpisode,buildTimeline,visibleCast,VOICES} from '../src/model.mjs';
const episode=JSON.parse(readFileSync(new URL('../episodes/voice-eval.json',import.meta.url)));
test('mixed speech test has five speakers and two engines',()=>{
 validateEpisode(episode);
 const t=buildTimeline(episode,episode.scenes.map(()=>1));
 assert.equal(new Set(t.scenes.map(s=>s.speaker)).size,5);
 assert.deepEqual(new Set(t.scenes.map(s=>VOICES[s.speaker].engine)),new Set(['voicevox','aquestalk']));
 assert.equal(t.credits.filter(c=>c==='AquesTalk1').length,1);
 assert.deepEqual(visibleCast(t.scenes[0]),[]);
 assert.deepEqual(visibleCast(t.scenes[3]),['a','b']);
});
test('invalid phonetic input and cast fail early',()=>{
 for(const patch of [{reading:undefined},{reading:''},{reading:'a\0b'},{cast:['narrator']}]) {
  const e=structuredClone(episode);Object.assign(e.scenes[0],patch);
  assert.throws(()=>validateEpisode(e));
 }
});
test('narration-only timeline is valid',()=>{
 const e={title:'語り',scenes:[episode.scenes[0],episode.scenes[1]]};
 assert.deepEqual(buildTimeline(e,[1,2]).credits,['AquesTalk1']);
});
