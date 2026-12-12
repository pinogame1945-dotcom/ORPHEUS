// Check the complete stage before expensive speech synthesis. Durations measured in the first full remake run.
import {readFile} from 'node:fs/promises';
import {compileStage} from '../../src/stage.mjs';
import {inspectStage} from '../../src/quality.mjs';
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const episode=await read('out/script-dialogue.json'),plan=await read('out/script-stage.json'),manifest=await read('assets-local/library-manifest.json');
const seconds=[1.888,3.029333,2.997333,2.453333,3.669333,2.816,2.314667,3.754667,2.741333,3.957333,2.016,4.128,3.818667,4.181333,3.797333,2.442667,4.522667,2.325333,3.093333,4.629333,2.634667,3.722667,4.565333,1.216,2.048,4.426667,3.626667,4.842667,3.498667,1.824,4.970667,2.112,4.672,4.725333,5.802667,4.170667,3.978667,4.469333,4.458667,4.288,1.888,3.082667,.842667,4.8,4.565333,3.957333,3.658667,5.130667,2.997333,4.085333,.64,4.906667,5.002667,4.693333,4.682667,2.656,4.064,4.629333,3.594667,4.096,1.770667,2.72];
if(episode.scenes.length!==seconds.length)throw Error('Update preflight timing fixture when changing the script');
for(const rounding of [Math.floor,Math.ceil]){
 const legacy={scenes:episode.scenes.map((l,i)=>{const audioFrames=rounding(seconds[i]*30);return {...l,audioFrames,mouth:Array(audioFrames).fill(0),audio:'generated/line-'+i+'.wav'};})};
 const stage=compileStage(plan,legacy,manifest,{a:[600,1000],b:[600,1000]},{deferTypography:true});
 const qa=inspectStage(stage);
 if(qa.errors)throw Error(JSON.stringify(qa.issues.filter(i=>i.severity==='error')));
 console.log('Full chapter structural preflight passed',stage.durationInFrames,'frames;',stage.layers.length,'layers;',qa.warnings,'warnings');
}
