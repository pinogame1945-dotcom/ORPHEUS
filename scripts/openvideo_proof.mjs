import {mkdir,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {compileStage} from '../src/stage.mjs';
import {prepareMedia} from './prepare_media.mjs';
const dir='public/openvideo-proof';
await mkdir(dir,{recursive:true});await mkdir('out/openvideo-proof',{recursive:true});
const clip='openvideo-proof/watercolor.mp4';
const meta=JSON.parse(execFileSync('ffprobe',['-v','error','-count_frames','-show_streams','-of','json','public/'+clip],{encoding:'utf8'}));
const v=meta.streams.find(x=>x.codec_type==='video');
if(!v||Number(v.nb_read_frames)!==150||v.avg_frame_rate!=='30/1')throw Error('Invalid OpenVideo source');
execFileSync('ffmpeg',['-v','error','-y','-f','lavfi','-i','anullsrc=r=48000:cl=mono','-t','0.034',dir+'/silence.wav']);
const manifest={version:1,actors:[],assets:[{id:'watercolor',kind:'video',path:clip,duration:5,hasAudio:false,source:'OpenVideoHarness pinned source 2f27ff28897ed1be7f2c7578f64f20c2599082ce',license:'MIT (source); original scene credit retained',credit:'ZLHad and OpenVideoHarness contributors'}]};
const plan={version:1,speech:[{line:0,gain:0,gapAfterFrames:149}],layers:[
{id:'painting',type:'media',asset:'watercolor',from:0,to:150,x:0,y:0,width:1920,height:1080,fit:'fill',media:{start:0,end:5}},
{id:'label-bg',type:'shape',x:40,y:40,width:750,height:105,from:30,to:120,z:2,shape:{kind:'rect',fill:'#25383d',radius:.06}},
{id:'label',type:'text',text:'ORPHEUS / 内部統合試験',fontSize:45,color:'#ffffff',x:60,y:40,width:710,height:105,from:30,to:120,z:3}
]};
const legacy={scenes:[{speaker:'a',text:'silent proof',audioFrames:1,mouth:[0],audio:'openvideo-proof/silence.wav'}]};
const stage=compileStage(plan,legacy,manifest);
const metrics=await prepareMedia(stage);
await writeFile('out/openvideo-proof/stage.json',JSON.stringify(stage,null,2));
await writeFile('out/openvideo-proof/manifest.json',JSON.stringify(manifest,null,2));
console.log(JSON.stringify({frames:stage.durationInFrames,metrics,media:stage.layers.find(x=>x.type==='media').renderSrc}));
