// ASCENSION JAPANESE REEL 001 / STYLE REEL 001 — original geometric research fixtures.
// No engine changes or upstream media. Run from the repository root.
import {mkdir,writeFile} from 'node:fs/promises';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {motionAt} from '../src/keyframes.mjs';
import {graphAt,pathGeometry,samplePath} from '../src/graph.mjs';

const OUT='out/ascension-jp-001', PUB='public/ascensionjp';
const clamp=x=>Math.max(0,Math.min(1,x)), p=(f,a,b)=>clamp((f-a)/(b-a)), smooth=x=>x*x*(3-2*x), out=x=>1-(1-x)**3, mix=(a,b,t)=>a+(b-a)*t;
const manifest={version:1,actors:[],assets:['key','erase','accent'].map(id=>({id,kind:'sfx',path:'ascensionjp/'+id+'.wav',source:'ORPHEUS original synthetic fixture',license:'original fixture',credit:'ORPHEUS'}))};
const fixtures=[];
function shot(id,D,build){
 const layers=[],motionTracks=[],visualEffects=[],audio=[];
 const L=(id,type,x,y,width,height,extra={})=>{layers.push({id,type,x,y,width,height,from:0,to:D,...extra});return id};
 const R=(id,x,y,w,h,fill,extra={})=>L(id,'shape',x,y,w,h,{shape:{kind:'rect',fill,radius:.03},...extra});
 const O=(id,x,y,w,fill,extra={})=>L(id,'shape',x,y,w,w,{shape:{kind:'ellipse',fill},...extra});
 const T=(id,x,y,w,h,text,fontSize,color,extra={})=>L(id,'text',x,y,w,h,{text,fontSize,color,fontPreset:'sans',padding:0,...extra});
 const G=(id,x,y,w,h,extra={})=>L(id,'group',x,y,w,h,extra);
 const P=(id,points,stroke,strokeWidth,from=0,to=D,draw,extra={})=>L(id,'path',0,0,1920,1080,{from,to,path:{kind:'polyline',points:points.map(([x,y])=>({x,y})),stroke,strokeWidth,...(draw?{draw:{from:draw[0],to:draw[1]}}:{})},...extra});
 const K=(target,keys,from=0,to=D,pivot)=>{let end=to-from-1;if(end<1)throw Error('short track '+target);let a=[...keys].sort((x,y)=>x.f-y.f);if(a[0].f!==from||a.at(-1).f!==to-1)throw Error('track endpoints '+target);motionTracks.push({target,from,to,...(pivot?{pivot}:{}),keyframes:a.map(({f,...v})=>({at:(f-from)/end,ease:'linear',...v}))})};
 const S=(target,fn,step=2,extra=[],from=0,to=D)=>{const frames=[...new Set([from,to-1,...Array.from({length:Math.ceil((to-from)/step)},(_,i)=>from+i*step),...extra])].filter(f=>f>=from&&f<to).sort((a,b)=>a-b);K(target,frames.map(f=>({f,...fn(f)})),from,to)};
 const V=(id,type,from,to,extra={})=>visualEffects.push({id,type,from,to,...extra});
 const A=(id,asset,from,to,gain=.25)=>audio.push({id,asset,from,to,gain});
 const B=color=>L('background','solid',0,0,1920,1080,{color,z:-100,screenSpace:true});
 const H=(title,sub,color='#263b40')=>{T('heading',72,34,1776,76,title,46,color,{screenSpace:true,z:100,align:'left',padding:0});T('subheading',72,108,1776,46,sub,25,color,{screenSpace:true,z:100,align:'left',padding:0,fontWeight:400})};
 build({D,L,R,O,T,G,P,K,S,V,A,B,H});
 fixtures.push({id,D,plan:{version:1,speech:[{line:0,gain:0,gapAfterFrames:D-1}],layers,motionTracks,visualEffects,audio},legacy:{scenes:[{speaker:'a',text:'silent research fixture',audioFrames:1,mouth:[0],audio:'ascensionjp/silence.wav'}]}});
}


const ink='#25383d',paper='#f4efe5',teal='#306e62',red='#b74e3d',gold='#e5b04b';
const cam=(scale,cx=960,cy=540)=>({scale,x:960-cx*scale,y:540-cy*scale});
const title=(T,s,col=ink)=>T('heading',90,40,1740,115,s,58,col,{align:'left',screenSpace:true,z:100});
const box=(R,id,x,y,w,h,c,extra={})=>R(id,x,y,w,h,c,{shape:{kind:'rect',fill:c,stroke:ink,strokeWidth:5,radius:.035},...extra});
const appear=(S,id,a,b,D)=>S(id,f=>({opacity:out(p(f,a,b)),y:30*(1-out(p(f,a,b)))}),2,[b],a,D);
shot('J001-marker',90,({D,B,T,P,A})=>{
 B(paper);title(T,'重要語の強調');T('prefix',210,350,630,170,'本当に',125,ink,{align:'left'});T('key',840,350,560,170,'確認',125,red,{align:'left',fontPreset:'keifont'});T('suffix',1400,350,320,170,'した？',90,ink,{align:'left'});P('marker',[[840,518],[900,515],[990,510],[1090,513]],gold,23,24,D,[24,36]);A('stroke','accent',24,29,.2);
});
shot('J002-list',150,({D,B,T,R,G,K})=>{
 B(paper);title(T,'最初に確認すること');['送信先','送信した内容','送信した時刻'].forEach((v,i)=>{let a=10+i*21,id='row'+i;G(id,250,220+i*230,1420,170,{from:a});R(id+'bg',0,0,1420,170,'#ffffff',{from:a,parentId:id,z:1});T(id+'no',35,0,160,170,String(i+1),88,teal,{from:a,parentId:id,z:2});T(id+'text',220,0,1160,170,v,70,ink,{from:a,parentId:id,z:2,align:'left'});K(id,[{f:a,y:60,scale:.9,opacity:0,ease:'easeOut'},{f:a+18,y:-4,scale:1.015,opacity:1,ease:'smooth'},{f:a+24,y:0,scale:1,opacity:1,ease:'hold'},{f:D-1,y:0,scale:1,opacity:1}],a,D);});
});
shot('J003-jump-cut',135,({D,B,T,R,K})=>{
 B('#dbe4e2');title(T,'送信先を見落としていないか');for(let i=0;i<3;i++){let x=240+i*500;R('file'+i,x,310,440,380,i===1?'#f6d8d1':'#ffffff');T('label'+i,x,360,440,160,['社内','社外','社内'][i],92,i===1?red:ink,{z:1});T('address'+i,x,530,440,100,i===1?'要確認':'確認済み',45,ink,{z:1});}K('@camera',[{f:0,...cam(1),ease:'hold'},{f:42,...cam(1.5,960,500),ease:'hold'},{f:76,...cam(2.1,960,480),ease:'hold'},{f:134,...cam(2.1,960,480)}]);
});
shot('J004-title-demote',125,({D,B,T,R,S})=>{
 B(paper);T('hero',160,350,1600,230,'結論',170,ink,{fontPreset:'keifont'});S('hero',f=>{let q=smooth(p(f,28,60));return{scale:mix(1,.34,q),x:-655*q,y:-330*q}},2,[28,60]);
 ['確証を待たない','自分で隠さない','社内ルールに従う'].forEach((v,i)=>{let a=60+i*10;R('panel'+i,170,300+i*205,1580,160,'#ffffff',{from:a});T('item'+i,230,300+i*205,1460,160,v,66,ink,{from:a,z:1,align:'left'});appear(S,'panel'+i,a,a+15,D);appear(S,'item'+i,a,a+15,D);});
});
shot('J005-retype',150,({D,B,T,R,K,A})=>{
 B('#182d35');title(T,'思い込みを訂正する','#e7eee8');const wrong=[...'もう安全'],right=[...'まだ未確認'],x=370,y=390,cell=180,start=10,typed=34,pause=54,erase=70,restart=74;
 wrong.forEach((v,i)=>{let a=start+i*6,b=pause+(wrong.length-i)*4;T('wrong'+i,x+i*cell,y,cell,200,v,135,'#d9e4df',{from:a,to:b});A('key'+i,'key',a,a+3,.2);A('del'+i,'erase',b-1,b+2,.15);});
 right.forEach((v,i)=>{let a=restart+i*4;T('right'+i,x+i*cell,y,cell,200,v,135,'#efb755',{from:a,fontPreset:'keifont'});A('new'+i,'key',a,a+3,.2);});
 R('cursor',x,y+20,9,160,'#efb755',{to:110,z:5});const k=[];for(let f=0;f<110;f++){let n=f<typed?Math.max(0,Math.min(4,Math.floor((f-start)/6)+1)):f<pause?4:f<restart?Math.max(0,4-Math.floor((f-pause)/4)):Math.min(5,Math.floor((f-restart)/4)+1);let opacity=f<start?0:f>=typed&&f<pause||f>=94?Math.floor(f/4)%2:1;k.push({f,x:n*cell,opacity,ease:'hold'});}K('cursor',k.filter((v,i)=>i===0||i===k.length-1||v.x!==k[i-1].x||v.opacity!==k[i-1].opacity),0,110);
});
shot('J006-scan',150,({D,B,T,R,G,S,A})=>{
 B('#e5eae5');title(T,'資料の注目箇所');R('sheet',260,190,1400,760,'#ffffff');const names=['送信元','送信先','添付ファイル'];
 for(let i=0;i<3;i++){let y=280+i*200,a=Math.round(15+(y+130-190)/760*80);R('line'+i,360,y,1200,130,'#e9efeb');T('text'+i,390,y,700,130,names[i],65,ink,{align:'left'});G('bracket'+i,350,y-10,1220,150,{from:a});for(let j=0;j<4;j++){let x=j%2?1210:0,yy=j>=2?140:0;R('v'+i+j,x,j>=2?105:0,10,45,red,{from:a,parentId:'bracket'+i,z:3});R('h'+i+j,j%2?1170:0,yy,50,10,red,{from:a,parentId:'bracket'+i,z:3});}S('bracket'+i,f=>({scale:1+.10*(1-out(p(f,a,a+12))),opacity:out(p(f,a,a+6))}),2,[a+12],a,D);T('ok'+i,1120,y,400,130,'要確認',48,red,{from:a+5,z:4});A('tick'+i,'key',a,a+3,.15);}
 R('scanner',260,190,1400,5,teal,{from:15,to:96,z:6});S('scanner',f=>({y:760*p(f,15,95)}),2,[95],15,96);
});
shot('J007-comparison',150,({D,B,T,R,S})=>{
 B(paper);title(T,'対策前と対策後');const x=180,y=250,w=1560,h=570;R('old',x,y,w,h,'#e7c7c2');
 // Column-aligned geometric reveal: exact boundary for the background and rows,
 // no claim of general image/video masking. Same logical items on both sides.
 R('afterbg',x,y,w,h,'#c8e0d4');const q=f=>f<16?.08:f<30?mix(.08,.76,out(p(f,16,30))):f<42?mix(.76,.7,smooth(p(f,30,42))):f<65?.7:mix(.7,.4,smooth(p(f,65,108)));
 const keys=[0,16,30,42,65,108,149];S('afterbg',f=>({scaleX:q(f),x:-w*(1-q(f))/2}),2,keys,0,D); // set left-edge pivot below
 // afterbg scales around center by default; translate to keep left edge fixed.
 // Correct the track using the same analytic center offset.
 // Rebuild it with an independent translation; last track is updated at build boundary.
 for(let i=0;i<8;i++){let xx=x+70+i*180;R('olditem'+i,xx,y+185,120,160,'#aa6257',{z:2});T('oldmark'+i,xx,y+185,120,160,'×',90,'#ffffff',{z:3});let a=0;for(let f=0;f<D;f++){let on=(xx+120-x)/w<=q(f);if(f===0)a=on?0:-1;if(on&&a<0)a=f;if(!on&&a>=0){R('new'+i+'-'+a,xx,y+185,120,160,teal,{from:a,to:f,z:4});T('mark'+i+'-'+a,xx,y+185,120,160,'○',90,'#ffffff',{from:a,to:f,z:5});a=-1;}if(f===D-1&&a>=0){R('new'+i+'-'+a,xx,y+185,120,160,teal,{from:a,z:4});T('mark'+i+'-'+a,xx,y+185,120,160,'○',90,'#ffffff',{from:a,z:5});}}}
 // separator is the right edge of the moving reveal.
 R('separator',x,y-15,9,h+30,ink,{z:7});S('separator',f=>({x:w*q(f)}),2,keys);
 T('afterLabel',180,845,760,100,'対策後',65,teal);T('beforeLabel',980,845,760,100,'対策前',65,red);
});
shot('J008-unit-dots',150,({D,B,T,O,K})=>{
 B(paper);title(T,'100件のうち70件');for(let i=0;i<100;i++){let x=460+i%10*100,y=230+Math.floor(i/10)*59;O('dot'+i,x,y,35,i<70?teal:'#b9c4be');let tx=i<70?220+(i%10)*74:1250+((i-70)%6)*74,ty=i<70?280+Math.floor(i/10)*65:340+Math.floor((i-70)/6)*65,a=22+i%8;K('dot'+i,[{f:0,x:0,y:0,ease:'hold'},{f:a,x:0,y:0,ease:'smooth'},{f:70+i%8,x:tx-x,y:ty-y,ease:'hold'},{f:D-1,x:tx-x,y:ty-y}]);}T('yes',180,835,800,100,'70件：確認済み',65,teal,{from:80});T('no',1100,835,640,100,'30件：未確認',60,ink,{from:80});T('sample',100,980,1720,55,'説明用の仮の件数',27,ink);
});
shot('J009-trace',132,({D,B,T,R,O,P,S,A})=>{
 B(paper);title(T,'図解の注目範囲');let pts=[[390,270],[1530,270],[1530,800],[390,800],[390,270]];P('outline',pts,teal,9,10,D,[10,50],{z:3});let g=pathGeometry(pts.map(([x,y])=>({x,y})),'polyline');O('pen',382,262,16,red,{from:10,to:50,z:5});S('pen',f=>{let q=samplePath(g,p(f,10,49));return{x:q.x-390,y:q.y-270}},1,[49],10,50);R('document',410,290,1100,490,'#ffffff',{from:50});T('label',440,400,1040,200,'添付ファイル',96,ink,{from:50,z:4});P('mark',[[680,640],[960,638],[1230,634]],red,14,72,D,[72,88],{z:4});A('done','accent',50,55,.24);
});
shot('J010-comic-impact',120,({D,B,T,P,R,S,V,A})=>{
 B('#f5e9cc');title(T,'漫画風リアクション');for(let i=0;i<26;i++){let a=2*Math.PI*i/26,r1=520+(i%3)*25,r2=1100;P('ray'+i,[[960+Math.cos(a)*r1,530+Math.sin(a)*r1],[960+Math.cos(a)*r2,530+Math.sin(a)*r2]],ink,7,25,D,undefined,{z:1});}
 T('impact',180,290,1560,420,'なんでそうなるのだ！？',105,red,{fontPreset:'roundedBlack',z:5});S('impact',f=>({scale:1+.16*Math.sin(Math.PI*p(f,25,40)),opacity:f<25?0:1}),1,[25,40],0,D);V('hit','flash',25,28,{color:'#ffffff',opacity:.5});A('bang','accent',25,30,.4);
});

// Five compositions with the same question, object and answer. No change to semantic roles.
const stages=['誰に','何を','どこまで'],answers=['利用者','対象の情報','許可する操作'];
shot('S001-security-editorial',180,({D,B,T,R,P,S})=>{
 B('#faf8f3');title(T,'アクセス制御は、許可の範囲を決める仕組み');T('lead',90,150,1740,90,'判断のために必要な三つの条件',48,'#6b655c',{align:'left'});
 for(let i=0;i<3;i++){let y=300+i*210,a=12+i*24;T('q'+i,150,y,480,150,stages[i],75,ink,{from:a,align:'left'});P('rule'+i,[[650,y+75],[780,y+75]],red,5,a,D,[a,a+14]);T('answer'+i,820,y,950,150,answers[i],65,i===2?red:ink,{from:a+14,align:'left'});}
});
shot('S002-documentary-clean',180,({D,B,T,R,O,P,S})=>{
 B('#e6ece9');title(T,'アクセス制御の仕組み');for(let i=0;i<3;i++){let x=170+i*560,a=8+i*24;O('circle'+i,x+120,265,280,'#ffffff',{from:a});T('q'+i,x,300,520,200,stages[i],83,teal,{from:a,z:1});T('a'+i,x,600,520,135,answers[i],58,ink,{from:a+16});if(i<2)P('arrow'+i,[[x+420,405],[x+560,405]],teal,8,a+14,D,[a+14,a+26],{z:0});appear(S,'circle'+i,a,a+14,D);}
 T('end',150,865,1620,115,'条件に合った操作だけを許可する',62,teal,{from:90});
});
shot('S003-comic-light',180,({D,B,T,R,O,G,S,A})=>{
 B('#f5eedc');T('heading',75,30,1770,130,'アクセス制御って何？',92,ink,{fontPreset:'keifont',align:'left'});for(let i=0;i<3;i++){let x=70+i*600,a=10+i*25,col=['#6cc5dd','#ffdb5a','#ee8ca8'][i];box(R,'panel'+i,x,200,565,670,col,{from:a,shape:{kind:'rect',fill:col,stroke:'#1a1a1a',strokeWidth:8}});for(let r=0;r<8;r++)for(let c=0;c<6;c++)O('dot'+i+'-'+r+'-'+c,x+20+c*26,230+r*25,8,'#1a1a1a',{from:a,opacity:.28});T('q'+i,x+20,280,525,160,stages[i]+'？',88,'#1a1a1a',{from:a,fontPreset:'roundedBlack',z:3});R('bubble'+i,x+30,510,505,230,'#ffffff',{from:a+12,z:2,shape:{kind:'rect',fill:'#ffffff',stroke:'#1a1a1a',strokeWidth:7,radius:.08}});T('answer'+i,x+45,510,475,230,answers[i],61,ink,{from:a+12,z:3,fontPreset:'keifont'});A('pop'+i,'accent',a,a+5,.23);}
 T('end',200,900,1520,120,'条件に合えば通ってよし！',65,red,{from:100,fontPreset:'roundedBlack'});
});
shot('S004-horror-lowkey',180,({D,B,T,R,P,O,S})=>{
 B('#141d24');T('heading',90,70,1740,140,'そのアクセス、本当に許可されている？',80,'#e9eeec',{align:'left'});R('gate',710,290,500,530,'#28313a',{shape:{kind:'rect',fill:'#28313a',stroke:'#50616a',strokeWidth:5}});R('gap',945,300,30,510,'#b74e3d');const xy=[[170,300],[1360,300],[170,650]];for(let i=0;i<3;i++){let [x,y]=xy[i],a=20+i*26;T('q'+i,x,y,390,85,stages[i],62,'#e9eeec',{from:a,align:'left'});T('a'+i,x,y+90,430,95,answers[i],48,'#a5b3b4',{from:a+12,align:'left'});P('link'+i,[[i===1?x:x+430,y+110],[i===1?1210:710,y+110]],'#af5950',4,a+12,D,[a+12,a+24]);}T('result',720,835,480,130,'許可を確認',72,'#d7a09a',{from:110});S('gap',f=>({opacity:.5+.5*smooth(p(f,95,110))}),2,[95,110]);
});
shot('S005-retro-game-jp',180,({D,B,T,R,G,K,A})=>{
 B('#2c2a5e');for(let i=0;i<6;i++)R('sky'+i,0,i*108,1920,108,['#2c2a5e','#4b3478','#7b3f7e','#b94f6e','#e27659','#f5a953'][i]);R('land',0,648,1920,432,'#1f4a55');R('grass',0,742,1920,70,'#5dbb5e');
 for(let i=0;i<3;i++){let x=300+i*600;R('gate'+i,x,330,180,330,'#0b0a1c');R('inside'+i,x+24,354,132,306,'#6a6aa6');T('label'+i,x-100,210,380,110,stages[i],67,'#fff6da');T('answer'+i,x-100,680,380,80,answers[i],40,'#fff6da');}
 G('hero',96,624,96,120);let pix=['00111000','01111100','01222100','01111100','00333000','03333300','03333300','00333000','00404000','00404000'],colors=['none','#0b0a1c','#f6c9a0','#3e6ad6','#fff6da'];pix.forEach((r,y)=>[...r].forEach((v,x)=>{if(+v)R('px'+x+'-'+y,x*12,y*12,12,12,colors[+v],{parentId:'hero',shape:{kind:'rect',fill:colors[+v]},z:4});}));
 const keys=[];for(let f=0;f<144;f+=3)keys.push({f,x:12*Math.round(110*p(f,0,140)),y:f%6===0?0:-12,ease:'hold'});keys.push({f:D-1,x:1320,y:0});K('hero',keys);R('window',100,850,1720,170,'#1c1a3e',{shape:{kind:'rect',fill:'#1c1a3e',stroke:'#fff6da',strokeWidth:6},z:8});for(let i=0;i<3;i++)T('dialog'+i,150,860,1620,150,['利用者を確認した！','対象の情報を確認した！','許可された操作だけ実行！'][i],61,'#fff6da',{from:i*60,to:(i+1)*60,z:9,align:'left'});A('win','accent',120,125,.24);
});
function wav(seconds,fn){const rate=48000,n=Math.round(seconds*rate),b=Buffer.alloc(44+2*n);b.write('RIFF',0);b.writeUInt32LE(36+2*n,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(clamp((fn(i/rate)+1)/2)*65534-32767),44+2*i);return b;}
await mkdir(OUT,{recursive:true});await mkdir(PUB,{recursive:true});
await writeFile(PUB+'/silence.wav',wav(1/30,()=>0));
for(const [name,hz] of [['key',1500],['erase',650],['accent',950]])await writeFile(PUB+'/'+name+'.wav',wav(5/30,t=>.65*Math.exp(-45*t)*Math.sin(2*Math.PI*hz*t)));
const report=[];
for(const x of fixtures){
 const stage=compileStage(x.plan,x.legacy,manifest);let states=0,paths=0;
 for(let f=0;f<x.D;f++){const graph=graphAt(stage.layers,stage.effects,stage.motionTracks??[],f);for(const l of visibleLayers(stage,f)){if(l.type==='path'){const v=graph.path(l.id);if(!Number.isFinite(v.length)||v.visible<0||v.visible>1)throw Error('path '+l.id);paths++;}else{const v=graph.state(l.id);if(!v.matrix.every(Number.isFinite)||!Number.isFinite(v.opacity))throw Error('state '+l.id);states++;}}}
 for(const t of stage.audioTracks)t.renderSrc='ascensionjp/'+t.asset+'.wav';
 await writeFile(OUT+'/'+x.id+'.json',JSON.stringify(stage,null,2));report.push({id:x.id,status:'PASS',frames:stage.durationInFrames,layers:stage.layers.length,tracks:stage.motionTracks?.length??0,states,paths,audio:stage.audioTracks.length});console.log(JSON.stringify(report.at(-1)));
}
await writeFile(OUT+'/report.json',JSON.stringify(report,null,2));
