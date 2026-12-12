import {execFileSync} from 'node:child_process';
import {requiredCaptionFonts} from '../src/caption_fonts.mjs';
import {readFile,writeFile,access,mkdir} from 'node:fs/promises';
import {prepareAudio} from './prepare_audio.mjs';
import {inspectStage} from '../src/quality.mjs';
import {prepareMedia} from './prepare_media.mjs';
import {compileStage,stageAssets} from '../src/stage.mjs';
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const plan=await read(process.argv[2]??'episodes/stage-proof.json');
const manifest=process.argv[3]?await read(process.argv[3]):undefined;
let castSizes={};
try{const report=await read('out/cast-report.json');for(const [speaker,r] of Object.entries(report)){const size=Object.values(r.variants??{})[0]?.size;if(size?.length===2&&size.every(n=>Number.isFinite(n)&&n>0))castSizes[speaker]=size;}}catch{}
let stage=compileStage(plan,await read('out/timeline.json'),manifest,castSizes,{deferTypography:true});
await mkdir('out',{recursive:true});
if(requiredCaptionFonts([...stage.layers,...stage.effects]).length){
 await writeFile('out/stage-timeline.json',JSON.stringify(stage,null,2));
 execFileSync(process.env.ORPHEUS_CAPTION_PYTHON??'python3',['scripts/raster_caption_fonts.py','out/stage-timeline.json'],{stdio:'inherit'});
 stage=await read('out/stage-timeline.json');
}
const qa=inspectStage(stage);
for(const p of stageAssets(stage)){
 try{await access('public/'+p);}catch{qa.issues.push({severity:'error',code:'ASSET_MISSING',subject:p,detail:'Asset file missing'});qa.errors++;}
}
if(qa.errors)qa.status='fail';
await writeFile('out/stage-preflight.json',JSON.stringify(qa,null,2));
await writeFile('out/stage-credits.json',JSON.stringify(qa.credits,null,2));
if(qa.errors)throw Error('Stage preflight failed: '+qa.issues.filter(i=>i.severity==='error').map(i=>i.code+':'+i.subject).join(', '));
await mkdir('public/generated',{recursive:true});
const audio=await prepareAudio(stage),media=await prepareMedia(stage);
await writeFile('out/preparation-cache-metrics.json',JSON.stringify({audio,media},null,2));
await writeFile('out/stage-timeline.json',JSON.stringify(stage,null,2));
console.log('Stage compiled:',stage.durationInFrames,'frames;',stage.layers.length,'layers;',stage.speech.length,'speech clips');
