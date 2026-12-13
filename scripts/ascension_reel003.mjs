// ASCENSION DEMO REEL 003 — original geometric research fixtures.
// No engine changes or upstream media. Run from the repository root.
import {mkdir,writeFile} from 'node:fs/promises';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {motionAt} from '../src/keyframes.mjs';
import {graphAt,pathGeometry,samplePath} from '../src/graph.mjs';

const OUT='out/ascension-reel-003', PUB='public/ascension003';
const clamp=x=>Math.max(0,Math.min(1,x)), p=(f,a,b)=>clamp((f-a)/(b-a)), smooth=x=>x*x*(3-2*x), out=x=>1-(1-x)**3, mix=(a,b,t)=>a+(b-a)*t;
const manifest={version:1,actors:[],assets:['key','erase','accent'].map(id=>({id,kind:'sfx',path:'ascension003/'+id+'.wav',source:'ORPHEUS original synthetic fixture',license:'original fixture',credit:'ORPHEUS'}))};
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
 fixtures.push({id,D,plan:{version:1,speech:[{line:0,gain:0,gapAfterFrames:D-1}],layers,motionTracks,visualEffects,audio},legacy:{scenes:[{speaker:'a',text:'silent research fixture',audioFrames:1,mouth:[0],audio:'ascension003/silence.wav'}]}});
}


const ink='#23383e',paper='#f4efe5',teal='#306e62',red='#b74e3d',gold='#e4a84d',blue='#436b99';
const cam=(scale,cx=960,cy=540)=>({scale,x:960-cx*scale,y:540-cy*scale});
const frame=(R,id,x,y,w,h,color,extra={})=>R(id,x,y,w,h,'none',{shape:{kind:'rect',fill:'none',stroke:color,strokeWidth:5,radius:.015},...extra});
const rise=(S,id,start,end,D,y=55)=>S(id,f=>({y:y*(1-out(p(f,start,end))),opacity:out(p(f,start,end))}),3,[start,end],start,D);
const seed=i=>{let n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n)};
shot('A020-jump-cut',135,({B,H,R,T,K})=>{
 B(paper);H('20 / JUMP CUT','Three discrete camera positions.');
 for(let i=0;i<5;i++){R('r'+i,120+340*i,320,300,400,i===2?red:'#d4d8d1');T('t'+i,120+340*i,380,300,200,i===2?'TARGET':'FILE',55,i===2?'#ffffff':ink,{z:1});}
 K('@camera',[{f:0,...cam(1),ease:'hold'},{f:42,...cam(1.55,950,520),ease:'hold'},{f:76,...cam(2.45,950,520),ease:'hold'},{f:134,...cam(2.45,950,520)}]);
});
shot('A021-bottom-push',170,({D,B,R,T,G,S,H})=>{
 B('#ddd7cc');H('21 / BOTTOM PUSH','Entire scenes move, not just their titles.');
 for(let i=0;i<3;i++){let a=i===0?0:46+(i-1)*60,id='page'+i;G(id,0,0,1920,1080,{from:a});R(id+'bg',0,0,1920,1080,[teal,blue,red][i],{parentId:id,from:a,z:i*3});T(id+'text',160,360,1600,240,['01  RECEIVE','02  INSPECT','03  ALLOW'][i],120,'#ffffff',{parentId:id,from:a,z:i*3+1});
 S(id,f=>({y:i===0?-1080*smooth(p(f,46,72)):1080*(1-smooth(p(f,a,a+26)))-(i===1?1080*smooth(p(f,106,132)):0)}),2,[a+26,46,72,106,132],a,D);}
});
shot('A022-brand-frame',140,({D,B,H,R,T,S})=>{
 B(paper);H('22 / BRAND FRAME SNAP','Color identifies the chapter.');
 for(let i=0;i<2;i++){let a=i*70,b=(i+1)*70,col=[teal,red][i];R('outer'+i,52,175,1816,850,col,{from:a,to:b});R('inner'+i,100,223,1720,754,paper,{from:a,to:b,z:1});T('label'+i,170,285,1580,130,['INSPECTION','RESPONSE'][i],104,col,{from:a,to:b,z:2});for(let j=0;j<3;j++)R('bar'+i+j,270+j*490,535,370,220-j*40,col,{from:a,to:b,z:3});}
});
shot('A023-diagram-cascade',180,({D,B,H,R,T,P,S})=>{
 B(paper);H('23 / DIAGRAM CASCADE','A tree grows from its root.');
 const nodes=[[960,285],[580,520],[1340,520],[350,805],[810,805],[1110,805],[1570,805]],parents=[-1,0,0,1,1,2,2];
 for(let i=0;i<nodes.length;i++){let [x,y]=nodes[i],a=i===0?6:i<3?40:83+(i-3)*5;if(i){let [px,py]=nodes[parents[i]];P('link'+i,[[px,py+47],[px,(py+y)/2],[x,(py+y)/2],[x,y-47]],teal,5,a-18,D,[a-18,a],{z:0});}
 R('node'+i,x-140,y-50,280,100,i===0?teal:'#ffffff',{from:a,z:2});T('txt'+i,x-140,y-50,280,100,['POLICY','ALLOW','DENY','HTTPS','DNS','UNKNOWN','BLOCK'][i],38,i===0?'#ffffff':ink,{from:a,z:3});for(let id of ['node'+i,'txt'+i])rise(S,id,a,a+16,D,35);}
});
shot('A024-chip-select',165,({D,B,H,R,T,S})=>{
 B(paper);H('24 / SINGLE SELECT','A selection makes the other options recede.');
 const opts=['OPEN','LIMITED','VERIFIED','UNKNOWN','BLOCKED'];
 for(let i=0;i<5;i++){let x=350+(i<3?i*440:(i-3)*440+220),y=i<3?330:530,a=i*5;
 if(i!==2){R('chip'+i,x,y,380,130,'#d7ddd6',{from:a,to:90});T('label'+i,x,y,380,130,opts[i],42,ink,{from:a,to:90,z:1});for(let id of ['chip'+i,'label'+i])S(id,f=>({opacity:out(p(f,a,a+12))*(1-.82*smooth(p(f,55,68)))}),2,[a+12,55,68],a,90);}
 else{R('before',x,y,380,130,'#d7ddd6',{from:a,to:55});T('beforeText',x,y,380,130,opts[i],42,ink,{from:a,to:55,z:1});R('selected',x,y,380,130,ink,{from:55,z:3});T('selectedText',x,y,380,130,opts[i],42,'#ffffff',{from:55,z:4});for(let id of ['selected','selectedText'])S(id,f=>({x:(960-x-190)*smooth(p(f,90,116)),y:-100*smooth(p(f,90,116)),scale:1+.04*Math.sin(Math.PI*p(f,55,66))}),2,[55,66,90,116],55,D);}
 }
 T('verdict',240,625,1440,130,'ACCESS GRANTED',84,teal,{from:116});
});
shot('A025-card-flip',150,({D,B,H,R,T,G,S})=>{
 B(paper);H('25 / CARD FLIP','2D projection approximation of a Y-axis turn.');
 for(let i=0;i<3;i++){let x=230+i*510,a=28+i*12,mid=a+8,id='card'+i;G(id,x,295,440,480);R('front'+i,0,0,440,480,blue,{parentId:id,to:mid,z:2});T('frontT'+i,0,0,440,480,'CHECK '+(i+1),55,'#ffffff',{parentId:id,to:mid,z:3});R('back'+i,0,0,440,480,teal,{parentId:id,from:mid,z:2});T('backT'+i,0,0,440,480,['OK','OK','OK'][i],126,'#ffffff',{parentId:id,from:mid,z:3});
 S(id,f=>({scaleX:Math.max(.05,Math.abs(Math.cos(Math.PI*p(f,a,a+16)))),scale:1+.04*Math.sin(Math.PI*p(f,a+16,a+28))}),1,[a,mid,a+16],0,120); // identity after f119
 }
});
shot('A026-gauge-selftest',140,({D,B,H,O,R,T,G,S})=>{
 B(paper);H('26 / GAUGE SELF-TEST','Full sweep, then settle on the measured value.');
 for(let i=0;i<=20;i++){let q=(-135+i*13.5)*Math.PI/180,x=960+330*Math.sin(q),y=565-330*Math.cos(q);O('tick'+i,x-9,y-9,18,i%5===0?ink:'#b8c4be');}
 G('needle',960,565,1,1);R('arm',-7,-280,14,280,red,{parentId:'needle',z:2});O('hub',930,535,60,ink,{z:3});
 S('needle',f=>({rotation:f<48?mix(-135,135,smooth(p(f,4,48))):mix(135,54,out(p(f,55,86)))}),2,[4,48,55,86]);
 T('read',560,775,800,140,'70 / 100',96,ink,{from:86});
});
shot('A027-attention-bounce',156,({D,B,H,R,T,G,S,O})=>{
 B(paper);H('27 / ATTENTION BOUNCE','Three jumps, increasing energy.');
 O('shadow',775,785,370,'#d5d6c9',{opacity:.8});G('icon',800,465,320,320);R('tile',0,0,320,320,teal,{parentId:'icon',z:1});T('mark',0,0,320,320,'!',185,'#ffffff',{parentId:'icon',z:2});
 const jumps=[[20,42,70],[48,74,135],[80,112,220]];
 S('icon',f=>{let y=0,sx=1,sy=1;for(let [a,b,h] of jumps){if(f>=a&&f<=b){let u=p(f,a,b);y=-h*4*u*(1-u);}if(f>b&&f<=b+5){let u=Math.sin(Math.PI*p(f,b,b+5));sx+=.15*u;sy-=.13*u;}}return {y,scaleX:sx,scaleY:sy}},2,[20,42,48,74,80,112]);
 S('shadow',f=>({scale:1-.20*Math.sin(Math.PI*p(f,80,112)),opacity:.7}),2,[80,112]);
});
shot('A028-list-stack-press',100,({D,B,H,R,T,G,S})=>{
 B(paper);H('28 / LIST STACK PRESS','Each new item presses the whole stack.');
 G('stack',590,200,740,650);
 for(let i=0;i<6;i++){let a=3+i*11,id='item'+i;G(id,0,i*102,740,90,{from:a,parentId:'stack'});R(id+'b',0,0,740,90,'#ffffff',{parentId:id,from:a,z:2*i});T(id+'t',25,0,690,90,'RECORD '+(i+1),41,ink,{parentId:id,from:a,z:2*i+1,align:'left'});S(id,f=>({y:800*(1-out(p(f,a,a+13)))}),2,[a+13],a,D);let c=a+13,n=i===5?D:c+11;T('count'+i,1460,420,300,180,String(i+1),130,teal,{from:c,to:n});}
 S('stack',f=>({y:Array.from({length:6},(_,i)=>3+i*11+13).reduce((n,a)=>n+(f>=a&&f<=a+6?9*Math.sin(Math.PI*p(f,a,a+6)):0),0)}),1);
});
shot('A029-reticle-lock',90,({D,B,H,R,T,G,S})=>{
 B('#152a31');H('29 / RETICLE LOCK','The target is established before the lock.','#d9ece6');
 R('target',660,335,600,400,'#2e5159');T('targetT',660,335,600,400,'NODE 04',74,'#d9ece6');
 const points=[[640,315,-1,-1],[1280,315,1,-1],[640,755,-1,1],[1280,755,1,1]];
 points.forEach(([x,y,dx,dy],i)=>{let id='corner'+i;G(id,x,y,1,1);R(id+'h',dx<0?0:-95,0,95,9,gold,{parentId:id,z:5});R(id+'v',0,dy<0?0:-95,9,95,gold,{parentId:id,z:5});S(id,f=>({x:dx*420*(1-out(p(f,8,32))),y:dy*280*(1-out(p(f,8,32))),opacity:out(p(f,8,16))}),1,[8,32]);});
 T('lock',560,795,800,100,'LOCKED',72,gold,{from:35});
});
shot('A030-glitch-cycle',168,({D,B,H,T})=>{
 B('#172c33');H('30 / GLITCH CYCLE','A deterministic character scramble.','#d7e6df');
 const words=['COLLECT','INSPECT','VERIFY!','COMPLETE'],abc='0123456789!@#%';for(let f=0;f<D;f+=2){let i=Math.min(3,Math.floor(f/38)),t=f-i*38,prob=i===3&&t>12?0:t<8?1-t/8:t>30?(t-30)/8:.035;let s=[...words[i]].map((c,j)=>seed(f*31+j)<prob?abc[Math.floor(seed(f*73+j)*abc.length)]:c).join('');T('word'+f,180,360,1560,230,s,148,'#d7e6df',{from:f,to:Math.min(D,f+2),padding:0});}
});
shot('A031-contact-shadow',150,({D,B,H,O,R,T,G,S})=>{
 B('#ded6c8');H('31 / CONTACT SHADOW','The shadow explains the distance from the surface.');
 O('shadow',680,695,560,'#7f7b72',{opacity:.28});G('sheet',650,345,620,420);R('page',0,0,620,420,'#ffffff',{parentId:'sheet',z:1});T('pageT',0,0,620,420,'EVIDENCE',65,ink,{parentId:'sheet',z:2});
 const lift=f=>smooth(p(f,30,60))*(1-smooth(p(f,90,120)));S('sheet',f=>({y:-150*lift(f),scale:1+.07*lift(f)}),2,[30,60,90,120]);S('shadow',f=>({scale:1+.45*lift(f),opacity:1-.55*lift(f),scaleY:.23}),2,[30,60,90,120]);
});
shot('A032-mosaic-reframe',214,({D,B,H,R,K})=>{
 B(paper);H('32 / MOSAIC REFRAME','Twelve tiles. Three continuous arrangements.');
 for(let i=0;i<12;i++){let x=190+i%4*390,y=200+Math.floor(i/4)*245;R('tile'+i,x,y,350,210,[teal,blue,red,gold][i%4]);let bx=i===0?190:880+(i-1)%4*215,by=i===0?220:230+Math.floor((i-1)/4)*225,bsx=i===0?1.8:.53,bsy=i===0?2.8:.9,cx=200+i%6*260,cy=250+Math.floor(i/6)*270+(i%6)*45;
 K('tile'+i,[{f:0,x:0,y:0,scaleX:1,scaleY:1,ease:'hold'},{f:56+i,x:0,y:0,scaleX:1,scaleY:1,ease:'smooth'},{f:92+i,x:bx-x+(bsx-1)*175,y:by-y+(bsy-1)*105,scaleX:bsx,scaleY:bsy,ease:'hold'},{f:132+i,x:bx-x+(bsx-1)*175,y:by-y+(bsy-1)*105,scaleX:bsx,scaleY:bsy,ease:'smooth'},{f:176+i,x:cx-x-48,y:cy-y-16,scaleX:.73,scaleY:.85,ease:'hold'},{f:D-1,x:cx-x-48,y:cy-y-16,scaleX:.73,scaleY:.85}]);}
});
shot('A033-paper-title',60,({D,B,H,T,P,S})=>{
 B('#efe7d7');H('33 / PAPER TITLE','Words arrive like ink on paper.');
 const words=[['Evidence',200,650],['before',850,450],['opinion.',1300,440]];words.forEach(([w,x,ww],i)=>{let a=4+i*8;T('word'+i,x,390,ww,180,w,84,i===2?red:ink,{from:a,align:'left',padding:0});S('word'+i,f=>({opacity:out(p(f,a,a+8)),scale:1+.06*(1-out(p(f,a,a+8)))}),2,[a+8],a,D);});P('rule',[[200,610],[550,610]],red,7,30,D,[30,42]);
});
shot('A034-title-demote',112,({D,B,H,T,R,S})=>{
 B(paper);H('34 / TITLE TO LABEL','The headline becomes a section label.');
 T('hero',160,360,1600,220,'TRUST BOUNDARY',130,ink,{align:'center'});S('hero',f=>{let q=smooth(p(f,27,55));return{scale:mix(1,.32,q),x:-615*q,y:-230*q}},2,[27,55]);
 for(let i=0;i<3;i++){let a=55+i*9;R('row'+i,180,360+i*170,1540,130,'#ffffff',{from:a});T('txt'+i,220,360+i*170,1450,130,['Identify the request','Verify its conditions','Permit only what matches'][i],54,ink,{from:a,z:1,align:'left'});for(let id of ['row'+i,'txt'+i])rise(S,id,a,a+14,D);}
});
shot('A035-pull-back',165,({D,B,H,R,O,T,S})=>{
 B('#1b3037');H('35 / PULL BACK ISOLATION','The environment grows; the subject shrinks.','#d9e8e1');
 for(let r=0;r<5;r++)for(let c=0;c<9;c++){if(r===2&&c===4)continue;R('block'+r+'-'+c,90+c*195,175+r*155,145,115,'#2e454b');}
 O('subject',900,480,120,gold,{z:3});T('caption',300,910,1320,90,'ONE NODE / MANY DEPENDENCIES',41,'#d9e8e1',{screenSpace:true});
 S('@camera',f=>cam(mix(5,1,smooth(p(f,12,119)))),2,[12,119]);
});
shot('A036-score-slam',135,({D,B,H,T,S,V,A,P})=>{
 B('#efe5d3');H('36 / SCORE SLAM','A number lands with weight.');
 T('score',240,260,1440,530,'100',340,red,{padding:0});S('score',f=>({y:-900*(1-out(p(f,22,34))),scale:1+.13*Math.sin(Math.PI*p(f,34,48)),opacity:f<22?0:1}),1,[22,34,48],0,120);
 V('ring','shockwave',34,52,{color:red,x:960,y:540,radius:700,opacity:.45,count:1});A('hit','accent',34,39,.4);
 T('caption',400,805,1120,110,'CHECKS COMPLETED',55,ink,{from:46});
});
shot('A037-timeline-travel',150,({D,B,H,T,R,P,S})=>{
 B(paper);H('37 / TIMELINE TRAVEL','Travel across a sequence of milestones.');
 P('axis',[[180,650],[3580,650]],teal,8);for(let i=0;i<6;i++){let x=350+i*620,a=Math.min(100,i*18);R('tick'+i,x,620,7,65,teal);T('year'+i,x-160,710,320,90,'STEP '+(i+1),45,ink);R('card'+i,x-190,310,380,230,'#ffffff',{from:a});T('cardT'+i,x-190,310,380,230,['START','COLLECT','FILTER','VERIFY','REVIEW','FINISH'][i],46,ink,{from:a,z:1});for(let id of ['card'+i,'cardT'+i])rise(S,id,a,a+12,D,60);}
 S('@camera',f=>({x:-2490*smooth(p(f,12,112)),y:0,scale:1}),2,[12,112]);
});
shot('A038-stroke-build',165,({D,B,H,P,T})=>{
 B('#193238');H('38 / STROKE SEGMENT BUILD','Fragments resolve into a legible word.','#dcebe4');
 const lines=[[[480,740],[640,350]],[[640,350],[800,740]],[[550,575],[730,575]],[[880,350],[880,740]],[[880,350],[1130,350]],[[880,545],[1080,545]],[[880,740],[1130,740]],[[1240,350],[1440,350]],[[1340,350],[1340,740]]];
 const seg=[];for(let [a,b] of lines)for(let j=0;j<3;j++)seg.push([[mix(a[0],b[0],j/3),mix(a[1],b[1],j/3)],[mix(a[0],b[0],(j+1)/3),mix(a[1],b[1],(j+1)/3)]]);
 seg.sort((a,b)=>seed(a[0][0]+a[0][1])-seed(b[0][0]+b[0][1]));seg.forEach((pts,i)=>{let a=10+i*3;P('stroke'+i,pts,'#dcebe4',22,a,D,[a,a+7]);});T('caption',400,860,1120,90,'ASSEMBLED',54,gold,{from:100});
});
shot('A039-flash-cut',100,({D,B,H,R,T,V,A})=>{
 B(paper);H('39 / FLASH CUT','A flash joins two related compositions.');
 R('a',220,260,1480,570,teal,{to:48});T('at',220,260,1480,570,'BEFORE',130,'#ffffff',{to:48,z:1});R('b',220,260,1480,570,blue,{from:48});T('bt',220,260,1480,570,'AFTER',130,'#ffffff',{from:48,z:1});V('flash','flash',48,53,{color:'#ffffff',opacity:.82});A('cut','accent',48,53,.25);
});

// Five art-direction studies. Same three-step fictional access-control example.
shot('S001-blueprint',150,({D,B,R,T,P,O,H})=>{
 B('#173a6e');H('ACCESS CONTROL / ENGINEERING STUDY','FIG. 01 — functional diagram, not a real system','#e8f1fa');
 frame(R,'border',68,170,1784,850,'#a9c6e8');for(let i=0;i<3;i++){let x=270+i*560,a=12+i*24;P('box'+i,[[x,365],[x+350,365],[x+350,650],[x,650],[x,365]],'#e8f1fa',5,a,D,[a,a+20]);T('name'+i,x,430,350,130,['RECEIVE','INSPECT','ALLOW'][i],48,'#e8f1fa',{from:a+20});if(i<2)P('link'+i,[[x+350,510],[x+560,510]],'#a9c6e8',4,a+20,D,[a+20,a+30]);for(let j=0;j<5;j++)P('hatch'+i+'-'+j,[[x+12+j*20,638],[x+32+j*20,618]],'#a9c6e8',2,a+20,D);}
 T('fig',1200,850,550,110,'REV 01 / CONCEPT',34,'#f4c542',{from:85});P('center',[[150,510],[1770,510]],'#5b83b8',2,0,D,[0,10],{z:-1});
});
shot('S002-halftone-comic',150,({D,B,R,T,O,P,G,S,A})=>{
 B('#f5eedc');const cols=['#00a3e0','#ffd400','#e5287b'];for(let i=0;i<3;i++){let x=72+i*600,a=8+i*24;R('panel'+i,x,180,565,730,cols[i],{from:a,shape:{kind:'rect',fill:cols[i],stroke:'#1a1a1a',strokeWidth:8}});for(let r=0;r<10;r++)for(let c=0;c<8;c++)O('dot'+i+'-'+r+'-'+c,x+25+c*30,210+r*30,8+(r%3)*3,'#1a1a1a',{from:a,opacity:.35});T('caption'+i,x+20,205,525,105,['01  RECEIVE','02  INSPECT','03  ALLOW'][i],48,'#1a1a1a',{from:a,z:2,background:'#f5eedc'});G('hero'+i,x+95,430,375,320,{from:a});R('obj'+i,0,0,375,260,'#f5eedc',{from:a,parentId:'hero'+i,z:3,shape:{kind:'rect',fill:'#f5eedc',stroke:'#1a1a1a',strokeWidth:10}});T('objT'+i,0,0,375,260,['IN','?','OK'][i],125,'#1a1a1a',{from:a,parentId:'hero'+i,z:4});S('hero'+i,f=>({scale: .75+.25*out(p(Math.floor(f/2)*2,a,a+12))}),2,[a+12],a,D);A('hit'+i,'accent',a,a+5,.3);}
 T('title',70,28,1780,110,'ACCESS CONTROL!',96,'#1a1a1a',{align:'left'});T('bam',1220,735,570,200,'BAM!',104,'#1a1a1a',{from:65,z:8,background:'#ffd400'});
});
shot('S003-paper-dossier',150,({D,B,R,T,G,S,P,A})=>{
 B('#554035');R('sheet',180,75,1560,930,'#eee5d1',{shape:{kind:'rect',fill:'#eee5d1',radius:.015}});T('title',260,125,1400,100,'ACCESS CONTROL / FIELD NOTES',61,'#352e29',{align:'left'});T('note',260,225,1400,65,'FICTIONAL TRAINING DIAGRAM — NOT ARCHIVAL EVIDENCE',29,'#6f6254',{align:'left'});
 for(let i=0;i<3;i++){let x=300+i*490,a=12+i*24,id='note'+i;G(id,x,375,420,350,{from:a});R(id+'shadow',10,16,420,350,'#b3a58f',{from:a,parentId:id});R(id+'paper',0,0,420,350,'#faf6ea',{from:a,parentId:id,z:1});T(id+'label',20,35,380,100,['RECEIVE','INSPECT','ALLOW'][i],48,'#352e29',{from:a,parentId:id,z:2});for(let j=0;j<3;j++)R(id+'line'+j,45,170+j*38,300-j*25,8,'#9b9184',{from:a,parentId:id,z:2});S(id,f=>({y:-180*(1-out(p(f,a,a+20))),rotation:(i-1)*2+6*(1-out(p(f,a,a+20))),opacity:out(p(f,a,a+8))}),2,[a+20],a,D);A('drop'+i,'erase',a+19,a+24,.15);}
 P('mark',[[800,730],[885,757],[1035,715]],'#aa3934',9,95,D,[95,110],{z:5});T('review',1100,825,520,85,'CHECKED',50,'#aa3934',{from:110,z:5});
});
shot('S004-editorial-data',180,({D,B,R,T,P,O,S})=>{
 B('#faf8f3');T('headline',150,65,1620,140,'Most illustrative requests pass the check',66,'#1f1d1a',{align:'left'});T('sub',150,210,1620,70,'Example flow / 100 fictional requests',35,'#6b655c',{align:'left'});
 const values=[100,80,60],labels=['Received','Inspected','Allowed'];for(let i=0;i<3;i++){let y=340+i*175,a=12+i*24;T('name'+i,150,y,360,100,labels[i],43,'#1f1d1a',{align:'left'});R('bar'+i,525,y+12,values[i]*10,76,i===2?'#b8312f':'#a9a39a',{from:a});S('bar'+i,f=>({scaleX:Math.max(.05,smooth(p(f,a,a+22))),x:-values[i]*5*(1-smooth(p(f,a,a+22)))}),2,[a+22],a,D);T('value'+i,540+values[i]*10,y,240,100,String(values[i]),48,i===2?'#b8312f':'#1f1d1a',{from:a+22,align:'left'});}
 P('base',[[525,315],[525,855]],'#d9d4ca',3);T('source',150,950,1620,55,'Source: ORPHEUS synthetic example. Counts are not measured data.',28,'#6b655c',{align:'left'});
});
shot('S005-pixel-16bit',150,({D,B,R,T,G,K,A})=>{
 B('#2c2a5e');for(let i=0;i<6;i++)R('sky'+i,0,i*108,1920,108,['#2c2a5e','#4b3478','#7b3f7e','#b94f6e','#e27659','#f5a953'][i]);R('land',0,648,1920,432,'#1f4a55');R('grass',0,762,1920,72,'#5dbb5e');
 for(let i=0;i<3;i++){let x=300+i*600;R('gate'+i,x,390,180,270,'#0b0a1c');R('inside'+i,x+24,414,132,246,'#6a6aa6');T('label'+i,x-120,300,420,84,['RECEIVE','INSPECT','ALLOW'][i],42,'#fff6da',{padding:0});}
 G('hero',168,636,96,126);const pix=['00111000','01111100','01222100','01111100','00333000','03333300','03333300','00333000','00404000','00404000'];const colors=['none','#0b0a1c','#f6c9a0','#3e6ad6','#fff6da'];pix.forEach((row,y)=>[...row].forEach((v,x)=>{if(+v)R('pixel'+x+'-'+y,x*12,y*12,12,12,colors[+v],{parentId:'hero',shape:{kind:'rect',fill:colors[+v]},z:4});}));
 const keys=[];for(let f=0;f<120;f+=3){keys.push({f,x:12*Math.round(105*p(f,0,115)),y:f%6===0?0:-12,ease:'hold'});}keys.push({f:149,x:1260,y:0});K('hero',keys);
 R('window',150,864,1620,150,'#1c1a3e',{shape:{kind:'rect',fill:'#1c1a3e',stroke:'#fff6da',strokeWidth:6},z:8});for(let i=0;i<3;i++)T('dialog'+i,200,880,1520,115,['REQUEST RECEIVED','CHECKING POLICY...','ACCESS GRANTED'][i],54,'#fff6da',{from:i*48,to:i===2?D:(i+1)*48,z:9,align:'left'});A('win','accent',96,101,.25);
});
function wav(seconds,fn){const rate=48000,n=Math.round(seconds*rate),b=Buffer.alloc(44+2*n);b.write('RIFF',0);b.writeUInt32LE(36+2*n,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(clamp((fn(i/rate)+1)/2)*65534-32767),44+2*i);return b;}
await mkdir(OUT,{recursive:true});await mkdir(PUB,{recursive:true});
await writeFile(PUB+'/silence.wav',wav(1/30,()=>0));
for(const [name,hz] of [['key',1500],['erase',650],['accent',950]])await writeFile(PUB+'/'+name+'.wav',wav(5/30,t=>.65*Math.exp(-45*t)*Math.sin(2*Math.PI*hz*t)));
const report=[];
for(const x of fixtures){
 const stage=compileStage(x.plan,x.legacy,manifest);let states=0,paths=0;
 for(let f=0;f<x.D;f++){const graph=graphAt(stage.layers,stage.effects,stage.motionTracks??[],f);for(const l of visibleLayers(stage,f)){if(l.type==='path'){const v=graph.path(l.id);if(!Number.isFinite(v.length)||v.visible<0||v.visible>1)throw Error('path '+l.id);paths++;}else{const v=graph.state(l.id);if(!v.matrix.every(Number.isFinite)||!Number.isFinite(v.opacity))throw Error('state '+l.id);states++;}}}
 for(const t of stage.audioTracks)t.renderSrc='ascension003/'+t.asset+'.wav';
 await writeFile(OUT+'/'+x.id+'.json',JSON.stringify(stage,null,2));report.push({id:x.id,status:'PASS',frames:stage.durationInFrames,layers:stage.layers.length,tracks:stage.motionTracks?.length??0,states,paths,audio:stage.audioTracks.length});console.log(JSON.stringify(report.at(-1)));
}
await writeFile(OUT+'/report.json',JSON.stringify(report,null,2));
