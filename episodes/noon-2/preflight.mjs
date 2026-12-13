// NOON-2 early typography/structural preflight; no speech synthesis or final render.
// Durations measured in the prior failed run (49110944214); synthetic mouth data.
// The ordinary prepare_stage and output verification still run after actual synthesis.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {buildTimeline} from '../../src/model.mjs';
import {compileStage} from '../../src/stage.mjs';
import {inspectStage} from '../../src/quality.mjs';
const read=async p=>JSON.parse(await readFile(p,'utf8'));
const episode=await read('out/script-dialogue.json');
const plan=await read('out/script-stage.json');
const manifest=await read('assets-local/library-manifest.json');
const measured=[3.808,2.922667,4.490667,2.144,4.202667,2.762667,3.957333,3.808,2.645333,3.274667,2.741333,2.229333,4.010667,3.210667,2.144,3.018667,3.253333,3.061333,2.645333,0.586667,3.445333,1.152,2.730667,3.605333,3.722667,2.026667,4.352,2.869333,3.008,2.581333,3.936,2.058667,3.146667,2.154667,3.2,4.704,2.090667,3.264,3.36,2.890667,3.605333,3.552,4.917333,2.784,3.274667,3.509333,1.194667,4.138667,4.416,3.68,3.797333,3.797333,2.890667,3.178667,3.402667,3.669333,4.490667,1.728,3.317333,3.189333,3.2,3.808,3.445333,2.741333,0.490667,3.904,3.968,2.933333,2.485333,1.632,4.021333,2.698667,5.013333,4.213333,4.106667,3.082667,1.290667,3.904,3.2,5.045333,0.896,1.386667,0.885333,0.906667,0.821333,1.312,2.421333,3.893333,2.314667,3.829333,2.4,3.776,4.554667,3.573333,2.677333,2.4,3.669333,3.306667,4.138667,4.330667,4.266667,4.576,3.306667,3.541333,2.976,3.690667,4.245333,3.744,4.618667,2.901333,1.333333,3.765333,3.989333,3.285333,3.957333,4.501333,4.64,3.541333,4.352,4.64,3.861333,1.717333,4.736,1.354667,3.914667,3.882667,2.410667,3.605333,1.824,4.789333,3.84,4.128,3.722667,3.818667,3.829333,3.648,4.992,3.733333,3.872,3.552,3.424,3.786667,3.637333,4.288,3.594667,5.013333,3.850667,2.144,1.237333,3.466667,4.501333,4.298667,4.085333,3.061333,3.786667,4.021333,4.032,3.029333,4.458667,1.728,3.434667,1.354667,4.576,2.570667,2.122667,2.602667,3.52,3.893333,4.341333,4.8,2.72,3.722667,3.317333,3.797333,3.168,3.488,3.498667,5.696,3.52,4.085333,1.141333,5.952,3.829333,4.288,0.8,3.370667,3.328,5.056,2.954667,3.328,2.293333,1.12,1.397333,1.034667,1.077333,2.304];
if(episode.scenes.length!==measured.length)throw Error('Update NOON-2 preflight durations after dialogue changes');
const timeline=buildTimeline(episode,measured);
for(const s of timeline.scenes)s.mouth=Array(s.audioFrames).fill(0);
const castSizes={};
const report=await read('out/cast-report.json');
for(const [speaker,r] of Object.entries(report)){const size=Object.values(r.variants??{})[0]?.size;if(size?.length===2&&size.every(n=>Number.isFinite(n)&&n>0))castSizes[speaker]=size;}
const stage=compileStage(plan,timeline,manifest,castSizes,{deferTypography:true});
await mkdir('out/early-preflight',{recursive:true});
const path='out/early-preflight/stage.json';
await writeFile(path,JSON.stringify(stage));
execFileSync(process.env.ORPHEUS_CAPTION_PYTHON??'python3',['scripts/raster_caption_fonts.py',path],{stdio:'inherit'});
const qa=inspectStage(await read(path));
await writeFile('out/early-preflight/quality.json',JSON.stringify({status:qa.status,errors:qa.errors,warnings:qa.warnings,issues:qa.issues},null,2));
if(qa.errors)throw Error('Early stage preflight failed: '+qa.issues.filter(i=>i.severity==='error').map(i=>i.code+':'+i.subject).join(', '));
console.log('NOON-2 early typography + geometry PASS:',episode.scenes.length,'utterances;',qa.warnings,'warnings (estimated timeline with measured previous durations)');
