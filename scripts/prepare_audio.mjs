import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {FPS} from '../src/model.mjs';
import {preparationKey,materializePrepared} from './prepared_cache.mjs';
export async function prepareAudio(stage){
 const metrics={hits:0,generated:0};
 for(const t of stage.audioTracks??[]){
  const input='public/'+t.src,frames=t.to-t.from,seconds=frames/FPS;
  const meta=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',input],{encoding:'utf8',timeout:30000}));
  const stream=meta.streams.find(s=>s.codec_type==='audio'),duration=Number(stream?.duration??meta.format.duration);
  if(!stream||!Number.isFinite(duration)||duration<=0||(!t.loop&&duration+1/FPS<seconds))throw Error('Invalid or short audio source '+t.id);
  const key=await preparationKey(input,{frames,loop:t.loop,rate:48000,channels:2},new URL(import.meta.url));
  const cached=await materializePrepared('public/generated',key,['audio.wav'],async dir=>{
   execFileSync('ffmpeg',['-nostdin','-v','error','-y',...(t.loop?['-stream_loop','-1']:[]),'-i',input,'-map','0:a:0','-vn','-af','apad','-t',seconds.toFixed(9),'-ar','48000','-ac','2','-c:a','pcm_s16le',join(dir,'audio.wav')],{stdio:'inherit',timeout:Math.max(120000,Math.ceil(seconds*2+60)*1000)});
  });
  t.renderSrc='generated/'+cached.name+'/audio.wav';metrics[cached.hit?'hits':'generated']++;
 }
 return metrics;
}
