// Editorial A/B study: identical composition and timing, upgraded motion only.
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const end=600;
await mkdir('out',{recursive:true});
await mkdir('public/generated',{recursive:true});
const manifest=JSON.parse(await readFile('assets-local/library-manifest.json','utf8'));
for(const [id,name] of [['motion-company-v1','company'],['motion-intruder-v1','intruder'],['motion-backdrop-v1','backdrop']]) manifest.assets.push({id,kind:'image',path:'motion-study/'+name+'.svg',source:'ORPHEUS original vector illustration',license:'Original ORPHEUS demonstration illustration',credit:'ORPHEUS'});
await writeFile('out/motion-manifest.json',JSON.stringify(manifest,null,2));
execFileSync('ffmpeg',['-nostdin','-y','-v','error','-f','lavfi','-i','anullsrc=r=24000:cl=mono','-t','20','-c:a','pcm_s16le','public/generated/motion-silence.wav']);
await writeFile('out/timeline.json',JSON.stringify({scenes:[{speaker:'a',text:'Motion study (silent clock)',audio:'generated/motion-silence.wav',audioFrames:end,mouth:Array(end).fill(0)}]}));
const layers=[],motionTracks=[],audio=[],flows=[];
const flowTemplates=JSON.parse(await readFile('assets/motion-presets.json','utf8'));
const preset=(name,target,from,frames)=>flows.push({from,body:{op:'call',name,args:{target,frames}}});
const image=(id,asset,x,y,width,height,from=0,to=end,z=3)=>layers.push({id,type:'image',asset,x,y,width,height,from,to,z,fit:'contain'});
const shape=(id,x,y,width,height,fill,from=0,to=end,z=2,kind='ellipse')=>layers.push({id,type:'shape',x,y,width,height,from,to,z,shape:{kind,fill,...(kind==='rect'?{radius:.15}:{})}});
const track=(target,from,to,keys,pivot={x:.5,y:.5})=>motionTracks.push({target,from,to,pivot,keyframes:keys});
const pop=(id,f,{frames=16,dy=40,tilt=0,scale=.12,pivot={x:.5,y:.8}}={})=>track(id,f,f+frames,[{at:0,scale,scaleX:.8,scaleY:1.2,opacity:0,y:dy,rotation:tilt,ease:'spring',spring:{mass:1,stiffness:180,damping:11,seconds:.65}},{at:1,scale:1,scaleX:1,scaleY:1,opacity:1,y:0,rotation:0}],pivot);
const sound=(id,asset,from,len,gain=.25)=>audio.push({id,asset,from,to:from+len,gain,fadeOut:Math.min(4,len)});
const hold=(id,from,to,values)=>track(id,from,to,[{at:0,...values},{at:1}]);
image('backdrop','motion-backdrop-v1',0,0,1920,1080,0,end,0);
// 0–4 s: a single office springs into view, then slides left to make room.
shape('company-floor',148,816,486,48,'#b9d9d5',0,end,1);
track('company-floor',0,116,[{at:0,x:535,scale:.1,opacity:0,ease:'easeOut'},{at:.20,x:535,scale:1,opacity:1,ease:'hold'},{at:.73,x:535,scale:1,opacity:1,ease:'smooth'},{at:1,x:0,scale:1,opacity:1}]);
image('company','motion-company-v1',115,240,550,600,0,end,3);
track('company',0,116,[{at:0,x:535,y:135,scale:.08,opacity:0,rotation:-9,ease:'easeOut'},{at:.13,x:535,y:-18,scale:1.13,opacity:1,rotation:3,ease:'smooth'},{at:.21,x:535,y:7,scale:.94,rotation:-2,ease:'smooth'},{at:.30,x:535,y:0,scale:1,rotation:0,ease:'hold'},{at:.67,x:535,y:0,scale:1,rotation:0,ease:'smooth'},{at:.94,x:-18,y:0,scale:.98,rotation:-2,ease:'smooth'},{at:1,x:0,y:0,scale:1,rotation:0}],{x:.5,y:.85});
sound('office-pop','se-pa',4,20);
// 4–7s: three workstations stagger in. No simultaneous mechanical entrance.
const pcs=[{x:650,y:330},{x:860,y:470},{x:650,y:610}];
pcs.forEach((p,i)=>{const f=120+i*17;const id='pc-'+i;image(id,'prop-pc-01',p.x,p.y,235,190,f,end,4);preset('DROP',id,f,20);sound('pc-pop-'+i,'se-piko',f,15,.18);});
// 7–10s: symbolic attacker glides in, slows, and settles with a tiny recoil.
image('intruder','motion-intruder-v1',1335,245,490,500,205,end,4);
track('intruder',205,241,[{at:0,x:620,opacity:0,rotation:10,scale:.84,ease:'easeOut'},{at:.62,x:-28,opacity:1,rotation:-5,scale:1.06,ease:'smooth'},{at:.83,x:12,rotation:2,scale:.98,ease:'smooth'},{at:1,x:0,rotation:0,scale:1}]);
sound('intruder-arrive','se-cut',205,22,.2);
pcs.forEach((p,i)=>{const f=269+i*10;const id='warning-'+i;image(id,'fx-warning-01',p.x+145,p.y-48,116,116,f,380,7);pop(id,f,{frames:15,dy:-25,tilt:12,pivot:{x:.5,y:.5}});track('pc-'+i,f,f+15,[{at:0,x:0,rotation:0},{at:.2,x:-8,rotation:-5},{at:.45,x:9,rotation:5},{at:.7,x:-5,rotation:-2},{at:1,x:0,rotation:0}]);sound('warn-'+i,'se-pa',f,12,.17);});
// 11–17s: illustrative personal data copies arc into a pile.
// Each uses separately timed position, rotation and scale; no attack procedure is depicted.
const n=12;
for(let i=0;i<n;i++){
 const f=320+i*13,land=f+35,id='data-'+i;
 const dstX=1422+(i%4)*72,dstY=744+Math.floor(i/4)*39;
 const src=pcs[i%3],dx=src.x+70-dstX,dy=src.y+28-dstY;
 image(id,'prop-personal-info-card-20261213',dstX,dstY,150,100,f,end,9+i);
 track(id,f,land,[{at:0,x:dx,y:dy,scale:.22,rotation:-10,opacity:0,ease:'easeOut'},{at:.18,x:dx+40,y:dy-75,scale:1.15,rotation:-18,opacity:1,ease:'smooth'},{at:.54,x:dx*.5,y:dy*.5-210,scale:1.25,rotation:12,ease:'easeIn'},{at:.88,x:-8,y:-35,scale:1.04,rotation:-5,ease:'easeOut'},{at:1,x:0,y:0,scale:1,rotation:0,opacity:1}]);
 preset('JELLY',id,land,10);
 sound('land-'+i,'se-piko',land,10,.12);
}
// 17–20s: a final accent, then let the result settle rather than cut instantly.
image('final-warning','fx-warning-01',1190,130,170,170,514,end,25);
pop('final-warning',514,{frames:22,dy:-45,tilt:-14});
sound('final-accent','se-dodon',514,38,.19);
audio.push({id:'music',asset:'bgm-kaeru',from:0,to:end,gain:.13,fadeIn:12,fadeOut:28,loop:true});
await writeFile('out/motion-plan.json',JSON.stringify({version:1,speech:[{line:0,gain:0}],layers,motionTracks,audio,flows,flowTemplates},null,2));
console.log('Motion study:',end,'frames;',layers.length,'layers;',motionTracks.length,'tracks;',audio.length,'audio cues');
