import {execFileSync} from 'node:child_process';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
const args=process.argv.slice(2),config={scale:.5,concurrency:2};
for(const a of args){
 const m=a.match(/^--(scale|concurrency|frames)=(.+)$/);if(!m)throw Error('Use --scale=0.5 --concurrency=2 --frames=0-299');
 config[m[1]]=m[1]==='frames'?m[2]:Number(m[2]);
}
if(![.25,.5,.75,1].includes(config.scale)||!Number.isInteger(config.concurrency)||config.concurrency<1||config.concurrency>8)throw Error('Invalid preview options');
const t=JSON.parse(await readFile('out/stage-timeline.json','utf8'));
if(config.frames){const m=config.frames.match(/^(\d+)-(\d+)$/);if(!m||Number(m[1])>Number(m[2])||Number(m[2])>=t.durationInFrames)throw Error('Invalid preview range');}
await mkdir('out',{recursive:true});
const begin=Date.now();
execFileSync(process.platform==='win32'?'npx.cmd':'npx',['--no-install','remotion','render','src/stage.jsx','ORPHEUSStage','out/stage-preview.mp4','--props=out/stage-timeline.json','--scale='+config.scale,'--concurrency='+config.concurrency,'--crf=28',...(config.frames?['--frames='+config.frames]:[])],{stdio:'inherit'});
await writeFile('out/preview-metrics.json',JSON.stringify({...config,renderSeconds:(Date.now()-begin)/1000},null,2));
