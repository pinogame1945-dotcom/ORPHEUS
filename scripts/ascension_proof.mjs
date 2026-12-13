// ASCENSION research fixtures. Run from repository root, not production rendering paths.
import {mkdir,writeFile} from 'node:fs/promises';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {springProgress,motionAt} from '../src/keyframes.mjs';
import {pathGeometry,samplePath,graphAt} from '../src/graph.mjs';
import {cameraFor,transitionCoverage} from '../src/visual_effects.mjs';
function build({springProgress,pathGeometry,samplePath}){
 const sat=x=>Math.max(0,Math.min(1,x)),p=(f,a,b)=>sat((f-a)/(b-a)),s=t=>t*t*(3-2*t),o=t=>1-(1-t)**2,m=(a,b,t)=>a+(b-a)*t;
 const sp=(f,a,b,d,k)=>springProgress(p(f,a,b),{damping:d,stiffness:k,seconds:(b-a)/30}),all=[],manifest={version:1,actors:[],assets:[{id:"ascension-click",kind:"sfx",path:"ascension/click.wav",source:"synthetic tone",license:"original research fixture",credit:"ORPHEUS ASCENSION"}]};
 function shot(id,D,fn){
  const layers=[],motionTracks=[],visualEffects=[],audio=[];
  const L=(id,type,x,y,width,height,extra={})=>layers.push({id,type,x,y,width,height,from:0,to:D,...extra});
  const R=(id,x,y,w,h,fill,extra={})=>L(id,"shape",x,y,w,h,{shape:{kind:"rect",fill,radius:.04},...extra});
  const O=(id,x,y,w,fill,extra={})=>L(id,"shape",x,y,w,w,{shape:{kind:"ellipse",fill},...extra});
  const T=(id,x,y,w,h,text,fontSize,color,extra={})=>L(id,"text",x,y,w,h,{text,fontSize,color,...extra});
  const G=(id,x,y,w,h,extra={})=>L(id,"group",x,y,w,h,extra);
  const K=(target,fun,extra=[],pivot)=>{let f=[...new Set([0,D-1,...Array.from({length:Math.ceil(D/2)},(_,i)=>i*2),...extra])].filter(i=>i>=0&&i<D).sort((a,b)=>a-b);motionTracks.push({target,from:0,to:D,...(pivot?{pivot}:{}),keyframes:f.map(i=>({at:i/(D-1),ease:"linear",...fun(i)}))})};
  const V=(id,type,from,to,extra={})=>visualEffects.push({id,type,from,to,...extra});
  const B=color=>L("bg","solid",0,0,1920,1080,{color,z:-100,screenSpace:true});
  const H=(text,color="#26343c")=>T("heading",80,35,1760,110,text,58,color,{z:100,screenSpace:true});
  const C=(scale,cx=960,cy=540)=>({scale,x:960-cx*scale,y:540-cy*scale});
  fn({D,L,R,O,T,G,K,V,B,H,C,audio});
  all.push({id,D,manifest,plan:{version:1,speech:[{line:0,gain:0,gapAfterFrames:D-1}],layers,motionTracks,visualEffects,audio},legacy:{scenes:[{speaker:"a",text:"silent fixture",audioFrames:1,mouth:[0],audio:"ascension/silence.wav"}]}});
 }
 shot("card-stack",150,({D,R,T,G,K,V,B,H,C})=>{
  B("#f1eee6");H("01 / STACK & FAN");G("stack",800,320,320,440);let starts=Array.from({length:9},(_,i)=>Math.round(2+40*o(i/8)));
  for(let i=0;i<9;i++){let k=i-4,id="card"+i,col=i===4?"#315f9a":"#ffffff";G(id,0,0,320,440,{parentId:"stack"});
   R(id+"-paper",0,0,320,440,col,{parentId:id,z:i*3,shape:{kind:"rect",fill:col,stroke:"#8d9baa",strokeWidth:3,radius:.035}});
   T(id+"-title",20,40,280,100,"FILE "+(i+1),42,i===4?"#ffffff":"#26343c",{parentId:id,z:i*3+1});
   for(let j=0;j<3;j++)R(id+"-line"+j,35,180+j*52,250-j*30,13,i===4?"#c4d8f4":"#b8c4cc",{parentId:id,z:i*3+2});
   K(id,f=>{let a=sp(f,starts[i],starts[i]+20,13,150),fan=sp(f,68,106,20,95),r=(i%2?9:-9)*(1-a)+k*6.5*fan,q=r*Math.PI/180;return {x:k*138*fan+Math.sin(q)*132,y:820*(1-a)+(1-Math.cos(q))*132-(i===4?72*s(p(f,108,122)):0),rotation:r,opacity:f<starts[i]?0:1}},[starts[i],starts[i]+20,68,106,108,122],{x:.5,y:1});V("shadow"+i,"shadow",0,D,{target:id+"-paper",color:"#71808a",radius:9,x:2,y:6});
  }
  K("stack",f=>{let y=0;for(const a of starts){let d=f-a-6;if(d>=0&&d<=9)y+=5*Math.sin(Math.PI*d/9)}return {y,scale:1-.02*Math.sin(Math.PI*p(f,62,72))}},[62,68,72]);
  K("@camera",f=>C(f<64?m(1,1.06,p(f,0,64)):m(1.06,.88,s(p(f,64,106)))),[64,106]);
 });
 shot("bezier-converge",168,({D,L,O,T,G,K,B,H})=>{
  B("#edf2f1");H("02 / FOUR SOURCES, ONE DESTINATION");
  for(let i=0;i<4;i++){let y=255+i*185,pts=[{x:440,y},{x:790,y},{x:970,y:540},{x:1420,y:540}],g=pathGeometry(pts,"cubic"),a=Math.round(168*(.04+i*.045));
   L("path"+i,"path",0,0,1920,1080,{from:a,to:131,path:{kind:"cubic",points:pts,stroke:"#7b9295",strokeWidth:6,draw:{from:a,to:a+29}}});
   for(let f=131;f<150;f++){let u=p(f,131,150),points=Array.from({length:24},(_,j)=>{let q=samplePath(g,u+(1-u)*j/23);return{x:q.x,y:q.y}});L("erase"+i+"-"+f,"path",0,0,1920,1080,{from:f,to:f+1,path:{kind:"polyline",points,stroke:"#7b9295",strokeWidth:6}})}
   let id="source"+i;G(id,374,y-66,132,132);O(id+"-body",0,0,132,"#ffffff",{parentId:id,z:4});T(id+"-text",0,0,132,132,String(i+1),62,"#314b51",{parentId:id,z:5});
   K(id,f=>{let c=s(p(f,57,124)),q=samplePath(g,c),z=c<.75?m(1,.34,c/.75):m(.34,.05,(c-.75)/.25);return {x:q.x-440,y:q.y-y,scale:Math.max(.05,z),opacity:c>=1?0:1}},[57,124]);
   for(let j=0;j<2;j++){let a0=Math.max(a+1,24+i*4+j*48),b=Math.min(131,a0+48);O("packet"+i+"-"+j,0,0,26,"#278477",{from:a0,to:b,z:2,pathFollow:{path:"path"+i,from:a0,to:b,start:0,end:1}})}
  }
  O("hub",1320,440,200,"#315c65",{z:8});T("hub-title",1320,440,200,200,"HUB",48,"#ffffff",{z:9});for(const id of ["hub","hub-title"])K(id,f=>({scale:1+.12*Math.sin(Math.PI*p(f,117,144))}),[117,124,144]);
 });
 for(const impact of [false,true])shot(impact?"crash-impact":"crash-rebound",impact?126:132,({R,T,K,V,B,H,C})=>{
  B("#1b242d");H(impact?"03B / IMPACT":"03A / REBOUND","#ffffff");
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){let id="panel"+i+j,x=260+440*i,y=250+300*j;R(id,x,y,380,240,i===2&&j===0?"#cf8750":"#344552");T(id+"text",x,y,380,240,i===2&&j===0?"TARGET":"DATA",48,"#ffffff",{z:1})}
  K("@camera",f=>{let z=1,cx=960,cy=540;if(f<30)z=m(1,1.02,p(f,0,30));else if(f<36)z=m(1.02,.98,p(f,30,36));else{let t=p(f,36,42)**2;z=Math.exp(m(Math.log(.98),Math.log(impact?2.45:2.6),t));cx=m(960,1330,t);cy=m(540,370,t);if(f>=42&&!impact)z=m(2.6,2.45,s(p(f,42,47)))}let c=C(z,cx,cy);if(impact&&f>=42){let t=f-42,e=14*Math.exp(-t/1.8);c.x+=e*Math.cos(t*2.4);c.y+=e*Math.sin(t*2.4)}return c},[30,36,37,38,39,40,41,42,43,44,45,46,47]);
  if(impact){V("hit-flash","flash",42,45,{color:"#ffffff",opacity:.7});V("hit-wave","shockwave",42,55,{x:960,y:540,radius:530,color:"#f0b064",opacity:.8,count:1})}
 });
 shot("multiplane",165,({D,R,T,K,V,B,H})=>{
  B("#e9dfce");H("04 / MULTIPLANE");
  for(let i=0;i<7;i++){let id="far"+i;R(id,-500+i*480,210,390,470,"#d6c8b8",{z:-5});V(id+"-parallax","parallax",0,D,{target:id,factor:.35});V(id+"-blur","blur",0,D,{target:id,radius:5})}
  for(let i=0;i<5;i++){let x=-80+i*360,id="mid"+i;R(id,x,330,310,365,i===3?"#a55637":"#fffaf2");T(id+"-text",x,330,310,365,i===3?"FOCUS":"ITEM "+(i+1),40,i===3?"#ffffff":"#514238",{z:1});for(let n of [id,id+"-text"]){V(n+"-parallax","parallax",0,D,{target:n,factor:.7});if(i===3)K(n,f=>({scale:1+.035*s(p(f,144,155)),y:-20*s(p(f,144,155))}),[144,155])}}
  for(let i=0;i<5;i++){let id="near"+i;R(id,40+i*550,805,400,120,"#bd7956",{z:5});V(id+"-parallax","parallax",0,D,{target:id,factor:1.4});V(id+"-blur","blur",0,D,{target:id,radius:7})}
  K("@camera",f=>({x:(960-1155)/.7*s(p(f,6,136)),y:0,scale:1}),[6,136]);
 });
 shot("beat-cut",140,({R,T,K,V,B,C,audio})=>{
  B("#282e37");R("medal",600,210,720,660,"#dbc291");T("title",600,290,720,140,"THE RESULT",74,"#30333a",{z:1});T("number",700,440,520,240,"01",180,"#30333a",{z:1});
  let cuts=[30,52,70],levels=[1,1.6,2.8];K("@camera",f=>{let i=cuts.filter(c=>c<=f).length-1;if(i<0)return C(1+.015*p(f,0,29));return C(levels[i]*(1+.03*(1-o(p(f-cuts[i],0,6)))),960,i===2?560:540)},[29,30,31,36,51,52,53,58,69,70,71,76]);
  for(let [i,c] of cuts.entries()){V("flash"+i,"flash",c,c+4,{opacity:.95,color:"#ffffff"});audio.push({id:"click"+i,asset:"ascension-click",from:c,to:c+5,gain:.4})}
 });
 return all;
}
function validate(x,stage,{visibleLayers,motionAt,graphAt,cameraFor,transitionCoverage}){
 const ms=stage.motionTracks??[],ve=stage.visualEffects??[],eq=(a,b)=>Math.abs(a-b)<1e-4,check=(v,m)=>{if(!v)throw Error(m)};let states=0,paths=0;
 for(let f=0;f<x.D;f++){let gr=graphAt(stage.layers,stage.effects,ms,f);for(let l of visibleLayers(stage,f)){if(l.type==="path"){let q=gr.path(l.id);check(Number.isFinite(q.length)&&q.visible>=0&&q.visible<=1,"path");paths++;continue}let q=gr.state(l.id);check(q.matrix.every(Number.isFinite)&&Number.isFinite(q.opacity),"matrix");states++}}
 if(x.id==="card-stack"){check(eq(motionAt(ms,"card4",149).y,-72),"card extraction");check(eq(motionAt(ms,"card0",0).opacity,0),"entrance")}
 if(x.id==="bezier-converge")for(let i=0;i<4;i++){let a=motionAt(ms,"source"+i,124);check(eq(a.opacity,0)&&eq(a.scale,.05),"converge")}
 if(x.id.startsWith("crash"))check(motionAt(ms,"@camera",42).scale>2.3,"punch");
 if(x.id==="multiplane")check(eq(1155+cameraFor(ve,"mid3",136,motionAt(ms,"@camera",136)).x,960),"focus");
 if(x.id==="beat-cut")for(let f of [30,52,70]){let e=ve.find(v=>v.from===f&&v.type==="flash");check(e&&eq(transitionCoverage(e,f),.95)&&stage.audioTracks.some(a=>a.from===f),"sync")}
 return {id:x.id,status:"PASS",frames:stage.durationInFrames,layers:stage.layers.length,tracks:ms.length,states,paths,audio:stage.audioTracks.length};
}
const api={visibleLayers,motionAt,graphAt,cameraFor,transitionCoverage};
await mkdir('out/ascension',{recursive:true});await mkdir('public/ascension',{recursive:true});
function wav(seconds,fn){const rate=48000,n=Math.round(rate*seconds),b=Buffer.alloc(44+n*2);b.write('RIFF',0);b.writeUInt32LE(36+n*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(Math.max(-1,Math.min(1,fn(i/rate)))*32767),44+i*2);return b;}
await writeFile('public/ascension/silence.wav',wav(1/30,()=>0));await writeFile('public/ascension/click.wav',wav(5/30,t=>.75*Math.exp(-70*t)*(Math.sin(2*Math.PI*1100*t)+.3*Math.sin(2*Math.PI*2900*t))));
const report=[];for(const x of build({springProgress,pathGeometry,samplePath})){const stage=compileStage(x.plan,x.legacy,x.manifest);report.push(validate(x,stage,api));for(const t of stage.audioTracks)t.renderSrc='ascension/click.wav';await writeFile('out/ascension/'+x.id+'.json',JSON.stringify(stage,null,2));}await writeFile('out/ascension/report.json',JSON.stringify(report,null,2));console.table(report);
// Example: npx remotion render src/stage.jsx ORPHEUSStage out/ascension/card-stack.mp4 --props=out/ascension/card-stack.json --scale=0.5 --concurrency=2
