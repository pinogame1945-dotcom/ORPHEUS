// Reference/estimated visual timing for the current script. Real duration is determined by TTS.
import {readFile} from 'node:fs/promises';
import {compileStage} from '../../src/stage.mjs';
import {inspectStage} from '../../src/quality.mjs';
import {storyboardTimeline} from '../../src/storyboard.mjs';
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const episode=await read('out/script-dialogue.json'),plan=await read('out/script-stage.json'),manifest=await read('assets-local/library-manifest.json');
const seconds=await read('episodes/cyber-revolution-2026/reference-timings.json');
const stage=compileStage(plan,storyboardTimeline(episode,plan,seconds),manifest,{a:[600,1000],b:[600,1000]},{deferTypography:true});
const qa=inspectStage(stage);if(qa.errors)throw Error(JSON.stringify(qa.issues.filter(i=>i.severity==='error')));
console.log('Structural preflight passed',stage.durationInFrames);
