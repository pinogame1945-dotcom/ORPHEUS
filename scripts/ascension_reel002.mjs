// ASCENSION DEMO REEL 002 — original geometric research fixtures.
// No engine changes or upstream media. Run from the repository root.
import {mkdir,writeFile} from 'node:fs/promises';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {motionAt} from '../src/keyframes.mjs';
import {graphAt,pathGeometry,samplePath} from '../src/graph.mjs';

const OUT='out/ascension-reel-002', PUB='public/ascension002';
const clamp=x=>Math.max(0,Math.min(1,x)), p=(f,a,b)=>clamp((f-a)/(b-a)), smooth=x=>x*x*(3-2*x), out=x=>1-(1-x)**3, mix=(a,b,t)=>a+(b-a)*t;
const manifest={version:1,actors:[],assets:['key','erase','accent'].map(id=>({id,kind:'sfx',path:'ascension002/'+id+'.wav',source:'ORPHEUS original synthetic fixture',license:'original fixture',credit:'ORPHEUS'}))};
const fixtures=[];
function shot(id,D,build){
 const layers=[],motionTracks=[],visualEffects=[],audio=[];
 const L=(id,type,x,y,width,height,extra={})=>{layers.push({id,type,x,y,width,height,from:0,to:D,...extra});return id};
 const R=(id,x,y,w,h,fill,extra={})=>L(id,'shape',x,y,w,h,{shape:{kind:'rect',fill,radius:.03},...extra});
 const O=(id,x,y,w,fill,extra={})=>L(id,'shape',x,y,w,w,{shape:{kind:'ellipse',fill},...extra});
 const T=(id,x,y,w,h,text,fontSize,color,extra={})=>L(id,'text',x,y,w,h,{text,fontSize,color,...extra});
 const G=(id,x,y,w,h,extra={})=>L(id,'group',x,y,w,h,extra);
 const P=(id,points,stroke,strokeWidth,from=0,to=D,draw,extra={})=>L(id,'path',0,0,1920,1080,{from,to,path:{kind:'polyline',points:points.map(([x,y])=>({x,y})),stroke,strokeWidth,...(draw?{draw:{from:draw[0],to:draw[1]}}:{})},...extra});
 const K=(target,keys,from=0,to=D,pivot)=>{let end=to-from-1;if(end<1)throw Error('short track '+target);let a=[...keys].sort((x,y)=>x.f-y.f);if(a[0].f!==from||a.at(-1).f!==to-1)throw Error('track endpoints '+target);motionTracks.push({target,from,to,...(pivot?{pivot}:{}),keyframes:a.map(({f,...v})=>({at:(f-from)/end,ease:'linear',...v}))})};
 const S=(target,fn,step=2,extra=[],from=0,to=D)=>{const frames=[...new Set([from,to-1,...Array.from({length:Math.ceil((to-from)/step)},(_,i)=>from+i*step),...extra])].filter(f=>f>=from&&f<to).sort((a,b)=>a-b);K(target,frames.map(f=>({f,...fn(f)})),from,to)};
 const V=(id,type,from,to,extra={})=>visualEffects.push({id,type,from,to,...extra});
 const A=(id,asset,from,to,gain=.25)=>audio.push({id,asset,from,to,gain});
 const B=color=>L('background','solid',0,0,1920,1080,{color,z:-100,screenSpace:true});
 const H=(title,sub,color='#263b40')=>{T('heading',72,34,1776,76,title,46,color,{screenSpace:true,z:100,align:'left',padding:0});T('subheading',72,108,1776,46,sub,25,color,{screenSpace:true,z:100,align:'left',padding:0,fontWeight:400})};
 build({D,L,R,O,T,G,P,K,S,V,A,B,H});
 fixtures.push({id,D,plan:{version:1,speech:[{line:0,gain:0,gapAfterFrames:D-1}],layers,motionTracks,visualEffects,audio},legacy:{scenes:[{speaker:'a',text:'silent research fixture',audioFrames:1,mouth:[0],audio:'ascension002/silence.wav'}]}});
}

shot('A006-marker-underline',72,({D,B,H,T,P,S,A})=>{
 B('#f5efe4');H('06 / MARKER UNDERLINE','Emphasize one word, not every word.');
 T('lead',180,355,650,150,'Trust is not',92,'#253b3d',{align:'left',padding:0});
 T('keyword',830,355,920,150,'verification.',102,'#253b3d',{align:'left',padding:0});
 S('lead',f=>({opacity:smooth(p(f,0,12)),y:18*(1-smooth(p(f,0,12)))}),2,[12]);
 S('keyword',f=>({opacity:smooth(p(f,4,16)),y:18*(1-smooth(p(f,4,16)))}),2,[4,16]);
 // Two slightly irregular overlapping strokes mimic a marker without external textures.
 P('marker',[[845,493],[955,491],[1080,490],[1210,485],[1350,482],[1460,480]],'#b65b39',18,22,D,[22,34],{z:4});
 P('marker-edge',[[850,498],[1020,496],[1200,490],[1458,485]],'#d78452',5,24,D,[24,36],{z:5});
 A('marker-tick','accent',22,27,.12);
});

shot('A007-line-carry',190,({D,B,H,T,R,P,O,S})=>{
 B('#f4f0e8');H('07 / LINE CARRY','A progress line becomes the next diagram.');
 T('first-title',120,210,1650,150,'COLLECT THE EVIDENCE',78,'#253b3d',{align:'left'});
 R('progress-bg',160,520,1440,16,'#c8cbc1');
 P('progress',[[160,528],[1600,528]],'#2f685d',12,0,D,[0,36],{z:3});
 // 10f exit, 56f horizontal travel, 24f box completion.
 P('travel',[[1600,528],[3520,528]],'#2f685d',12,36,D,[36,102],{z:3});
 const framePts=[[3520,528],[3520,260],[2410,260],[2410,790],[3520,790],[3520,528]];
 P('frame',framePts,'#2f685d',12,102,D,[102,126],{z:3});
 R('paper',2430,280,1070,490,'#ffffff',{from:126,z:0});
 T('second-title',2500,340,930,110,'EVIDENCE MAP',66,'#253b3d',{from:126,z:5});
 for(let i=0;i<3;i++){O('node'+i,2540+i*350,545,82,'#2f685d',{from:126,z:4});T('label'+i,2480+i*350,650,200,60,['Source','Link','Result'][i],32,'#253b3d',{from:126,z:5});S('node'+i,f=>({opacity:smooth(p(f,126+i*7,141+i*7)),scale:.65+.35* smooth(p(f,126+i*7,141+i*7))}),2,[126+i*7,141+i*7],126,D);}
 S('@camera',f=>({x:-1920*smooth(p(f,46,102)),y:0,scale:1}),2,[46,102]);
});

shot('A008-icon-field-colorize',170,({D,B,H,R,O,S,T})=>{
 B('#f0eee8');H('08 / ICON FIELD','Scale first. Then change the entire field.');
 const colors=['#b65b39','#cb7c3c','#d49743','#b94d51'];
 for(let r=0;r<10;r++)for(let c=0;c<17;c++){
  const i=r*17+c,x=104+c*102,y=184+r*75,appear=Math.round((r+c*.38)*3.2),hit=Math.round(70+r*2.6+c*.18);
  const shape=i%3===0?O:R;
  // Small original pictograms: circle, short bars, or rounded square.
  if(i%3===0){O('base'+i,x+12,y+6,45,'#abb4b0',{from:appear,to:hit});O('on'+i,x+12,y+6,45,colors[Math.min(3,Math.floor(r/2.5))],{from:hit});}
  else {R('base'+i,x+8,y+8,i%3===1?53:60,i%3===1?42:28,'#abb4b0',{from:appear,to:hit});R('on'+i,x+8,y+8,i%3===1?53:60,i%3===1?42:28,colors[Math.min(3,Math.floor(r/2.5))],{from:hit});}
  S('on'+i,f=>({scale:1+.22*Math.sin(Math.PI*p(f,hit,hit+8))}),4,[hit+4,hit+8],hit,D);
 }
 T('end',95,958,1730,70,'170 SYMBOLS / ONE STATE CHANGE',36,'#253b3d',{from:105,screenSpace:true,z:100});
});

shot('A009-unit-dot-swarm',180,({D,B,H,O,T,K})=>{
 B('#f4f0e7');H('09 / UNIT DOT SWARM','Illustrative data: 1 dot = 1 record.');
 const glyphs=['11111/00001/00001/11111/00001/00001/11111','11111/00001/00001/11111/10000/10000/11111','11111/10001/10001/10001/10001/10001/11111'];
 const slots=[];glyphs.forEach((g,d)=>g.split('/').forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch==='1')for(let sy=0;sy<3;sy++)for(let sx=0;sx<3;sx++)slots.push([530+d*300+x*51+sx*15,350+y*51+sy*15]);})));
 if(slots.length<320)throw Error('insufficient digit slots');
 const targets=Array.from({length:320},(_,i)=>slots[Math.floor(i*slots.length/320)]);
 for(let i=0;i<320;i++){
  const x=350+(i%20)*60,y=195+Math.floor(i/20)*43,cat=i<120?0:i<220?1:2,j=cat===0?i:cat===1?i-120:i-220;
  const a=j*2.399963,rad=13*Math.sqrt(j),cx=450+cat*510+Math.cos(a)*rad,cy=520+Math.sin(a)*rad;
  const [tx,ty]=targets[i],delay=i%8,fill=['#2f685d','#bd7346','#567c9d'][cat];O('dot'+i,x,y,14,fill);
  K('dot'+i,[{f:0,x:0,y:0,ease:'hold'},{f:20+delay,x:0,y:0,ease:'smooth'},{f:62+delay,x:cx-x,y:cy-y,ease:'hold'},{f:92+delay,x:cx-x,y:cy-y,ease:'smooth'},{f:136+delay,x:tx-x,y:ty-y,ease:'hold'},{f:D-1,x:tx-x,y:ty-y}]);
 }
 for(let i=0;i<3;i++)T('cluster'+i,300+i*510,760,300,90,['120','100','100'][i],66,'#253b3d',{from:69,to:92});
 T('total-label',400,860,1120,90,'TOTAL RECORDS',48,'#253b3d',{from:144});
});

shot('A011-scanline-annotate',150,({D,B,H,R,T,G,S,P,A})=>{
 B('#e6e9e4');H('11 / SCANLINE ANNOTATION','Illustrative architecture sheet — three regions.');
 R('paper',260,185,1400,760,'#ffffff');T('doc-title',320,210,1000,72,'NETWORK REVIEW',40,'#34494c',{align:'left'});
 const regions=[{x:380,y:320,w:1060,h:110,label:'01  ENTRY POINT'},{x:380,y:505,w:1060,h:110,label:'02  TRUST BOUNDARY'},{x:380,y:690,w:1060,h:110,label:'03  DATA STORE'}];
 for(let i=0;i<regions.length;i++){let {x,y,w,h,label}=regions[i];R('region'+i,x,y,w,h,'#eef1ed');R('symbol'+i,x+30,y+24,68,62,'#647f78');R('detail'+i,x+134,y+30,520,10,'#a1b5ae');R('detail-b'+i,x+134,y+61,380,10,'#c3cfca');
  let hit=Math.round(12+(y+h-185)/760*74),g='brackets'+i;G(g,x,y,w,h,{from:hit});
  for(let j=0;j<4;j++){let xx=j%2?w-4:0,yy=j>=2?h-4:0;R(g+'v'+j,xx,j>=2?h-33:0,4,33,'#b65b39',{from:hit,parentId:g,z:3});R(g+'h'+j,j%2?w-42:0,yy,42,4,'#b65b39',{from:hit,parentId:g,z:3});}
  S(g,f=>({scale:1+.14*(1-out(p(f,hit,hit+12))),opacity:out(p(f,hit,hit+5))}),2,[hit+12],hit,D);
  T('annotation'+i,x+665,y+20,380,70,label,27,'#b65b39',{from:hit+5,z:4});A('scan'+i,'key',hit,hit+3,.14);
 }
 R('scanline',260,183,1400,5,'#2f8b79',{from:12,to:87,z:5});S('scanline',f=>({y:760*p(f,12,86)}),2,[86],12,87);
 for(let i=0;i<4;i++){let from=i===0?0:Math.round(12+(regions[i-1].y+regions[i-1].h-185)/760*74),to=i===3?D:Math.round(12+(regions[i].y+regions[i].h-185)/760*74);T('count'+i,1280,110,540,52,'REGIONS '+i+' / 3',29,'#2f685d',{from,to,screenSpace:true,z:101});}
});

shot('A012-radial-wave',114,({D,B,H,O,K,T})=>{
 B('#142c30');H('12 / RADIAL WAVE','A signal travels outward, then returns.','#dcebe3');
 for(let r=0;r<9;r++)for(let c=0;c<17;c++){let i=r*17+c,x=150+c*98,y=230+r*78,dist=Math.hypot(c-8,r-4)/Math.hypot(8,4),a=Math.round(8+dist*35),b=a+18,ret=Math.round(69+(1-dist)*22);
  O('dot'+i,x,y,24,'#6baba0',{opacity:.9});K('dot'+i,[{f:0,scale:1,opacity:.25,ease:'hold'},{f:a,scale:1,opacity:.25,ease:'smooth'},{f:a+8,scale:1.5,opacity:1,ease:'smooth'},{f:b,scale:1,opacity:.65,ease:'hold'},{f:ret,scale:1,opacity:.65,ease:'smooth'},{f:ret+7,scale:1.65,opacity:1,ease:'smooth'},{f:ret+14,scale:1,opacity:.65,ease:'hold'},{f:D-1,scale:1,opacity:.65}]);
 }
 T('caption',100,950,1720,70,'PROPAGATION / RETURN',38,'#dcebe3',{screenSpace:true});
});

shot('A013-list-reveal',120,({D,B,H,R,T,G,K,S})=>{
 B('#f5efe5');H('13 / LIST REVEAL','Six items, one coherent rhythm.');
 G('list',180,190,840,730);
 for(let i=0;i<6;i++){let id='item'+i,a=2+i*10;G(id,0,i*116,840,94,{from:a,parentId:'list'});R(id+'-bg',0,0,840,94,i===3?'#315e56':'#ffffff',{from:a,parentId:id,z:1});T(id+'-text',24,0,790,94,['01  Identify','02  Collect','03  Verify','04  Analyze','05  Document','06  Improve'][i],40,i===3?'#ffffff':'#253b3d',{from:a,parentId:id,z:2,align:'left'});K(id,[{f:a,y:44,scale:.82,opacity:0,ease:'easeOut'},{f:a+16,y:-4,scale:1.015,opacity:1,ease:'smooth'},{f:a+24,y:0,scale:1,opacity:1,ease:'hold'},{f:D-1,y:0,scale:1,opacity:1}],a,D);}
 S('list',f=>({y:55-96*p(f,0,119)}),4,[119]);T('side',1100,345,700,380,'From evidence\nto action.',84,'#315e56',{align:'left'});
});

shot('A017-sakuga-timing',150,({D,B,H,R,T,G,K,S,A,P})=>{
 B('#f1eadd');H('17 / SAKUGA TIMING SHIFT','Same 30 fps video. Different drawing cadence.');
 R('safe',100,220,1720,590,'#e9e0d1',{shape:{kind:'rect',fill:'#e9e0d1',stroke:'#9ab2bd',strokeWidth:3}});
 G('subject',140,435,240,200);R('subject-card',0,0,240,200,'#c56b49',{parentId:'subject',z:5,shape:{kind:'rect',fill:'#c56b49',stroke:'#24393b',strokeWidth:6,radius:.03}});T('subject-title',0,0,240,200,'GO',75,'#ffffff',{parentId:'subject',z:6});
 const keys=[];for(let f=0;f<=45;f+=3){let i=f/3;keys.push({f,x:1040*i/15,y:i%2?-18:-2,rotation:i%2?5:-5,scaleX:i%2?1.035:.97,scaleY:i%2?.97:1.035,ease:'hold'});}
 for(let f=48;f<=80;f++){let u=p(f,48,69),x=mix(1040,660,1-(1-u)**4)-40*Math.sin(Math.PI*u);let v=Math.max(0,1-u);keys.push({f,x,y:0,rotation:0,scaleX:1+.27*v,scaleY:1-.1*v,ease:'linear'});}
 keys.push({f:D-1,x:660,y:0,rotation:0,scaleX:1,scaleY:1});K('subject',keys);
 for(let i=0;i<7;i++){let y=450+i*25;P('speed'+i,[[1370,y],[1700+(i%2)*80,y]],'#b65b39',5,48,58,undefined,{z:2});}
 T('on3',180,820,1500,100,'ON 3s  /  10 drawings per second',46,'#253b3d',{from:0,to:48});T('on1',180,820,1500,100,'ON 1s  /  30 drawings per second',46,'#b65b39',{from:48});A('shift','accent',48,53,.32);
});

shot('A018-error-retype',160,({D,B,H,R,T,K,A})=>{
 B('#f5f0e6');H('18 / ERROR RETYPE','A sentence changes its mind.');
 const wrong='JUST A SLIDESHOW',right='A FILM IN MOTION',x=150,y=430,cell=100,start=10,typed=start+wrong.length*2,pauseEnd=typed+16,eraseEnd=pauseEnd+wrong.length*2,rightStart=eraseEnd+1;
 for(let i=0;i<wrong.length;i++){let from=start+i*2,to=pauseEnd+(wrong.length-i)*2;if(wrong[i]!==' ')T('wrong'+i,x+i*cell,y,cell,130,wrong[i],83,'#536462',{from,to,padding:0});A('type'+i,'key',from,from+2,.18);let e=to-1;A('delete'+i,'erase',e,e+2,.12);}
 for(let i=0;i<right.length;i++){let from=rightStart+Math.floor(i*1.5);if(right[i]!==' ')T('right'+i,x+i*cell,y,cell,130,right[i],83,'#b65b39',{from,padding:0});A('new'+i,'key',from,from+2,.18);}
 const end=rightStart+Math.ceil(right.length*1.5);
 R('cursor',x,y+10,6,112,'#315e56',{to:end+8,z:4});
 const ks=[];for(let f=0;f<end+8;f++){let n=f<typed?Math.min(wrong.length,Math.max(0,Math.floor((f-start)/2)+1)):f<pauseEnd?wrong.length:f<rightStart?Math.max(0,wrong.length-Math.floor((f-pauseEnd)/2)):Math.min(right.length,Math.max(0,Math.floor((f-rightStart)/1.5)+1));let opacity=f<start?0:f>=typed&&f<pauseEnd||f>=end?((Math.floor(f/4)%2)?0:1):1;ks.push({f,x:n*cell,opacity,ease:'hold'});}
 // Keep only change points and endpoints; exact hold cadence, within keyframe limit.
 K('cursor',ks.filter((k,i)=>i===0||i===ks.length-1||k.x!==ks[i-1].x||k.opacity!==ks[i-1].opacity),0,end+8);
});

shot('A019-svg-trace',132,({D,B,H,R,T,P,O,S,A})=>{
 B('#f3efe6');H('19 / SVG TRACE','Draw the outline, then reveal the subject.');
 const pts=[[400,300],[1520,300],[1520,790],[400,790],[400,300]];
 P('outline',pts,'#315e56',7,10,D,[10,50],{z:3});
 const g=pathGeometry(pts.map(([x,y])=>({x,y})),'polyline');O('pen',392,292,16,'#b65b39',{from:10,to:50,z:5});S('pen',f=>{let q=samplePath(g,p(f,10,49));return{x:q.x-400,y:q.y-300}},1,[49],10,50);
 R('paper',410,310,1100,470,'#ffffff',{from:50});
 T('title',440,365,1040,120,'EVIDENCE',83,'#253b3d',{from:50,z:4});
 T('subtitle',440,520,1040,100,'The outline directs the eye.',47,'#536462',{from:55,z:4});
 S('paper',f=>({opacity:smooth(p(f,50,62))}),2,[62],50,D);
 P('underline',[[760,655],[950,650],[1150,644]],'#b65b39',11,72,D,[72,90],{z:4});A('close','accent',50,55,.25);
});

function wav(seconds,fn){const rate=48000,n=Math.round(seconds*rate),b=Buffer.alloc(44+2*n);b.write('RIFF',0);b.writeUInt32LE(36+2*n,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(clamp((fn(i/rate)+1)/2)*65534-32767),44+2*i);return b;}
await mkdir(OUT,{recursive:true});await mkdir(PUB,{recursive:true});
await writeFile(PUB+'/silence.wav',wav(1/30,()=>0));
for(const [name,hz] of [['key',1500],['erase',650],['accent',950]])await writeFile(PUB+'/'+name+'.wav',wav(5/30,t=>.65*Math.exp(-45*t)*Math.sin(2*Math.PI*hz*t)));
const report=[];
for(const x of fixtures){
 const stage=compileStage(x.plan,x.legacy,manifest);let states=0,paths=0;
 for(let f=0;f<x.D;f++){const graph=graphAt(stage.layers,stage.effects,stage.motionTracks??[],f);for(const l of visibleLayers(stage,f)){if(l.type==='path'){const v=graph.path(l.id);if(!Number.isFinite(v.length)||v.visible<0||v.visible>1)throw Error('path '+l.id);paths++;}else{const v=graph.state(l.id);if(!v.matrix.every(Number.isFinite)||!Number.isFinite(v.opacity))throw Error('state '+l.id);states++;}}}
 if(x.id.startsWith('A009')&&stage.layers.filter(l=>/^dot\d+$/.test(l.id)).length!==320)throw Error('dot count');
 if(x.id.startsWith('A017')){const at=f=>motionAt(stage.motionTracks,'subject',f);if(at(3).x!==at(4).x||at(3).x===at(6).x||at(49).x===at(50).x)throw Error('cadence');}
 for(const t of stage.audioTracks)t.renderSrc='ascension002/'+t.asset+'.wav';
 await writeFile(OUT+'/'+x.id+'.json',JSON.stringify(stage,null,2));report.push({id:x.id,status:'PASS',frames:stage.durationInFrames,layers:stage.layers.length,tracks:stage.motionTracks?.length??0,states,paths,audio:stage.audioTracks.length});console.log(JSON.stringify(report.at(-1)));
}
await writeFile(OUT+'/report.json',JSON.stringify(report,null,2));
