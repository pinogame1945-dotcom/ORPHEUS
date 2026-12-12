import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {compileStage} from '../src/stage.mjs';
await mkdir('public/generated',{recursive:true});await mkdir('out',{recursive:true});
execFileSync('ffmpeg',['-y','-v','error','-f','lavfi','-i','sine=frequency=220:sample_rate=24000:duration=6','-af','volume=.08','public/generated/effects-flow-tone.wav']);
const text=(id,text,x,y,width,height,extra={})=>({id,type:'text',text,x,y,width,height,color:'#f1f5f9',fontSize:42,z:5,...extra});
const shape=(id,x,y,width,height,fill,extra={})=>({id,type:'shape',x,y,width,height,z:3,shape:{kind:'rect',fill,radius:.12},...extra});
const action=(type,frames,data)=>({op:type,frames,data});
const call=(name,args)=>({op:'call',name,args});
const legacy={scenes:[{speaker:'a',text:'Effects and flow',audio:'generated/effects-flow-tone.wav',audioFrames:180,mouth:Array.from({length:180},(_,i)=>Math.abs(Math.sin(i/5)))}]};
const library=JSON.parse(await readFile('assets/flow-templates.example.json','utf8'));
const plan={version:1,speech:[{line:0}],layers:[
 {id:'bg',type:'solid',color:'#14253c',z:0,to:90},
 {id:'bg2',type:'solid',color:'#291b3e',z:0,from:90},
 shape('far',150,250,260,300,'#334e6e',{z:1}),
 shape('core',750,300,420,420,'#35769e'),
 text('label','FLOW',750,420,420,160,{fontSize:72}),
 text('title','ORPHEUS / EFFECTS & FLOW',40,20,1840,100,{fontSize:64,screenSpace:true}),
 text('foot','Reusable templates • impact • particles • transition • audio pulse',40,910,1840,100,{screenSpace:true})
 ],flowTemplates:library,flows:[
 {from:0,body:{op:'sequence',steps:[
  call('highlight',{target:'core',frames:35,color:'#8cfcff'}),
  {op:'wait',frames:5},
  call('impact',{x:960,y:510}),
  {op:'cue',at:80,body:action('visual',21,{type:'fadeColor',color:'#000000',mode:'through'})},
  {op:'stagger',stepFrames:6,steps:[action('visual',45,{type:'flame',x:560,y:760,color:'#ff9d38',radius:200}),action('visual',45,{type:'smoke',x:1360,y:760,color:'#c3cad8',radius:220,opacity:.4})]},
  {op:'repeat',count:2,body:action('visual',10,{type:'flash',color:'#ffffff',opacity:.25})}
 ]}},
 {from:0,body:{op:'parallel',steps:[
  action('visual',180,{type:'parallax',target:'far',factor:.35}),
  action('visual',180,{type:'audioPulse',target:'label',strength:1.5}),
  action('motion',180,{target:'@camera',keyframes:[{at:0},{at:.4,x:-140,y:-80,scale:1.15},{at:1,x:0,y:0,scale:1}]})
 ]}}
 ]};
const t=compileStage(plan,legacy);await writeFile('out/effects-flow-timeline.json',JSON.stringify(t,null,2));
