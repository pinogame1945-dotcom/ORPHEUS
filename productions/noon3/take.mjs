import {mouthEnvelope} from '../../src/motion.mjs'
import {execFileSync} from 'node:child_process'
import fs from 'node:fs';
import {portraitState,characterMotion} from '../../src/acting.mjs'
import {pathGeometry,samplePath} from '../../src/graph.mjs'
import {springProgress} from '../../src/keyframes.mjs'
import {exportSubtitles} from '../../src/subtitles.mjs'
import {trackVolume} from '../../src/audio.mjs'
import {inspectStage} from '../../src/quality.mjs'
import {validateEpisode} from '../../src/model.mjs'
import {preparePictograms} from '../../scripts/ascension_pictograms.mjs'
await preparePictograms()
const save=(name,data)=>fs.writeFileSync('out/'+name+'.json',JSON.stringify(data))
const T=JSON.parse(fs.readFileSync('out/timeline.json'))
validateEpisode(T)
const pcm=execFileSync('ffmpeg',['-v','error','-i','out/voice.wav','-ar','12000','-f','s16le','-'],{maxBuffer:32000000})
const wave=new Int16Array(pcm.buffer,pcm.byteOffset,pcm.length/2)
const arc=pathGeometry([{x:502,y:475},{x:780,y:255},{x:1140,y:255},{x:1418,y:475}],'cubic')
save('anim',{arc:Array.from({length:121},(_,i)=>samplePath(arc,i/120)),spring:Array.from({length:25},(_,i)=>springProgress(i/24,{seconds:.63,damping:14}))})
let f=0;const subtitle=[],poses=[]
for(let [i,s] of T.scenes.entries()){
 s.start=f;s.frames=s.audioFrames+s.gap
 const from=f,to=f+s.audioFrames
 if(s.conformRate)s.mouth=mouthEnvelope(wave.subarray(400*from,400*to))
 subtitle.push({...s,from,to})
 poses.push(Array.from({length:s.frames},(_,j)=>['a','b'].map(w=>{
 let a=portraitState(s,w,j),v=characterMotion(s,w,j);return [a.key,Math.round(v.x),Math.round(v.y)]
 })))
 f+=s.frames
}
let stage={durationInFrames:f,speech:subtitle}
save('timed',stage);save('acting',poses)
for(const fmt of ['srt','vtt'])fs.writeFileSync('out/NOON-3.'+fmt,exportSubtitles(stage,fmt))
const t={from:0,to:f,gain:1,duck:{attack:3,release:7,gain:.58}}
save('duck',Array.from({length:f},(_,n)=>trackVolume(t,n,subtitle)))
if(fs.existsSync('out/boxes.json')){
 stage.layers=JSON.parse(fs.readFileSync('out/boxes.json'))
 const a=inspectStage(stage);save('structure',a);console.log(a.errors,a.warnings,a.issues.slice(0,5))
}
console.log(f,f/30)
