// DRAFT: compile the same visual stage using estimated or previously measured speech timing.
import {readFile,writeFile,mkdir,access} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {compileStage,stageAssets} from '../src/stage.mjs';
import {storyboardTimeline} from '../src/storyboard.mjs';
import {requiredCaptionFonts} from '../src/caption_fonts.mjs';
import {inspectStage} from '../src/quality.mjs';
import {prepareMedia} from './prepare_media.mjs';
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const [manifestPath='assets/manifest.json',timingPath]=process.argv.slice(2);
const episode=await read('out/script-dialogue.json'),plan=await read('out/script-stage.json'),manifest=await read(manifestPath);
const seconds=timingPath?await read(timingPath):undefined;
let castSizes={};
try{const report=await read('out/cast-report.json');for(const [speaker,r] of Object.entries(report)){const size=Object.values(r.variants??{})[0]?.size;if(size?.length===2)castSizes[speaker]=size;}}catch(e){if(e.code!=='ENOENT')throw e;}
let stage=compileStage(plan,storyboardTimeline(episode,plan,seconds),manifest,castSizes,{deferTypography:true});
await mkdir('out',{recursive:true});
const file='out/storyboard-stage.json';
await writeFile(file,JSON.stringify(stage,null,2));
if(requiredCaptionFonts([...stage.layers,...stage.effects]).length){
 execFileSync(process.env.ORPHEUS_CAPTION_PYTHON??'python3',['scripts/raster_caption_fonts.py',file],{stdio:'inherit'});
 stage=await read(file);
}
const qa=inspectStage(stage);
for(const p of stageAssets({...stage,speech:[],audioTracks:[]}))await access('public/'+p);
if(qa.errors)throw Error('Storyboard preflight: '+JSON.stringify(qa.issues.filter(i=>i.severity==='error')));
if(stage.layers.some(l=>l.type==='media'))await prepareMedia(stage);
stage.visualOnly=true;
stage.storyboardTiming=seconds?'reference':'estimated';
await writeFile(file,JSON.stringify(stage,null,2));
await writeFile('out/storyboard-preflight.json',JSON.stringify(qa,null,2));
console.log('Visual stage prepared:',stage.durationInFrames,'frames; timing',stage.storyboardTiming);
