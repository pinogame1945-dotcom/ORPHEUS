// Public self-contained proof, with a quiet synthetic test tone (no external assets).
import {mkdir,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {compileStage} from '../src/stage.mjs';
await mkdir('public/generated',{recursive:true});await mkdir('out',{recursive:true});
execFileSync('ffmpeg',['-y','-v','error','-f','lavfi','-i','sine=frequency=220:sample_rate=24000:duration=6','-af','volume=0.12','public/generated/motion-tone.wav']);
const legacy={scenes:[{speaker:'a',text:'Motion proof',audio:'generated/motion-tone.wav',audioFrames:180,mouth:Array(180).fill(0)}]};
const box=(id,x,y,width,height,color,z=2)=>({id,type:'solid',x,y,width,height,color,z});
const text=(id,text,x,y,width,height,fontSize=42,z=4)=>({id,type:'text',text,x,y,width,height,fontSize,color:'#f1f5f9',z,screenSpace:true});
const plan={version:1,speech:[{line:0}],layers:[
 {id:'bg',type:'solid',color:'#101c33',z:0},
 box('rail',260,510,1400,8,'#45709c',1),box('gate',890,330,140,370,'#6b8cae',1),
 box('packet',300,400,140,140,'#58e0b5'),box('alert',1260,340,180,180,'#f5917b'),
 text('title','ORPHEUS / MOTION',60,35,1800,100,68),
 text('desc','Position · rotation · scale · opacity · ping-pong · camera',60,880,1800,120,44)
 ],motionTracks:[
 {target:'packet',from:0,to:120,pivot:{x:.5,y:.5},keyframes:[{at:0,x:0,y:0,rotation:0,scale:1,ease:'smooth'},{at:.45,x:490,y:-140,rotation:90,scale:.8,ease:'smooth'},{at:1,x:1120,y:0,rotation:360,scale:1.2}]},
 {target:'alert',from:0,to:180,repeat:3,direction:'pingpong',pivot:{x:.5,y:1},keyframes:[{at:0,opacity:.15,scale:.6,rotation:-20,ease:'easeOut'},{at:1,opacity:1,scale:1.1,rotation:20}]},
 {target:'@camera',from:0,to:180,keyframes:[{at:0,x:0,y:0,scale:1},{at:.5,x:-220,y:-90,scale:1.22},{at:1,x:0,y:0,scale:1}]}
 ]};
 // Keep packet at the final position rather than jumping back after the track.
 plan.motionTracks.push({target:'packet',from:120,to:180,keyframes:[{at:0,x:1120,rotation:360,scale:1.2},{at:1}]});
 const timeline=compileStage(plan,legacy);
 await writeFile('out/motion-timeline.json',JSON.stringify(timeline,null,2));
