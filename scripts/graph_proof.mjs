import {mkdir,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {compileStage} from '../src/stage.mjs';
await mkdir('public/generated',{recursive:true});await mkdir('out',{recursive:true});
execFileSync('ffmpeg',['-y','-v','error','-f','lavfi','-i','sine=frequency=220:sample_rate=24000:duration=6','-af','volume=.08','public/generated/graph-tone.wav']);
const rect=(id,x,y,width,height,fill,extra={})=>({id,type:'shape',x,y,width,height,z:3,shape:{kind:'rect',fill,radius:.08},...extra});
const text=(id,text,x,y,width,height,extra={})=>({id,type:'text',text,x,y,width,height,color:'#f1f5f9',fontSize:42,z:5,...extra});
const point=(target,x,y)=>({target,x,y});
const legacy={scenes:[{speaker:'a',text:'Graph proof',audio:'generated/graph-tone.wav',audioFrames:180,mouth:Array(180).fill(0)}]};
const plan={version:1,speech:[{line:0}],layers:[
 {id:'bg',type:'solid',color:'#14253c',z:0},
 text('title','ORPHEUS / GRAPH & PATH',40,20,1840,110,{fontSize:65,screenSpace:true}),
 {id:'client',type:'group',x:100,y:360,width:360,height:260},
 rect('monitor',0,0,360,200,'#4b799d',{parentId:'client'}),
 {id:'screen',type:'group',parentId:'client',x:20,y:20,width:320,height:160},
 rect('display',0,0,320,160,'#0d1828',{parentId:'screen',z:4}),
 text('pc-label','PC',0,10,320,140,{parentId:'screen',fontSize:52}),
 rect('stand',130,200,100,60,'#8da3b6',{parentId:'client'}),
 rect('fw',800,350,320,320,'#355b79'),
 text('fw-label','FIREWALL',800,450,320,100,{fontSize:34}),
 rect('server',1460,390,320,220,'#466f8d'),
 text('srv-label','SERVER',1460,450,320,100),
 {id:'route',type:'path',z:1,path:{kind:'polyline',points:[point('monitor',1,.5),point('fw',0,.5),point('fw',1,.5),point('server',0,.5)],stroke:'#69e4ba',strokeWidth:9,arrow:true,draw:{from:0,to:30}}},
 {id:'blocked',type:'path',z:1,path:{kind:'cubic',points:[point('monitor',1,.8),{x:580,y:810},{x:690,y:830},point('fw',.5,1)],stroke:'#f58b90',strokeWidth:7,arrow:true}},
 {id:'packet',type:'shape',x:0,y:0,width:54,height:54,z:8,shape:{kind:'ellipse',fill:'#8ef9c7',stroke:'#ffffff',strokeWidth:4},pathFollow:{path:'route',from:30,to:165}},
 {id:'reject',type:'shape',x:0,y:0,width:60,height:40,z:8,shape:{kind:'polygon',fill:'#ff888c',points:[{x:0,y:0},{x:1,y:.5},{x:0,y:1}]},pathFollow:{path:'blocked',from:10,to:150,rotate:true}},
 text('foot','Moving PC • nested screen • live connectors • curved packet path',40,910,1840,110,{screenSpace:true})
 ],motionTracks:[{target:'client',repeat:2,direction:'pingpong',keyframes:[{at:0,y:-80,rotation:-5},{at:1,y:80,rotation:5}]}]};
const t=compileStage(plan,legacy);
await writeFile('out/graph-timeline.json',JSON.stringify(t,null,2));
