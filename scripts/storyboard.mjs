// Still render through the production composition; no video encoding or TTS.
import {readFile,writeFile,mkdir,rm} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {openBrowser,selectComposition,renderStill} from '@remotion/renderer';
import {storyboardFrames} from '../src/storyboard.mjs';
const cfg={mode:'draft',sampling:'speech',scale:.5};
for(const a of process.argv.slice(2)){const m=a.match(/^--(mode|sampling|scale)=(.+)$/);if(!m)throw Error('Invalid storyboard option');cfg[m[1]]=m[1]==='scale'?Number(m[2]):m[2];}
if(!['draft','exact'].includes(cfg.mode)||!['scene','speech'].includes(cfg.sampling)||![.25,.5,2/3,1].includes(cfg.scale))throw Error('Invalid storyboard options');
const file=cfg.mode==='draft'?'out/storyboard-stage.json':'out/stage-timeline.json';
const stage=JSON.parse(await readFile(file,'utf8')),rows=storyboardFrames(stage,cfg.sampling);
const props={...stage,visualOnly:true};
const root='out/storyboard';
await rm(root,{recursive:true,force:true});await mkdir(root,{recursive:true});
const start=Date.now(),serveUrl=await bundle({entryPoint:resolve('src/stage.jsx')});
const browser=await openBrowser('chrome');
try{
 const composition=await selectComposition({serveUrl,id:'ORPHEUSStage',inputProps:props,puppeteerInstance:browser});
 for(const [i,row] of rows.entries()){
  row.file='frame-'+String(i).padStart(3,'0')+'.png';
  await renderStill({serveUrl,composition,inputProps:props,frame:row.frame,output:join(root,row.file),imageFormat:'png',scale:cfg.scale,puppeteerInstance:browser});
  console.log('Still',i+1,'/',rows.length,row.scene,row.frame);
 }
}finally{await browser.close({silent:true});}
await writeFile(join(root,'index.json'),JSON.stringify({...cfg,timing:cfg.mode==='exact'?'actual':stage.storyboardTiming,frames:rows,seconds:(Date.now()-start)/1000},null,2));
execFileSync(process.env.ORPHEUS_CAPTION_PYTHON??'python3',['scripts/storyboard_sheet.py',root],{stdio:'inherit'});
