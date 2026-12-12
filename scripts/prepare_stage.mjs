import {readFile,writeFile,access} from 'node:fs/promises';
import {compileStage,stageAssets} from '../src/stage.mjs';
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const plan=await read(process.argv[2]??'episodes/stage-proof.json');
const manifest=process.argv[3]?await read(process.argv[3]):undefined;
const stage=compileStage(plan,await read('out/timeline.json'),manifest);
for(const p of stageAssets(stage))await access('public/'+p);
await writeFile('out/stage-timeline.json',JSON.stringify(stage,null,2));
console.log('Stage compiled:',stage.durationInFrames,'frames;',stage.layers.length,'layers;',stage.speech.length,'speech clips');
