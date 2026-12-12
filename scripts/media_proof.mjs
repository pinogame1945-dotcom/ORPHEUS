import {mkdir,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {compileStage} from '../src/stage.mjs';
import {prepareMedia} from './prepare_media.mjs';
await mkdir('public/generated',{recursive:true});await mkdir('out',{recursive:true});
const run=args=>execFileSync('ffmpeg',['-v','error','-y','-filter_threads','1',...args],{stdio:'inherit'});
run(['-f','lavfi','-i','testsrc2=size=320x180:rate=30:duration=2','-f','lavfi','-i','sine=frequency=440:duration=2','-c:v','libx264','-pix_fmt','yuv420p','-c:a','aac','-shortest','public/generated/media-fixture.mp4']);
run(['-f','lavfi','-i','testsrc2=size=160x90:rate=10:duration=1','-threads','1','public/generated/media-fixture.gif']);
run(['-f','lavfi','-i','color=c=0x00ff00:s=160x90:r=30:d=1','-vf','drawbox=x=50:y=20:w=60:h=50:color=red:t=fill','-c:v','libx264','-pix_fmt','yuv420p','public/generated/media-key.mp4']);
run(['-f','lavfi','-i','sine=frequency=220:sample_rate=24000:duration=4','-af','volume=.15','public/generated/media-tone.wav']);
const asset=(id,kind,path,duration,hasAudio=false)=>({id,kind,path:'generated/'+path,duration,hasAudio,source:'synthetic fixture',license:'original',credit:'ORPHEUS'});
const manifest={version:1,actors:[],assets:[asset('clip','video','media-fixture.mp4',2,true),asset('gif','gif','media-fixture.gif',1),asset('key','video','media-key.mp4',1)]};
const layer=(id,asset,x,y,width,height,media)=>({id,type:'media',asset,x,y,width,height,z:2,media});
const plan={version:1,speech:[{line:0}],layers:[{id:'bg',type:'solid',color:'#162947'},
 layer('normal','clip',60,160,800,450,{start:.25,end:1.75,speed:1.5,loop:true,volume:.15}),
 layer('reverse','clip',1000,160,800,450,{reverse:true,speed:2,loop:true,mask:{left:15}}),
 layer('animated','gif',150,650,480,270,{loop:true}),
 layer('chroma','key',1180,650,480,270,{loop:true,key:{color:'#00ff00',similarity:.2}}),
 {id:'title',type:'text',text:'ORPHEUS / MEDIA — video · GIF · trim · loop · reverse · key',x:60,y:20,width:1800,height:100,fontSize:48,color:'#ffffff',z:5}],
 motionTracks:[{target:'chroma',keyframes:[{at:0,rotation:-12},{at:.5,rotation:12},{at:1,rotation:-12}]}]};
const legacy={scenes:[{speaker:'a',text:'Media demo',audio:'generated/media-tone.wav',audioFrames:120,mouth:Array(120).fill(0)}]};
const stage=compileStage(plan,legacy,manifest);const cold=await prepareMedia(stage),warm=await prepareMedia(stage);
if(warm.hits!==4||warm.generated!==0)throw Error('Media preparation cache failed');
await writeFile('out/media-prep-proof.json',JSON.stringify({cold,warm},null,2));
await writeFile('out/media-timeline.json',JSON.stringify(stage,null,2));
