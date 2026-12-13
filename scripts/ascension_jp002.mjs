// ASCENSION JAPANESE REEL 002 / STYLE REEL 002 — original geometric research fixtures.
// No engine changes or upstream media. Run from the repository root.
import {mkdir,writeFile} from 'node:fs/promises';
import {iconAsset,iconAssets,preparePictograms} from './ascension_pictograms.mjs';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {motionAt} from '../src/keyframes.mjs';
import {graphAt,pathGeometry,samplePath} from '../src/graph.mjs';

const OUT='out/ascension-jp-002', PUB='public/ascensionjp2';
const clamp=x=>Math.max(0,Math.min(1,x)), p=(f,a,b)=>clamp((f-a)/(b-a)), smooth=x=>x*x*(3-2*x), out=x=>1-(1-x)**3, mix=(a,b,t)=>a+(b-a)*t;
const manifest={version:1,actors:[],assets:[...iconAssets,...['key','erase','accent'].map(id=>({id,kind:'sfx',path:'ascensionjp2/'+id+'.wav',source:'ORPHEUS original synthetic fixture',license:'original fixture',credit:'ORPHEUS'}))]};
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
 fixtures.push({id,D,plan:{version:1,speech:[{line:0,gain:0,gapAfterFrames:D-1}],layers,motionTracks,visualEffects,audio},legacy:{scenes:[{speaker:'a',text:'silent research fixture',audioFrames:1,mouth:[0],audio:'ascensionjp2/silence.wav'}]}});
}



const ink='#25383d',paper='#f4efe5',teal='#306e62',red='#b74e3d',gold='#e5b04b',navy='#162d35',pale='#dce8e0';
const heading=(T,s,col=ink)=>T('heading',90,35,1740,125,s,58,col,{align:'left',screenSpace:true,z:100});
const I=(L,id,name,x,y,d,tone='ink',extra={})=>L(id,'image',x,y,d,d,{asset:iconAsset(name,tone),...extra});
const rect=(R,id,x,y,w,h,c,stroke,extra={})=>R(id,x,y,w,h,c,{shape:{kind:'rect',fill:c,stroke,strokeWidth:5,radius:.02},...extra});
const easein=q=>q*q*q;
shot('A014-cloner-depth',138,({D,B,T,R,L,G,S,A})=>{
 B(navy);heading(T,'ひとつの資料、複数のコピー',pale);
 for(let i=7;i>=0;i--){let id='card'+i,a=i===0?0:15+i*3;G(id,690,300,540,480,{from:a});rect(R,id+'bg',0,0,540,480,i===0?'#f4efe5':'#27474d','#91b6a9',{from:a,parentId:id,z:20-i*2});I(L,id+'file','file',160,100,220,i===0?'ink':'white',{from:a,parentId:id,z:21-i*2});if(i===0)T(id+'text',30,345,480,85,'資料',60,ink,{parentId:id,z:21});
 S(id,f=>{let q=out(p(f,a,a+22))*(1-easein(p(f,85,99)));return{x:-72*i*q,y:-24*i*q,scale:1-.075*i*q,opacity:i===0?1:Math.max(0,(1-.087*i)*(1-p(f,94,100))),...(i===0?{scale:1+.06*Math.sin(Math.PI*p(f,99,113))}:{})}},2,[a+22,85,99,100,113],a,D);
 if(i>0)A('copy'+i,'key',a,a+3,.10);
 }T('count',1210,550,560,150,'8部のコピー',66,pale,{from:47});A('merge','accent',99,104,.30);
});
shot('A016-comic-panels',156,({D,B,T,R,L,G,S,A,P})=>{
 B('#f5eedc');heading(T,'ひとつの端末、三つの視点');const x0=70;
 rect(R,'intro',160,190,1600,730,'#6cc5dd',ink,{to:24});I(L,'intro-device','computer',670,255,570,'ink',{to:24,z:2});
 for(let i=0;i<3;i++){let a=24+i*8,x=x0+i*600,id='panel'+i;G(id,x,200,565,680,{from:a,to:98});rect(R,id+'bg',0,0,565,680,['#6cc5dd','#f8d455','#eb8eaa'][i],ink,{parentId:id,from:a,to:98,z:1});I(L,id+'dev','computer',i===0?115:i===1?35:75,130,i===0?320:i===1?480:400,'ink',{parentId:id,from:a,to:98,z:3});T(id+'caption',25,25,515,90,['全体','画面','端末'][i],60,ink,{parentId:id,from:a,to:98,z:4,fontPreset:'keifont'});S(id,f=>({scale:1+.07*(1-out(p(f,a,a+7)))}),2,[a+7],a,98);A('cut'+i,'accent',a,a+5,.25);}
 for(let i=0;i<2;i++)P('seam'+i,[[650+i*600,200],[650+i*600,880]],ink,10,32+i*8,98,[32+i*8,35+i*8],{z:20});
 R('final',70,200,1780,700,'#f8d455',{from:98});I(L,'hero','computer',710,240,480,'ink',{from:98,z:2});T('end',220,735,1480,130,'端末を確認せよ！',95,ink,{from:98,fontPreset:'roundedBlack',z:3});A('endhit','accent',98,103,.3);
});
shot('A040-gap-dial',150,({D,B,T,R,G,K})=>{
 B(navy);heading(T,'間隔を変えると配置も変わる',pale);
 const gap=f=>Math.round((f<20?12:f<30?mix(12,6,p(f,20,30)):f<64?mix(6,104,smooth(p(f,30,64))):f<84?104:f<113?mix(104,8,out(p(f,84,113))):mix(8,12,smooth(p(f,113,126))))/2)*2;
 for(let i=0;i<5;i++){let id='block'+i;G(id,960+(i-2)*222-105,450,210,160);R(id+'bg',0,0,210,160,'#37575c',{parentId:id,z:1});T(id+'label',0,0,210,160,['受付','確認','分類','対応','記録'][i],48,pale,{parentId:id,z:2});
 const fs=Array.from({length:150},(_,f)=>({f,x:(i-2)*(gap(f)-12),ease:'hold'})).filter((k,j,all)=>j===0||j===149||k.x!==all[j-1].x);
 K(id,fs);}
 let a=0;for(let f=1;f<=D;f++){if(f===D||gap(f)!==gap(a)){T('num'+a,300,180,1320,190,gap(a)+' px',125,gold,{from:a,to:f});a=f;}}
});
shot('A041-barn-door',150,({D,B,T,R,G,L,S,P,A})=>{
 B('#eee4d4');heading(T,'章の切替');I(L,'shield','shield',750,230,420,'teal',{z:1});T('new',160,710,1600,170,'対策編',115,teal,{fontPreset:'roundedBlack',z:2});
 for(let i=0;i<2;i++){let id='door'+i;G(id,i*960,0,960,1080,{to:70});R(id+'surface',0,0,960,1080,'#34444a',{parentId:id,to:70,z:10});T(id+'label',0,340,960,260,['事例','紹介'][i],150,pale,{parentId:id,to:70,z:11});R(id+'edge',i===0?950:0,0,10,1080,gold,{parentId:id,from:25,to:70,z:12});S(id,f=>({x:(i===0?-1:1)*1010*easein(p(f,36,69))}),2,[36,69],0,70);}
 A('open','accent',36,41,.28);
});
shot('A042-orbit-ring',150,({D,B,T,R,L,G,S})=>{
 B(navy);const names=['person','computer','server','mail','lock','folder','shield','network'];
 for(let i=0;i<8;i++){let id='orbit'+i;G(id,810,430,300,180);rect(R,id+'bg',0,0,300,180,'#27454c','#70958b',{parentId:id,z:1});I(L,id+'icon',names[i],95,25,110,'white',{parentId:id,z:2});
 S(id,f=>{let a=i*Math.PI/4+f*.021,q=.64+.36*out(p(f,0,24));return{x:690*q*Math.cos(a),y:365*q*Math.sin(a),scale:1+.12*Math.sin(a),opacity:out(p(f,i*2,i*2+12))*(.8+.2*Math.sin(a))}},2);}
 R('center',540,415,840,230,navy,{z:40});T('word',550,420,820,220,'セキュリティの全体像',78,pale,{fontPreset:'keifont',z:41});
});
shot('A043-tag-materialize',120,({D,B,T,R,L,G,S,A})=>{
 B(paper);heading(T,'入力から分類へ');const chars=[...'#要確認'];chars.forEach((c,i)=>T('type'+i,620+i*155,350,155,180,c,115,ink,{from:i*6+6,to:40}));
 R('cursor',620+chars.length*155,370,10,145,red,{from:30,to:40});
 G('pill',560,350,800,240,{from:40,to:78});rect(R,'pill-bg',0,0,800,240,'#dce5df',teal,{parentId:'pill',from:40,to:78,z:2});I(L,'tag','folder',30,55,130,'teal',{parentId:'pill',from:40,to:78,z:3});T('pill-label',180,0,590,240,'要確認',115,ink,{parentId:'pill',from:40,to:78,z:3});S('pill',f=>({x:-430*smooth(p(f,58,72)),y:-180*smooth(p(f,58,72)),scale:mix(1,.55,smooth(p(f,58,72)))}),2,[58,72],40,78);
 R('page',100,180,1720,800,'#ffffff',{from:78});rect(R,'final-tag',310,224,440,132,'#dce5df',teal,{from:78,z:3});I(L,'final-icon','folder',326,254,76,'teal',{from:78,z:4});T('final-text',410,224,340,132,'要確認',63,ink,{from:78,z:4});T('pageTitle',150,440,1500,180,'確認が必要な資料',86,ink,{from:78,z:2});A('taghit','accent',40,45,.2);A('pagehit','key',78,81,.2);
});
shot('A044-value-stagger',150,({D,B,T,R,S})=>{
 B(navy);heading(T,'左からの展開、中央からの波',pale);
 for(let i=0;i<16;i++){let h=520-20*i,x=165+i*100,a=8+i*3,center=Math.abs(i-7.5)/7.5,start=84+Math.round(center*20),col=['#548bc0','#5c91bf','#6592b9','#7588bb','#8281b9','#957ab6','#a278ad','#af74aa'][Math.floor(i/2)];R('bar'+i,x,820-h,70,h,col);S('bar'+i,f=>{let q=Math.max(.05,out(p(f,a,a+28)))*(1+( .08+.32*(1-center))*Math.sin(Math.PI*p(f,start,start+24)));return{scaleY:q,y:h*(1-q)/2,opacity:out(p(f,a,a+10))}},2,[a,a+28,start,start+24]);}
 T('phase1',150,875,1620,100,'端から順番に',53,pale,{to:81});T('phase2',150,875,1620,100,'中心から外側へ',53,gold,{from:81});
});
shot('A045-bento-light-up',150,({D,B,T,R,L,P,S,A})=>{
 B(navy);heading(T,'情報資産をひとつずつ確認',pale);const names=['computer','server','folder','network','mail','lock'],labels=['端末','サーバー','資料','ネットワーク','メール','認証'];
 for(let i=0;i<6;i++){let x=155+i%3*545,y=210+Math.floor(i/3)*370,a=20+i*12;R('dark'+i,x,y,510,330,'#263e45');I(L,'dim'+i,names[i],x+175,y+40,160,'white',{opacity:.18,to:a+6});T('dimtext'+i,x,y+212,510,90,labels[i],52,'#637d7b',{to:a+6});P('border'+i,[[x,y],[x+510,y],[x+510,y+330],[x,y+330],[x,y]],gold,5,a,D,[a,a+10],{z:3});I(L,'lit'+i,names[i],x+175,y+40,160,'white',{from:a+6,z:2});T('label'+i,x,y+212,510,90,labels[i],52,pale,{from:a+6,z:2});for(let id of ['lit'+i,'label'+i])S(id,f=>({opacity:out(p(f,a+6,a+15)),y:18*(1-out(p(f,a+6,a+15)))}),2,[a+15],a+6,D);A('tick'+i,'key',a+6,a+9,.12);}
});
shot('A046-flyline',140,({D,B,T,R,L,P,O,S,V,A})=>{
 B(navy);heading(T,'通信の流れを可視化する',pale);const coords=[[220,400],[845,250],[1460,400]];
 coords.forEach(([x,y],i)=>{rect(R,'node'+i,x,y,240,230,'#29464e','#71968b');I(L,'icon'+i,['computer','shield','server'][i],x+60,y+30,120,'white',{z:2});T('label'+i,x,y+145,240,75,['端末','検査','サーバー'][i],40,pale,{z:3});});
 for(let i=0;i<2;i++){let a=20+i*38,pts=i===0?[[460,515],[650,470],[760,365],[845,365]]:[[1085,365],[1200,365],[1340,475],[1460,515]];P('halo'+i,pts,'#345b72',22,a,D,[a,a+24]);P('path'+i,pts,'#b3ece9',5,a,D,[a,a+24],{z:5});const g=pathGeometry(pts.map(([x,y])=>({x,y})),'polyline');O('head'+i,pts[0][0]-10,pts[0][1]-10,20,'#ffffff',{from:a,to:a+25,z:7});S('head'+i,f=>{let q=samplePath(g,p(f,a,a+24));return{x:q.x-pts[0][0],y:q.y-pts[0][1]}},1,[a+24],a,a+25);let [x,y]=coords[i+1];V('pulse'+i,'shockwave',a+24,a+42,{color:'#b3ece9',x:x+120,y:y+115,radius:180,opacity:.45,count:1});A('arrive'+i,'accent',a+24,a+29,.22);}
});
shot('A047-oscilloscope',168,({D,B,T,R,P})=>{
 B('#162d35');heading(T,'通信量の急増を検知',pale);const x0=180,y0=840,W=1540,H=540;
 for(let i=0;i<=4;i++){let y=y0-i*H/4;P('grid'+i,[[x0,y],[x0+W,y]],'#38535b',2);T('axis'+i,20,y-25,135,50,String(i*25),32,pale);}
 T('unit',100,180,650,60,'通信量（仮の単位）',38,pale,{align:'left'});T('time',1450,860,260,70,'時間 →',40,pale);
 const val=t=>Math.max(0,Math.min(100,23+6*Math.sin(t*.26)+4*Math.cos(t*.59)+68*Math.exp(-(((t-107)/6)**2))));
 // Quantized 2-frame windows. Actual samples and readouts share the same deterministic function.
 for(let f=0;f<132;f+=2){const pts=Array.from({length:32},(_,i)=>[x0+i*W/31,y0-val(f+2*(i-31))*H/100]);let to=f===130?D:f+2;P('wave'+f,pts,f>=108?'#ec8c76':'#84c6b9',6,f,to,undefined,{z:2});T('read'+f,1150,160,570,100,Math.round(val(f))+' 単位',62,f>=102&&f<=116?'#ec8c76':pale,{from:f,to});}
 T('note',200,955,1520,75,'説明用の合成データ',32,pale);
});

// Five original interpretations of the referenced art grammars.
shot('S006-crt-terminal',180,({D,B,T,R,A})=>{
 B('#141a15');const col='#b4e4a0';heading(T,'端末の動作記録',col);for(let i=0;i<54;i++)R('scan'+i,60,170+i*15,1800,2,'#415044',{opacity:.45});rect(R,'screen',70,180,1780,820,'none','#708d67');
 const lines=['＞ 接続を開始','＞ 利用者を確認','＞ 許可範囲を照合','＞ 操作を許可'];for(let i=0;i<4;i++){let a=10+i*32;[...lines[i]].forEach((c,j)=>{T('char'+i+'-'+j,140+j*58,250+i*145,58,92,c,53,col,{from:a+j*2,padding:0});});A('log'+i,'key',a,a+3,.12);}
 R('status',140,855,1600,82,col,{from:132});T('ready',160,855,1560,82,'状態：正常',48,'#141a15',{from:132,z:2,align:'left'});
});
shot('S007-chalkboard',210,({D,B,T,P,R,L})=>{
 B('#263e32');heading(T,'アクセス制御の考え方','#ecedda');
 for(let i=0;i<50;i++){let x=120+(i*317)%1660,y=200+(i*83)%750;P('dust'+i,[[x,y],[x+40+(i%4)*12,y+3]],'#50675a',2,0,D,undefined,{opacity:.25});}
 const nodes=[['person','誰に'],['folder','何を'],['lock','どこまで']];nodes.forEach(([n,s],i)=>{let x=240+i*560,a=15+i*28;P('box'+i,[[x,280],[x+400,280],[x+400,710],[x,710],[x,280]],'#e1dfcf',5,a,D,[a,a+20]);I(L,'icon'+i,n,x+115,320,170,'white',{from:a+20});T('label'+i,x,550,400,100,s,70,'#ecedda',{from:a+20,fontPreset:'keifont'});if(i<2)P('arrow'+i,[[x+400,495],[x+560,495]],'#e5cc70',5,a+22,D,[a+22,a+35]);});
 T('answer',150,840,1620,125,'条件を満たした操作だけ許可する',66,'#e5cc70',{from:120,fontPreset:'keifont'});
});
shot('S008-swiss-grid',180,({D,B,T,R,L,S})=>{
 B('#f5f2eb');for(let i=0;i<12;i++)R('grid'+i,80+i*147,70,2,940,'#d3d0c7');heading(T,'アクセス制御');R('line',80,180,1760,6,ink);
 for(let i=0;i<3;i++){let x=100+i*585,a=12+i*22;T('n'+i,x,215,520,300,'0'+(i+1),228,i===2?red:ink,{from:a,align:'left'});T('term'+i,x,585,520,130,['利用者','情報','操作'][i],83,ink,{from:a+8,align:'left'});I(L,'ico'+i,['person','folder','lock'][i],x+350,745,120,i===2?'red':'ink',{from:a+14});S('n'+i,f=>({opacity:out(p(f,a,a+12)),y:60*(1-out(p(f,a,a+12)))}),2,[a+12],a,D);}
 R('accent',80,935,1760,18,red,{from:92});
});
shot('S009-whiteboard',210,({D,B,T,P,L})=>{
 B('#fffefa');heading(T,'アクセス制御を図で考える');
 const nodes=[['person','利用者'],['shield','許可の確認'],['folder','情報']];nodes.forEach(([n,s],i)=>{let x=240+i*560,a=10+i*36;P('frame'+i,[[x,270],[x+400,270],[x+400,720],[x,720],[x,270]],ink,6,a,D,[a,a+24]);I(L,'icon'+i,n,x+110,330,180,'ink',{from:a+24});T('label'+i,x,560,400,100,s,64,ink,{from:a+24,fontPreset:'keifont'});if(i<2)P('arrow'+i,[[x+400,490],[x+560,490]],'#3a76a9',8,a+25,D,[a+25,a+39]);});
 const points=Array.from({length:32},(_,i)=>[1000+240*Math.cos(i*2*Math.PI/31),495+270*Math.sin(i*2*Math.PI/31)]);P('circle',points,red,9,125,D,[125,146],{z:5});T('note',250,860,1420,100,'ここで判断する',76,red,{from:146,fontPreset:'keifont'});
});
shot('S010-cutout-jazz',150,({D,B,T,R,L,S,A})=>{
 B('#d9aa47');heading(T,'アクセス制御');for(let i=0;i<7;i++){let id='strip'+i;R(id,160+i*225,250,120,460,i%2?'#f5eedc':'#222b2d');S(id,f=>({rotation:30,x:0,y:900*(1-out(p(f,4+i*3,20+i*3)))}),2,[4+i*3,20+i*3]);}
 R('banner',0,380,1920,270,'#222b2d',{from:36,z:20});T('name',160,390,1600,245,'許可するか、拒否するか',98,'#f5eedc',{from:36,z:21,fontPreset:'roundedBlack'});
 for(let i=0;i<3;i++){let a=80+i*12;I(L,'cut'+i,['person','folder','lock'][i],240+i*580,730,170,'ink',{from:a,z:22});T('txt'+i,160+i*580,910,330,95,['誰に','何を','どこまで'][i],59,ink,{from:a,z:22});A('beat'+i,'accent',a,a+5,.2);}A('title-hit','accent',36,41,.3);
});
function wav(seconds,fn){const rate=48000,n=Math.round(seconds*rate),b=Buffer.alloc(44+2*n);b.write('RIFF',0);b.writeUInt32LE(36+2*n,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(clamp((fn(i/rate)+1)/2)*65534-32767),44+2*i);return b;}
await preparePictograms();
await mkdir(OUT,{recursive:true});await mkdir(PUB,{recursive:true});
await writeFile(PUB+'/silence.wav',wav(1/30,()=>0));
for(const [name,hz] of [['key',1500],['erase',650],['accent',950]])await writeFile(PUB+'/'+name+'.wav',wav(5/30,t=>.65*Math.exp(-45*t)*Math.sin(2*Math.PI*hz*t)));
const report=[];
for(const x of fixtures){
 const stage=compileStage(x.plan,x.legacy,manifest);let states=0,paths=0;
 for(let f=0;f<x.D;f++){const graph=graphAt(stage.layers,stage.effects,stage.motionTracks??[],f);for(const l of visibleLayers(stage,f)){if(l.type==='path'){const v=graph.path(l.id);if(!Number.isFinite(v.length)||v.visible<0||v.visible>1)throw Error('path '+l.id);paths++;}else{const v=graph.state(l.id);if(!v.matrix.every(Number.isFinite)||!Number.isFinite(v.opacity))throw Error('state '+l.id);states++;}}}
 for(const t of stage.audioTracks)t.renderSrc='ascensionjp2/'+t.asset+'.wav';
 await writeFile(OUT+'/'+x.id+'.json',JSON.stringify(stage,null,2));report.push({id:x.id,status:'PASS',frames:stage.durationInFrames,layers:stage.layers.length,tracks:stage.motionTracks?.length??0,states,paths,audio:stage.audioTracks.length});console.log(JSON.stringify(report.at(-1)));
}
await writeFile(OUT+'/report.json',JSON.stringify(report,null,2));
