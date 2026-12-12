import {mkdir,mkdtemp,rm,writeFile,rename} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
const [video='out/stage.mp4',...args]=process.argv.slice(2);
const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_streams','-of','json',video],{encoding:'utf8'})).streams[0];
const [n,d]=String(probe.r_frame_rate).split('/').map(Number),fps=n/d,total=Number(probe.nb_frames);
if(!Number.isSafeInteger(total)||total<1||!Number.isFinite(fps)||fps<=0||probe.avg_frame_rate!==probe.r_frame_rate)throw Error('Review requires known CFR frame count');
let frames=args.length?args.map(Number):Array.from({length:Math.min(9,total)},(_,i)=>Math.round(i*(total-1)/Math.max(1,Math.min(9,total)-1)));
if(frames.length>36||frames.some(f=>!Number.isSafeInteger(f)||f<0||f>=total))throw Error('Invalid review frames');
frames=[...new Set(frames)].sort((a,b)=>a-b);
await mkdir('out',{recursive:true});
const tmp=await mkdtemp('out/review-tmp-');
const ff=args=>execFileSync('ffmpeg',['-nostdin','-v','error','-y',...args],{timeout:180000,stdio:'inherit'});
try{
 for(const [i,f] of frames.entries()){
  // Decode from start, select exact presentation frame (CFR); intended for review, not hot preview.
  ff(['-i',video,'-vf','select=eq(n\\,'+f+'),scale=640:360:force_original_aspect_ratio=decrease,pad=640:360:(ow-iw)/2:(oh-ih)/2','-frames:v','1','-threads','1',join(tmp,'frame-'+String(i).padStart(3,'0')+'.png')]);
 }
 const columns=Math.min(3,frames.length),rows=Math.ceil(frames.length/columns);
 ff(['-framerate','1','-i',join(tmp,'frame-%03d.png'),'-vf','tile='+columns+'x'+rows+':nb_frames='+frames.length+':padding=4:margin=4','-frames:v','1','-threads','1',join(tmp,'contact.png')]);
 await writeFile(join(tmp,'frames.json'),JSON.stringify({video,fps,total,frames:frames.map((frame,i)=>({frame,seconds:frame/fps,file:'frame-'+String(i).padStart(3,'0')+'.png'}))},null,2));
 await rm('out/review',{recursive:true,force:true});await rename(tmp,'out/review');
}finally{await rm(tmp,{recursive:true,force:true});}
console.log('Review: out/review/contact.png');
