import {execFileSync} from 'node:child_process';
import {mkdir,readdir,rm,rename} from 'node:fs/promises';
import {preparationKey,materializePrepared} from './prepared_cache.mjs';
import {join} from 'node:path';
const run=args=>execFileSync('ffmpeg',['-nostdin','-v','error','-xerror','-y','-filter_threads','1',...args],{stdio:'inherit',timeout:180000});
const probe=p=>JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',p],{encoding:'utf8',timeout:30000}));
const count=p=>Number(probe(p).streams.find(s=>s.codec_type==='video')?.nb_frames);
const sec=n=>(n/30).toFixed(9);
export async function prepareMedia(stage){
 const root='public/generated';await mkdir(root,{recursive:true});
 const metrics={hits:0,generated:0};
 for(const [i,l] of stage.layers.entries()){
  if(l.type!=='media')continue;
  const m=l.media,input='public/'+l.src,meta=probe(input),v=meta.streams.find(s=>s.codec_type==='video');
  const d=Number(v?.duration??meta.format.duration);
  if(!v||!Number.isFinite(d)||d+.05<m.end||v.width>8192||v.height>8192||v.width*v.height>32000000)throw Error('Invalid media source '+l.id);
  if(m.volume&&!meta.streams.some(s=>s.codec_type==='audio'))throw Error('No media audio '+l.id);
  const len=m.loop?m.cycleFrames:l.to-l.from;
  const key=await preparationKey(input,{media:{...m,mask:undefined,volume:Boolean(m.volume)},frames:len},new URL(import.meta.url));
  const names=m.alpha?Array.from({length:m.cycleFrames},(_,i)=>'frame-'+String(i).padStart(4,'0')+'.png'):['clip.mp4'];
  if(m.volume)names.push('audio.wav');
  const max=m.reverse||m.alpha?960:1920,high=m.reverse||m.alpha?540:1080;
  const filters=['trim=start='+m.start+':end='+m.end,'setpts=PTS-STARTPTS','scale=w=min('+max+'\\,iw):h=min('+high+'\\,ih):force_original_aspect_ratio=decrease:force_divisible_by=2','setsar=1'];
  // Normalize frame rate before reverse to bound buffered frame count.
  if(m.reverse)filters.push('fps=30','reverse','setpts=PTS-STARTPTS');
  filters.push('setpts=PTS/'+m.speed,'fps=30','tpad=stop_mode=clone:stop_duration='+sec(m.cycleFrames));
  if(m.alpha){filters.push('format=rgba');if(m.key)filters.push('colorkey=0x'+m.key.color.slice(1)+':'+(m.key.similarity??.12)+':'+(m.key.blend??.08));}
  const decoder=v.codec_name==='vp9'&&m.alpha?['-c:v','libvpx-vp9']:v.codec_name==='vp8'&&m.alpha?['-c:v','libvpx']:[];
  const inputArgs=[...(v.codec_name==='gif'?['-ignore_loop','1']:[]),...decoder,'-i',input];
  const cached=await materializePrepared(root,key,names,async tmp=>{
   if(m.alpha){
    run([...inputArgs,'-map','0:v:0','-an','-vf',filters.join(','),'-frames:v',String(m.cycleFrames),'-threads','1','-start_number','0',join(tmp,'frame-%04d.png')]);
    const frames=(await readdir(tmp)).filter(p=>/^frame-\d{4}\.png$/.test(p)).sort();
    if(frames.length!==m.cycleFrames)throw Error('Incorrect alpha frame count '+l.id);

   }else{
    const cycle=join(tmp,'cycle.mp4'),out=join(tmp,'clip.mp4');
    run([...inputArgs,'-map','0:v:0','-an','-vf',filters.join(','),'-frames:v',String(m.cycleFrames),'-c:v','libx264','-pix_fmt','yuv420p','-threads','2',cycle]);
    if(count(cycle)!==m.cycleFrames)throw Error('Incorrect media cycle '+l.id);
    if(m.loop)await rename(cycle,out);
    else{
     run(['-i',cycle,'-an','-vf','tpad=stop_mode=clone:stop_duration='+sec(len),'-frames:v',String(len),'-c:v','libx264','-pix_fmt','yuv420p','-threads','2',out]);
     if(count(out)!==len)throw Error('Incorrect media output length '+l.id);await rm(cycle);
    }
   }
   if(m.volume){
    const cycle=join(tmp,'cycle.wav'),out=join(tmp,'audio.wav');
    const af=['atrim=start='+m.start+':end='+m.end,'asetpts=PTS-STARTPTS',...(m.reverse?['areverse']:[]),'atempo='+m.speed,'apad'];
    run(['-i',input,'-map','0:a:0','-vn','-af',af.join(','),'-t',sec(m.cycleFrames),'-ar','48000','-ac','2','-c:a','pcm_s16le',cycle]);
    if(m.loop)await rename(cycle,out);
    else{run(['-i',cycle,'-af','apad','-t',sec(len),'-c:a','pcm_s16le',out]);await rm(cycle);}
   }
  });
  const prefix='generated/'+cached.name+'/';
  if(m.alpha)l.frameSources=names.filter(n=>n.endsWith('.png')).map(n=>prefix+n);
  else l.renderSrc=prefix+'clip.mp4';
  if(m.volume)l.mediaAudio=prefix+'audio.wav';
  metrics[cached.hit?'hits':'generated']++;
 }
 return metrics;
}
