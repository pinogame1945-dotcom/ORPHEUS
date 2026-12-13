import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {mouthEnvelope} from '../../src/motion.mjs';
const t=JSON.parse(fs.readFileSync('out/timeline.json'));
for(const k of Object.keys(JSON.parse(fs.readFileSync('productions/noon/retakes.json')))){
 const l=t.scenes[k];
 const pcm=execFileSync('ffmpeg',['-v','error','-i','public/'+l.audio,'-ar','12000','-f','s16le','-']);
 l.mouth=mouthEnvelope(new Int16Array(pcm.buffer,pcm.byteOffset,pcm.length/2));
 if(l.mouth.length!==l.audioFrames)throw Error(k);
}
fs.writeFileSync('out/timeline.json',JSON.stringify(t));
