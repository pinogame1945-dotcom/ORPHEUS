// ASCENSION JAPANESE REEL 003 / STYLE REEL 003 — original geometric research fixtures.
// No engine changes or upstream media. Run from the repository root.
import {mkdir,writeFile} from 'node:fs/promises';
import {iconAsset,iconAssets,preparePictograms} from './ascension_pictograms.mjs';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {motionAt} from '../src/keyframes.mjs';
import {graphAt,pathGeometry,samplePath} from '../src/graph.mjs';

const OUT='out/ascension-jp-003', PUB='public/ascensionjp3';
const clamp=x=>Math.max(0,Math.min(1,x)), p=(f,a,b)=>clamp((f-a)/(b-a)), smooth=x=>x*x*(3-2*x), out=x=>1-(1-x)**3, mix=(a,b,t)=>a+(b-a)*t;
const manifest={version:1,actors:[],assets:[...iconAssets,...['key','erase','accent'].map(id=>({id,kind:'sfx',path:'ascensionjp3/'+id+'.wav',source:'ORPHEUS original synthetic fixture',license:'original fixture',credit:'ORPHEUS'}))]};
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
 fixtures.push({id,D,plan:{version:1,speech:[{line:0,gain:0,gapAfterFrames:D-1}],layers,motionTracks,visualEffects,audio},legacy:{scenes:[{speaker:'a',text:'silent research fixture',audioFrames:1,mouth:[0],audio:'ascensionjp3/silence.wav'}]}});
}



const ink='#25383d',paper='#f4efe5',teal='#306e62',red='#b74e3d',gold='#e5b04b',navy='#162d35',pale='#dce8e0';
const heading=(T,s,col=ink)=>T('heading',90,35,1740,125,s,58,col,{align:'left',screenSpace:true,z:100});
const I=(L,id,name,x,y,d,tone='ink',extra={})=>L(id,'image',x,y,d,d,{asset:iconAsset(name,tone),...extra});
const rect=(R,id,x,y,w,h,c,stroke,extra={})=>R(id,x,y,w,h,c,{shape:{kind:'rect',fill:c,stroke,strokeWidth:5,radius:.02},...extra});
const easein=q=>q*q*q;

shot('A048-brace-expand',120,({D,B,T,R,S})=>{
 B(navy);const q=f=>f<14?0:out(p(f,14,38))+.07*Math.sin(Math.PI*p(f,27,45));
 R('cursor',952,400,12,230,gold,{to:6});
 for(let i=0;i<2;i++){let d=i===0?-1:1;T('brace'+i,820,350,280,310,['{','}'][i],260,'#85cbe5',{from:6});S('brace'+i,f=>({x:d*(65+630*q(f)),scale:.4+.6*q(f)}),1,[14,27,38,45],6,D);}
 const word=[...'アクセス制御'];word.forEach((c,i)=>{let x=960+(i-3)*145;let a=14;while(a<60&&630*q(a)<Math.abs(x+72-960)+70)a++;T('glyph'+i,x,400,145,210,c,125,pale,{from:a});});
 T('sub',250,760,1420,100,'許可する範囲を決める',57,gold,{from:62});
});
shot('A049-flying-words',180,({D,B,T,S})=>{
 B(navy);const words=['通信','認証','監査','記録','暗号','端末','権限','検知','報告','保全','復旧','確認','制御','分析','分類','対策','情報','境界','規則','管理','資産','責任'];
 for(let i=0;i<words.length;i++){let a=i*2.39996;T('word'+i,760,450,400,180,words[i],90,i%3===0?'#9bd4c6':'#6b9bb1');S('word'+i,f=>{let u=((f/90+i/22)%1),s=.22+2.5*u*u,r=(120+(i%5)*48)*(1+3*u);let op=u<.25?u/.25:u<.6?mix(1,.5,p(u,.25,.6)):mix(.5,0,p(u,.6,1));return{x:Math.cos(a)*r,y:Math.sin(a)*r*.65,scale:s,opacity:op*.7}},2);}
 T('main',410,375,1100,330,'セキュリティの世界',110,'#ffffff',{background:navy,z:100,fontPreset:'keifont'});
});
shot('A050-text-converge',180,({D,B,T,S})=>{
 B(navy);const terms=['監視','分析','検知','報告','復旧','対策'];T('left',180,390,600,200,'迅速な',126,pale,{align:'left'});
 terms.forEach((c,i)=>T('right'+i,1140,390,600,200,c,126,pale,{from:i*12,to:i===5?D:(i+1)*12,align:'right'}));
 S('left',f=>({x:390*smooth(p(f,80,116))}),2,[80,116]);S('right5',f=>({x:-440*smooth(p(f,80,116))}),2,[80,116],60,D);
 T('sub',300,730,1320,120,'インシデント対応',70,gold,{from:134});
});
shot('A051-word-roll',150,({D,B,T,S,R})=>{
 B(paper);T('stem',130,390,630,230,'守るのは',105,ink,{align:'left'});const words=['端末','情報','業務','信頼'];const phase=f=>[24,54,84].reduce((v,a)=>v+out(p(f,a,a+17)),0);
 words.forEach((w,i)=>{T('term'+i,820,400,900,180,w,125,teal);S('term'+i,f=>{let d=i-phase(f);return{y:190*d,opacity:Math.max(0,1-Math.abs(d)*.68),scale:Math.max(.65,1-.13*Math.abs(d))}},2,[24,41,54,71,84,101]);});
 R('topmask',790,0,1130,260,paper,{z:10});R('bottommask',790,720,1130,360,paper,{z:10});
});
shot('A052-type-filter',156,({D,B,T,R,L,G,S,V,A})=>{
 B('#e4ebe8');heading(T,'必要な記録を絞り込む');R('search',180,205,1560,130,'#ffffff');T('hint',220,205,1200,130,'検索：',62,ink,{align:'left',z:2});
 [...'送信履歴'].forEach((c,i)=>{T('typed'+i,450+i*74,205,74,130,c,65,ink,{from:10+i*5,z:3});A('key'+i,'key',10+i*5,13+i*5,.15);});
 const names=['受信','端末','接続','送信履歴','認証','設定'];for(let i=0;i<6;i++){let id='item'+i,x=180+i%3*540,y=390+Math.floor(i/3)*270;G(id,x,y,500,230,{to:i===3?D:55+i*3});R(id+'bg',0,0,500,230,'#ffffff',{parentId:id,to:i===3?D:55+i*3});I(L,id+'ico',i===3?'mail':'file',35,45,120,'teal',{parentId:id,to:i===3?D:55+i*3,z:1});T(id+'txt',165,0,320,230,names[i],52,ink,{parentId:id,to:i===3?D:55+i*3,z:2});
 if(i!==3)S(id,f=>({opacity:1-out(p(f,40+i*3,54+i*3)),y:35*out(p(f,40+i*3,54+i*3))}),2,[40+i*3,54+i*3],0,55+i*3);
 else S(id,f=>({y:-270*smooth(p(f,52,76)),x:540*smooth(p(f,52,76))}),2,[52,76]);}
 V('click','shockwave',90,108,{x:970,y:505,radius:180,color:teal,opacity:.5,count:1});A('select','accent',90,95,.25);T('detail',180,755,1560,145,'送信履歴を確認する',74,teal,{from:108});
});
shot('A053-collab-cursors',156,({D,B,T,R,G,S,L})=>{
 B('#e7eeea');heading(T,'複数の担当者が共同で確認');R('board',330,210,1260,680,'#ffffff');T('doc',390,265,1140,100,'インシデント対応メモ',66,ink);const colors=['#497cb2','#b7504b','#397a62','#a56db0','#aa762a'],labels=['受付','調査','運用','管理','連絡'];
 for(let i=0;i<5;i++){let a=6+i*5,id='cursor'+i,x=250+i%3*590,y=430+Math.floor(i/3)*280;G(id,x,y,230,100,{from:a});T(id+'arrow',0,0,70,100,'➤',68,colors[i],{parentId:id,from:a,z:5});R(id+'tag',64,25,150,64,colors[i],{parentId:id,from:a,z:5});T(id+'name',64,25,150,64,labels[i],39,'#ffffff',{parentId:id,from:a,z:6});
 S(id,f=>{let enter=out(p(f,a,a+18)),q=smooth(p(f,105,137));return{x:350*(1-enter)+Math.sin(f*.052+i)*32*(1-q*.75)+(960+(i-2)*145-x)*q,y:-150*(1-enter)+Math.cos(f*.031+i)*23*(1-q*.75)+(700-y)*q,opacity:enter}},2,[a+18,105,137],a,D);}
 [...'送信先を確認中'].forEach((c,i)=>T('note'+i,560+i*104,470,104,120,c,78,ink,{from:48+i*5,z:2}));
});
shot('A054-circle-match',165,({D,B,T,R,O,S,L,P})=>{
 B(paper);heading(T,'利用者から利用状況へ');O('avatar',770,350,380,teal,{to:49});I(L,'user','person',845,425,230,'white',{to:49,z:2});S('avatar',f=>({scale:1+.13*Math.sin(Math.PI*p(f,18,38))}),1,[18,38],0,49);
 O('fill',770,350,380,teal,{from:49,z:3});S('fill',f=>({scale:1+3.9*out(p(f,49,84))}),2,[84],49,D);
 O('ring',650,230,620,'#c7dcd4',{from:80,z:5});O('hole',705,285,510,teal,{from:80,z:6});const arc=Array.from({length:48},(_,i)=>[960+282*Math.sin(i*2*Math.PI*.87/47),540-282*Math.cos(i*2*Math.PI*.87/47)]);P('progress',arc,gold,36,85,D,[85,120],{z:7});T('value',730,400,460,270,'87%',140,'#ffffff',{from:120,z:8});T('note',460,890,1000,100,'確認済み（仮の割合）',54,'#ffffff',{from:120,z:8});
});
shot('A055-blinds-slice',132,({D,B,R,T,G,S,A})=>{
 B('#f2eadb');for(let i=0;i<12;i++){let a=24+i*3,mid=a+9,id='leaf'+i;G(id,160*i,0,160,1080);R(id+'old',0,0,160,1080,'#344b56',{parentId:id,to:mid,z:2});R(id+'new',0,0,160,1080,'#d6e9df',{parentId:id,from:mid,z:2});S(id,f=>({scaleX:Math.max(.05,Math.abs(Math.cos(Math.PI*p(f,a,a+18))))}),1,[a,mid,a+18],0,120);}
 T('oldtitle',220,360,1480,300,'対策前',170,'#ffffff',{to:24,z:5});T('newtitle',220,360,1480,300,'対策後',170,teal,{from:78,z:5});A('turn','accent',24,29,.20);
});
shot('A056-quad-split',156,({D,B,T,R,L,G,S,A})=>{
 B('#efe9dc');heading(T,'四つの対応が同時に進む');const names=['mail','computer','server','file'],labels=['受付','端末確認','ログ調査','記録'];
 for(let i=0;i<4;i++){let a=10+i*12,x=100+i%2*870,y=190+Math.floor(i/2)*410;R('panel'+i,x,y,820,370,['#d9e9e1','#d9e4ef','#eee0cc','#e9d9e6'][i],{from:a});I(L,'icon'+i,names[i],x+330,y+60,160,'ink',{from:a,z:2});T('label'+i,x,y+255,820,90,labels[i],61,ink,{from:a,z:3});S('icon'+i,f=>({scale:1+.13*Math.sin(Math.PI*p(f,a+20,a+40))}),2,[a+20,a+40],a,D);A('cut'+i,'key',a,a+3,.15);}
});
shot('A057-countdown-arc',150,({D,B,T,S,P,A})=>{
 B(navy);heading(T,'準備から実行へ',pale);let rot=f=>mix(99,0,out(p(f,8,43)));for(let i=0;i<9;i++){let n=9-i;T('number'+i,850,390,220,170,String(n),126,i===4?gold:pale);S('number'+i,f=>{let a=(i-4)*23+rot(f),rad=a*Math.PI/180;let q=i===4?smooth(p(f,45,70)):0;return{x:680*Math.sin(rad)-490*q,y:680*(1-Math.cos(rad))-130*q,rotation:a*(1-q),scale:1+.35*q,opacity:Math.max(0,Math.min(1,(70-Math.abs(a))/22))*(i===4?1:1-p(f,46,65))}},2,[8,43,45,46,65,70]);}
 T('title',620,300,1130,290,'つの確認事項',124,pale,{from:70,align:'left'});A('stop','accent',70,75,.25);
});
shot('A058-deck-deal',150,({D,B,T,R,L,G,S,A})=>{
 B(navy);heading(T,'資料を一気に展開する',pale);const count=20;for(let i=count-1;i>=0;i--){let id='card'+i,x=150+i%5*330,y=210+Math.floor(i/5)*200,a=28+Math.round(55*(1-Math.pow(1-i/count,1.6)));G(id,x,y,290,170);R(id+'bg',0,0,290,170,'#f4efe5',{parentId:id,z:2*(count-i)});I(L,id+'icon','file',95,30,100,'ink',{parentId:id,z:2*(count-i)+1});S(id,f=>{let q=out(p(f,a,a+20));return{x:(820-x+i*.5)*(1-q),y:(500-y-i*2)*(1-q)-70*Math.sin(Math.PI*q),rotation:(i%3-1)*5*(1-q),scale:1+.07*Math.sin(Math.PI*q)}},2,[a,a+20]);if(i%3===0)A('deal'+i,'key',a,a+3,.09);}
 T('caption',200,1000,1520,60,'20件の資料',40,pale,{from:108});
});
shot('A059-integration-hub',150,({D,B,T,R,L,G,S,P,O,V})=>{
 B(navy);heading(T,'ひとつの窓口に情報を集約',pale);const pts=[[250,240],[250,720],[850,200],[1450,240],[1450,720]],names=['computer','server','mail','folder','network'];R('hub',760,420,400,250,'#2d5860');I(L,'hubIcon','shield',900,435,120,'white',{z:3});T('hubLabel',760,570,400,90,'対応窓口',55,pale,{z:3});
 pts.forEach(([x,y],i)=>{R('node'+i,x,y,220,160,'#365058',{from:24});I(L,'ico'+i,names[i],x+50,y+20,120,'white',{from:24,z:3});let a=34,b=48;let ps=[[x+110,y+80],[960,545]];P('pipe'+i,ps,'#8dd7cb',7,a,D,[a,b],{z:1});let id='pulse'+i;O(id,x+100,y+70,20,gold,{from:b,z:4});S(id,f=>{let q=((f-b+i*5)%30)/30;return{x:(960-x-110)*q,y:(545-y-80)*q,opacity:Math.sin(Math.PI*q)}},2,[],b,D);});V('arrive','shockwave',48,65,{x:960,y:545,radius:250,color:'#8dd7cb',opacity:.4,count:1});
});
shot('S011-isotype',180,({D,B,T,L,R,A})=>{
 B('#f7f3e9');heading(T,'確認済みの割合');T('legend',110,155,1700,90,'1つのアイコン＝10件（説明用の仮の件数）',44,ink,{align:'left'});
 for(let i=0;i<10;i++){let x=170+i%5*330,y=310+Math.floor(i/5)*260,a=12+i*8;I(L,'person'+i,'person',x,y,155,i<7?'teal':'ink',{from:a});A('tick'+i,'key',a,a+3,.12);}
 T('result',180,865,1560,140,'70件 / 100件',96,teal,{from:92});
});
shot('S012-gold-line',240,({D,B,T,P,O,S})=>{
 B('#12192e');heading(T,'情報を守る境界線','#e5c981');let paths=[[[200,650],[400,650],[400,330],[650,330],[650,650],[800,650]],[[800,650],[960,470],[1120,650]],[[1120,650],[1300,650],[1300,340],[1600,340],[1600,650],[1720,650]]];paths.forEach((pts,i)=>{let a=12+i*48,b=a+42;P('gold'+i,pts,'#d3ac58',7,a,D,[a,b]);let g=pathGeometry(pts.map(([x,y])=>({x,y})),'polyline');O('tip'+i,pts[0][0]-10,pts[0][1]-10,20,'#fff6d7',{from:a,to:b+1,z:5});S('tip'+i,f=>{let q=samplePath(g,p(f,a,b));return{x:q.x-pts[0][0],y:q.y-pts[0][1]}},1,[b],a,b+1);});T('title',200,800,1520,140,'境界を越える前に、確認する。',72,'#e5c981',{from:160});
});
shot('S013-pastel-ui',180,({D,B,T,R,O,L,G,S,A})=>{
 B('#e8e3f4');for(let i=0;i<5;i++)O('blob'+i,80+i*370,180+i%2*440,390,['#e9cfdc','#cce6db','#f5e0bf','#d4d9f2','#dfc9e8'][i],{opacity:.75});heading(T,'アクセス制御をやさしく');
 for(let i=0;i<3;i++){let id='card'+i,a=12+i*20,x=170+i*550;G(id,x,290,480,500,{from:a});R(id+'bg',0,0,480,500,'#ffffff',{from:a,parentId:id,z:2,shape:{kind:'rect',fill:'#ffffff',radius:.09}});I(L,id+'icon',['person','folder','shield'][i],145,85,190,'teal',{from:a,parentId:id,z:3});T(id+'label',20,330,440,110,['誰に','何を','どこまで'][i],74,ink,{from:a,parentId:id,z:3});S(id,f=>{let q=out(p(f,a,a+15)),hit=60+i*28;return{y:35*(1-q)-20*Math.sin(Math.PI*p(f,hit,hit+24)),scale:.9+.1*q+.06*Math.sin(Math.PI*p(f,hit,hit+24)),opacity:q}},2,[a+15,hit,hit+24],a,D);A('pop'+i,'accent',a,a+5,.14);}
 T('result',170,880,1580,100,'許可された操作だけ実行',63,'#6558a1',{from:125});
});
shot('S014-brutalist-meme',150,({D,B,T,R,L,K,A})=>{
 B('#f6f5ef');for(let i=0;i<12;i++)R('grid'+i,70+i*150,0,2,1080,'#d7d4ca');
 T('q',70,95,1780,300,'「たぶん安全」',190,ink,{to:45,align:'left',fontPreset:'roundedBlack'});T('no',70,95,1780,300,'根拠は？',230,red,{from:45,to:85,align:'left',fontPreset:'roundedBlack'});I(L,'file','file',750,430,360,'ink',{from:45,to:85});T('end',70,200,1780,660,'確認してから\\n許可しろ。',180,ink,{from:85,align:'left',fontPreset:'roundedBlack'});R('mark',90,895,1530,26,red,{from:85});K('@camera',[{f:0,scale:1,x:0,y:0,ease:'hold'},{f:45,scale:1.1,x:-30,y:-25,ease:'hold'},{f:85,scale:1,x:0,y:0,ease:'hold'},{f:149,scale:1,x:0,y:0}]);A('hit','accent',45,50,.3);A('endhit','accent',85,90,.3);
});
shot('S015-synthwave',180,({D,B,T,R,O,P,S,L})=>{
 B('#241739');O('sun',670,130,580,'#f29a62');for(let i=0;i<7;i++)R('stripe'+i,620,390+i*45,680,12+i*3,'#241739',{z:1});R('floor',0,635,1920,445,'#281f47',{z:3});
 for(let i=-9;i<=9;i++)P('ray'+i,[[960,635],[960+i*230,1080]],'#9755b4',4,0,D,undefined,{z:4});for(let i=0;i<9;i++){let y=650+Math.pow(i/8,2)*430;R('horizon'+i,0,y,1920,4,'#62b8d4',{z:4});S('horizon'+i,f=>({opacity:.45+.55*Math.sin(Math.PI*((f+i*6)%60)/60)}),2);}
 T('title',140,225,1640,210,'デジタルの境界線',136,'#f8e7f4',{fontPreset:'roundedBlack',z:8});for(let i=0;i<3;i++){let a=45+i*20;I(L,'device'+i,['computer','network','shield'][i],310+i*580,690,150,'white',{from:a,z:6});T('label'+i,210+i*580,855,350,90,['接続','通信','防御'][i],53,'#f7c9e5',{from:a,z:6});}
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
 for(const t of stage.audioTracks)t.renderSrc='ascensionjp3/'+t.asset+'.wav';
 await writeFile(OUT+'/'+x.id+'.json',JSON.stringify(stage,null,2));report.push({id:x.id,status:'PASS',frames:stage.durationInFrames,layers:stage.layers.length,tracks:stage.motionTracks?.length??0,states,paths,audio:stage.audioTracks.length});console.log(JSON.stringify(report.at(-1)));
}
await writeFile(OUT+'/report.json',JSON.stringify(report,null,2));
