import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {exportSubtitles} from '../src/subtitles.mjs';
const t=JSON.parse(await readFile(process.argv[2]??'out/stage-timeline.json','utf8'));
await mkdir('out',{recursive:true});
for(const format of ['srt','vtt'])await writeFile('out/stage.'+format,exportSubtitles(t,format));
console.log('Exported speech-timed SRT and WebVTT');
