import {execFileSync} from 'node:child_process';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {RENDER_PROFILES,validRenderScale} from '../src/render_profiles.mjs';
const args=process.argv.slice(2),config={profile:'preview',scale:undefined,concurrency:2};
for(const a of args){
 const m=a.match(/^--(profile|scale|concurrency|frames)=(.+)$/);if(!m)throw Error('Use --profile=preview|review|final|draft --scale=0.5 --concurrency=2 --frames=0-299');
 config[m[1]]=['frames','profile'].includes(m[1])?m[2]:Number(m[2]);
}
if(!Object.hasOwn(RENDER_PROFILES,config.profile))throw Error('Invalid render profile');
config.scale??=RENDER_PROFILES[config.profile];
if(!validRenderScale(config.scale)||!Number.isInteger(config.concurrency)||config.concurrency<1||config.concurrency>8)throw Error('Invalid preview options');
const t=JSON.parse(await readFile('out/stage-timeline.json','utf8'));
if(config.frames){const m=config.frames.match(/^(\d+)-(\d+)$/);if(!m||Number(m[1])>Number(m[2])||Number(m[2])>=t.durationInFrames)throw Error('Invalid preview range');}
await mkdir('out',{recursive:true});
const begin=Date.now();
execFileSync(process.platform==='win32'?'npx.cmd':'npx',['--no-install','remotion','render','src/stage.jsx','ORPHEUSStage','out/stage-preview.mp4','--props=out/stage-timeline.json','--scale='+config.scale,'--concurrency='+config.concurrency,'--crf=28',...(config.frames?['--frames='+config.frames]:[])],{stdio:'inherit'});
await writeFile('out/preview-metrics.json',JSON.stringify({...config,renderSeconds:(Date.now()-begin)/1000},null,2));
