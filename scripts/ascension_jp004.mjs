// ASCENSION JAPANESE REEL 004 / STYLE REEL 004 — original geometric research fixtures.
// No engine changes or upstream media. Run from the repository root.
import {mkdir,writeFile} from 'node:fs/promises';
import {iconAsset,iconAssets,preparePictograms} from './ascension_pictograms.mjs';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {motionAt} from '../src/keyframes.mjs';
import {graphAt,pathGeometry,samplePath} from '../src/graph.mjs';

const OUT='out/ascension-jp-004', PUB='public/ascensionjp4';
const clamp=x=>Math.max(0,Math.min(1,x)), p=(f,a,b)=>clamp((f-a)/(b-a)), smooth=x=>x*x*(3-2*x), out=x=>1-(1-x)**3, mix=(a,b,t)=>a+(b-a)*t;
const manifest={version:1,actors:[],assets:[...iconAssets,{id:'lunar-score',kind:'music',path:'ascensionjp4/lunar-score.wav',source:'ORPHEUS original synthesized score',license:'original fixture',credit:'ORPHEUS'},...['key','erase','accent'].map(id=>({id,kind:'sfx',path:'ascensionjp4/'+id+'.wav',source:'ORPHEUS original synthetic fixture',license:'original fixture',credit:'ORPHEUS'}))]};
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
 fixtures.push({id,D,plan:{version:1,speech:[{line:0,gain:0,gapAfterFrames:D-1}],layers,motionTracks,visualEffects,audio},legacy:{scenes:[{speaker:'a',text:'silent research fixture',audioFrames:1,mouth:[0],audio:'ascensionjp4/silence.wav'}]}});
}



const ink='#25383d',paper='#f4efe5',teal='#306e62',red='#b74e3d',gold='#e5b04b',navy='#162d35',pale='#dce8e0';
const heading=(T,s,col=ink)=>T('heading',90,35,1740,125,s,58,col,{align:'left',screenSpace:true,z:100});
const I=(L,id,name,x,y,d,tone='ink',extra={})=>L(id,'image',x,y,d,d,{asset:iconAsset(name,tone),...extra});
const rect=(R,id,x,y,w,h,c,stroke,extra={})=>R(id,x,y,w,h,c,{shape:{kind:'rect',fill:c,stroke,strokeWidth:5,radius:.02},...extra});
const easein=q=>q*q*q;


const violet='#886bcb',cyan='#75d7df',amber='#f3bd68',black='#121723',white='#f4eee3';
const seed=i=>{let v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const poly=(L,id,x,y,w,h,pts,fill,extra={})=>L(id,'shape',x,y,w,h,{shape:{kind:'polygon',fill,points:pts.map(([x,y])=>({x,y}))},...extra});
const cam=(scale,x=960,y=540)=>({scale,x:960-scale*x,y:540-scale*y});
const star=(O,id,x,y,d,extra={})=>O(id,x,y,d,'#d8e9ec',extra);
shot('A015-anime-impact',120,({D,B,T,R,L,P,S,V,A,K})=>{
 B('#172334');heading(T,'限界突破',white);
 poly(L,'core',780,355,360,360,[[.5,0],[1,.5],[.5,1],[0,.5]],cyan);
 S('core',f=>({scale:mix(.2,1,out(p(f,8,36)))*(1+.18*Math.sin(Math.PI*p(f,40,55))),rotation:mix(-85,0,out(p(f,8,36)))}),2,[8,36,40,55]);
 for(let i=0;i<28;i++){let a=i*2*Math.PI/28,r=310+60*seed(i),len=620+450*seed(i+99);P('ray'+i,[[960+r*Math.cos(a),535+r*Math.sin(a)],[960+len*Math.cos(a),535+len*Math.sin(a)]],white,5+i%3,40,52,undefined,{z:8});}
 // Hand-authored inverse-palette replacement for a three-frame impact, not a global filter.
 R('negative',0,0,1920,1080,white,{from:40,to:43,z:20,screenSpace:true});
 poly(L,'inverse-core',680,255,560,560,[[.5,0],[1,.5],[.5,1],[0,.5]],black,{from:40,to:43,z:21});
 for(let i=0;i<16;i++){let a=i*Math.PI/8;P('inverse-ray'+i,[[960+280*Math.cos(a),535+280*Math.sin(a)],[960+1150*Math.cos(a),535+1150*Math.sin(a)]],black,11,40,43,undefined,{z:22});}
 V('ring','shockwave',43,62,{x:960,y:535,radius:900,color:cyan,count:1,opacity:.8});A('impact','accent',40,45,.4);
 T('release',180,800,1560,160,'解放',126,cyan,{from:63,fontPreset:'roundedBlack'});
});
shot('A060-hit-counter',145,({D,B,T,R,L,G,K,S,A,V})=>{
 B('#1e2430');heading(T,'三連コンボ',white);
 const names=['加速','集中','突破'];for(let i=0;i<3;i++){let a=20+i*30,hit=a+10,id='card'+i,x=170+i*540;G(id,x,310,500,450,{from:a});R(id+'bg',0,0,500,450,[teal,'#416b9b',red][i],{parentId:id,from:a,z:1});T(id+'label',0,0,500,450,names[i],112,white,{parentId:id,from:a,z:2,fontPreset:'keifont'});K(id,[{f:a,y:-650,scale:1.2,ease:'easeIn'},{f:hit,y:0,scale:1,ease:'hold'},{f:hit+2,y:0,scale:1,ease:'smooth'},{f:hit+9,y:0,scale:1.045,ease:'smooth'},{f:hit+15,y:0,scale:1,ease:'hold'},{f:D-1,y:0,scale:1}],a,D);T('combo'+i,550,830,820,150,(i+1)+' COMBO',95,gold,{from:hit,to:i===2?D:hit+30,fontPreset:'roundedBlack'});A('hit'+i,'accent',hit,hit+5,.25);V('ring'+i,'shockwave',hit,hit+18,{x:x+250,y:535,radius:300,color:gold,count:1,opacity:.45});}
});
shot('A061-perspective-snap',120,({D,B,T,R,L,G,S,P,A})=>{
 B('#e6d8c7');heading(T,'風を切って登場');
 G('hero',570,300,780,450);poly(L,'backplate',0,0,780,450,[[0,.08],[1,0],[.93,1],[.05,.95]],red,{parentId:'hero',z:1});T('word',30,40,720,370,'参戦！',190,white,{parentId:'hero',fontPreset:'roundedBlack',z:2});
 S('hero',f=>{let q=out(p(f,15,35)),tail=1-q;return{x:1050*tail,y:-220*tail,scale:1+.8*tail,scaleX:1-.30*tail,scaleY:1+.20*tail,rotation:-28*tail+5*Math.sin(Math.PI*p(f,35,45))}},1,[15,35,45]);
 for(let i=0;i<18;i++){let y=170+i*45;P('speed'+i,[[1200+(i%4)*90,y],[1920,y-100]],ink,5,15,35,undefined,{z:0});}A('snap','accent',35,40,.3);
});
shot('A062-impact-propagation',140,({D,B,T,R,L,G,S,V,A})=>{
 B('#23303e');heading(T,'衝撃が周囲に伝わる',white);
 for(let i=0;i<5;i++){let id='tile'+i,x=160+i*320;G(id,x,365,300,350);R(id+'bg',0,0,300,350,i===2?red:'#5a737a',{parentId:id,z:2});I(L,id+'icon',i===2?'shield':'file',75,100,150,'white',{parentId:id,z:3});const a=36+Math.abs(i-2)*5;S(id,f=>{let hit=Math.sin(Math.PI*p(f,a,a+23));return{x:(i-2)*70*hit,y:i===2?-540*(1-out(p(f,20,36))):0,rotation:(i-2)*5*hit,scale:1+(i===2?.1:.035)*hit}},2,[20,36,a,a+23]);}
 V('ring','shockwave',36,66,{x:950,y:540,radius:850,count:1,color:amber,opacity:.8});V('dust','particles',36,61,{x:950,y:590,radius:550,count:40,color:amber,opacity:.65,seed:84});A('boom','accent',36,41,.4);
});
shot('A063-fracture',156,({D,B,T,R,L,G,S,A})=>{
 B(black);const size=142;for(let i=0;i<25;i++){let r=Math.floor(i/5),c=i%5,x=605+c*size,y=185+r*size,id='frag'+i,a=5+(Math.abs(r-2)+Math.abs(c-2))*6;G(id,x,y,size-3,size-3);R(id+'bg',0,0,size-3,size-3,(r===2||c===2)?cyan:'#344a63',{parentId:id,z:1});
 S(id,f=>{let q=out(p(f,a,a+36)),d=easein(p(f,113,155));let dx=(seed(i)-.5)*1100,dy=(seed(i+33)-.5)*700;return{x:dx*(1-q)+(c-2)*350*d,y:dy*(1-q)+(r-2)*280*d,rotation:(seed(i+80)-.5)*220*(1-q)+90*d*(c-2)/2,scale:.45+.55*q,opacity:out(p(f,a,a+12))}},2,[a,a+36,113,155]);}
 T('title',410,425,1100,230,'再構築',145,black,{from:75,to:113,fontPreset:'roundedBlack',z:9});A('assemble','accent',75,80,.25);
});
shot('A064-speed-ramp-freeze',158,({D,B,T,R,L,G,K,P,A,V})=>{
 B('#f1eee5');heading(T,'一瞬を止めて確認する');G('belt',0,0,1920,1080);
 for(let i=0;i<7;i++){let x=-1160+i*550;R('card'+i,x,300,490,420,i===4?'#dbe8dc':'#ffffff',{parentId:'belt',z:1});I(L,'icon'+i,i===4?'mail':'file',x+150,370,190,'ink',{parentId:'belt',z:2});T('label'+i,x,595,490,90,i===4?'要確認':'記録 '+(i+1),52,i===4?red:ink,{parentId:'belt',z:3});}
 K('belt',[{f:0,x:820,y:0,ease:'linear'},{f:42,x:-325,y:0,ease:'hold'},{f:109,x:-325,y:0,ease:'easeIn'},{f:135,x:-1250,y:0,ease:'linear'},{f:157,x:-1850,y:0}]);
 const circle=Array.from({length:48},(_,i)=>[960+260*Math.cos(i*2*Math.PI/47),510+245*Math.sin(i*2*Math.PI/47)]);P('mark',circle,red,12,44,109,[44,58],{z:8});T('pause',100,820,1720,110,'一時停止：ここが重要',73,red,{from:60,to:109,fontPreset:'keifont',z:9});V('shutter','flash',42,45,{opacity:.6,color:'#ffffff'});A('click','key',42,45,.2);
});
shot('A065-spotlight-title',170,({D,B,T,O,S})=>{
 B('#17141d');const word=[...'夜明けの記録'],cx=960;for(let i=0;i<word.length;i++){let x=270+i*230;T('base'+i,x,390,230,240,word[i],170,'#27242d');T('lit'+i,x,390,230,240,word[i],170,white,{z:2});S('lit'+i,f=>{let spot=960+730*Math.sin(f*.085)*Math.exp(-f/65);return{opacity:Math.max(smooth(p(f,100,132)),Math.max(0,1-Math.abs(x+115-spot)/310))}},2,[100,132]);}
 O('lamp',935,160,50,'#f8deaa',{opacity:.45});S('lamp',f=>({x:730*Math.sin(f*.085)*Math.exp(-f/65)}),2);T('sub',320,810,1280,100,'光が記憶を照らす',58,'#b7a9b4',{from:135});
});
shot('A066-riso-impact',120,({D,B,T,R,S,A})=>{
 B('#efe5d4');heading(T,'印刷物の衝撃表現');T('pink',150,310,1620,390,'異議あり！',225,'#df5c91',{fontPreset:'roundedBlack',to:76,opacity:.78});T('blue',150,310,1620,390,'異議あり！',225,'#3262ad',{fontPreset:'roundedBlack',to:76,opacity:.78});
 for(let [id,d] of [['pink',1],['blue',-1]])S(id,f=>{let q=out(p(f,16,26)),t=Math.max(0,f-26);return{scale:.75+.25*q,x:d*50*Math.cos(t*.35)*Math.exp(-t/17)*q,y:-420*(1-q)}},1,[16,26],0,76);
 T('final',150,310,1620,390,'異議あり！',225,'#39325b',{from:76,fontPreset:'roundedBlack'});R('line',390,760,1140,16,'#df5c91',{from:76});A('hit','accent',26,31,.25);A('register','key',76,79,.2);
});
shot('A067-tear-streak',135,({D,B,T,R,S,A})=>{
 B('#11222d');for(let i=0;i<16;i++){let y=i*67.5;for(let n=0;n<2;n++){let id='stripe'+n+'-'+i,a=n===0?0:54,b=n===0?54:D;R(id,90,y,1740,67.5,n===0?(i%2?'#2f5665':'#365f70'):(i%2?'#355c4a':'#426f58'),{from:a,to:b,shape:{kind:'rect',fill:n===0?(i%2?'#2f5665':'#365f70'):(i%2?'#355c4a':'#426f58')}});S(id,f=>({x:f>=42&&f<66?(seed(i*311+f*17)-.5)*230*Math.sin(Math.PI*p(f,42,66)):0}),1,[42,54,66],a,b);}}
 T('before',220,360,1480,300,'通信途絶',165,white,{to:54,z:10,fontPreset:'roundedBlack'});T('after',220,360,1480,300,'通信復旧',165,white,{from:54,z:10,fontPreset:'roundedBlack'});S('before',f=>({x:f>=42?(seed(f)-.5)*130:0}),1,[42],0,54);S('after',f=>({x:f<66?(seed(f)-.5)*130:0}),1,[66],54,D);A('tear','erase',54,59,.3);
});
shot('A068-scanline-assemble',156,({D,B,T,R,G,L,S,P,A})=>{
 B('#183653');heading(T,'設計図から完成画面へ',white);
 for(let i=0;i<6;i++){let x=190+i%3*520,y=230+Math.floor(i/3)*340,a=25+Math.floor(i/3)*32+i%3*4,land=a+14,id='part'+i;P('slot'+i,[[x,y],[x+480,y],[x+480,y+290],[x,y+290],[x,y]],'#648caa',3);G(id,x,y,480,290,{from:a});R(id+'bg',0,0,480,290,'#e5eee9',{parentId:id,from:a,z:2});I(L,id+'icon',['computer','server','mail','folder','shield','lock'][i],170,40,140,'ink',{parentId:id,from:a,z:3});T(id+'text',20,195,440,70,['端末','サーバー','通信','資料','防御','認証'][i],44,ink,{parentId:id,from:a,z:3});S(id,f=>({x:(i%2===0?-950:950)*(1-out(p(f,a,land))),opacity:out(p(f,a,a+6)),scale:1+.055*Math.sin(Math.PI*p(f,land,land+10))}),2,[land,land+10],a,D);A('fit'+i,'key',land,land+3,.13);}
 R('scan',100,180,1720,7,cyan,{from:12,to:100,z:8});S('scan',f=>({y:790*p(f,12,99)}),1,[],12,100);
});
shot('S016-dark-math',180,({D,B,T,R,P,O,S})=>{
 B('#10151d');heading(T,'直角三角形の関係',white);for(let i=0;i<13;i++)P('v'+i,[[160+i*130,200],[160+i*130,900]],'#28323d',2);for(let i=0;i<6;i++)P('h'+i,[[160,250+i*130],[1720,250+i*130]],'#28323d',2);
 P('a',[[400,800],[960,800]],cyan,12,15,D,[15,38]);P('b',[[960,800],[960,380]],amber,12,38,D,[38,61]);P('c',[[400,800],[960,380]],violet,12,61,D,[61,85]);T('three',450,815,440,90,'4',72,cyan,{from:38});T('four',980,520,160,150,'3',72,amber,{from:61});T('five',580,475,170,120,'5',72,violet,{from:85});T('formula',1120,300,680,450,'3² + 4² = 5²',86,white,{from:100});
});
shot('S017-risograph',180,({D,B,T,O,R,S,L})=>{
 B('#f1e9d7');heading(T,'色が重なる、意味が重なる');const colors=['#4c76ad','#e2b344','#cf6386'];for(let i=0;i<3;i++){let a=15+i*28,x=400+i*270;O('print'+i,x,270,520,colors[i],{from:a,opacity:.66});S('print'+i,f=>({x:12*Math.sin((f-a)*.3)*Math.exp(-(f-a)/16),y:-550*(1-out(p(f,a,a+15)))}),2,[a+15],a,D);}for(let i=0;i<90;i++)O('grain'+i,120+seed(i)*1680,180+seed(i+220)*780,3+seed(i+99)*8,'#6e665a',{opacity:.11,z:6});T('name',120,840,1680,130,'三つの版、ひとつの絵',85,ink,{from:108,fontPreset:'keifont'});
});
shot('S018-papercut',180,({D,B,T,R,L,O,G,K,S})=>{
 B('#192a49');O('moon',1260,130,260,'#e9e0bc');poly(L,'far',0,250,1920,650,[[0,.65],[.18,.1],[.4,.58],[.62,.18],[.82,.55],[1,.2],[1,1],[0,1]],'#394768');poly(L,'mid',0,420,1920,600,[[0,.42],[.2,.05],[.39,.48],[.64,.18],[.9,.6],[1,.4],[1,1],[0,1]],'#263a51');R('ground',0,850,1920,230,'#162d36');G('traveler',170,620,130,230);O('head',38,0,54,'#d7735d',{parentId:'traveler',z:3});poly(L,'body',0,48,130,150,[[.5,0],[.78,.25],[1,1],[0,1],[.22,.25]],'#d7735d',{parentId:'traveler',z:3});R('leg1',38,182,20,46,'#d7735d',{parentId:'traveler',z:3});R('leg2',75,182,20,46,'#d7735d',{parentId:'traveler',z:3});
 const keys=[];for(let f=0;f<180;f+=3)keys.push({f,x:1300*p(f,8,154),y:f%6===0?0:-8,ease:'hold'});keys.push({f:179,x:1300,y:0});K('traveler',keys);R('house',1560,610,230,240,'#d9cfb4');poly(L,'roof',1530,530,290,110,[[0,1],[.5,0],[1,1]],'#d9cfb4');R('window',1640,660,75,100,amber,{from:100,z:5});T('title',100,60,1350,140,'月の下を歩く',91,'#e9e0bc',{align:'left',fontPreset:'keifont'});
});
shot('S019-symmetry-pastel',180,({D,B,T,R,O,G,S,A})=>{
 B('#dfc8c8');R('room',140,150,1640,790,'#f3e5ce',{shape:{kind:'rect',fill:'#f3e5ce',stroke:'#bd9e9c',strokeWidth:8}});for(let i=0;i<2;i++){let x=i===0?280:1380;R('window'+i,x,270,260,300,'#b3d6cf');R('frame'+i,x+125,270,10,300,'#f4e9d5');R('frameH'+i,x,415,260,10,'#f4e9d5');O('lamp'+i,x+90,650,80,'#bd847e');}
 T('chapter',575,210,770,150,'第一章',85,'#9a5a61',{fontPreset:'keifont'});R('card',600,410,720,300,'#ffffff');T('title',620,410,680,300,'小さな発見',105,'#855b63',{fontPreset:'keifont'});for(let i=0;i<2;i++){let id='curtain'+i;R(id,i*960,0,960,1080,'#955b66',{to:40,z:20});S(id,f=>({x:(i===0?-1:1)*980*out(p(f,2,39))}),2,[2,39],0,40);}A('open','key',3,6,.15);
});
shot('S020-monumental-scifi',210,({D,B,T,R,O,L,S})=>{
 B('#13151d');for(let i=0;i<15;i++)O('halo'+i,960-(900-i*45)/2,460-(900-i*45)/2,900-i*45,'#c38b4a',{opacity:.025});R('horizon',0,790,1920,4,amber);for(let i=0;i<3;i++){let x=250+i*560,h=[800,1050,870][i];R('monolith'+i,x,790-h,420,h,'#0e1118',{z:2});R('edge'+i,x+410,790-h,5,h,'#d59b55',{from:30+i*24,z:3,opacity:.75});}
 I(L,'human','person',915,750,42,'white',{z:5});T('name',160,875,1600,130,'静寂の門',110,white,{from:90,fontPreset:'keifont'});S('@camera',f=>cam(1+.08*p(f,0,209),960,570),3);
});
// Original 22-second Japanese intertitle short: a complete six-beat story, not a montage of unrelated demos.
shot('P001-last-signal',660,({D,B,T,R,O,L,G,S,K,P,V,A})=>{
 B('#0c1425');A('score','lunar-score',0,D,.8);
 // 0–3s: three teaser images, then black and title. No strobing.
 O('teaser-moon',680,170,570,'#b6cad5',{to:30});T('teaser-text',130,830,1660,120,'月面基地  第七観測所',66,white,{to:30});
 R('teaser-monitor',280,190,1360,680,'#243946',{from:30,to:60});T('teaser-alert',300,310,1320,420,'通信途絶',185,'#e67b70',{from:30,to:60,fontPreset:'roundedBlack'});
 T('title',130,300,1660,360,'最後の信号',180,white,{from:72,to:153,fontPreset:'keifont'});T('subtitle',160,720,1600,90,'架空のSF短編',45,'#93afbf',{from:96,to:153});
 // Scene 2: observatory on a moon horizon. Stars and silhouette are original geometry.
 for(let i=0;i<48;i++)star(O,'star'+i,80+seed(i)*1760,40+seed(i+120)*630,3+seed(i+32)*4,{from:153,to:270});
 O('planet',1160,50,520,'#5d7c9b',{from:153,to:270});poly(L,'terrain',0,620,1920,460,[[0,.3],[.17,.11],[.35,.4],[.59,.15],[.8,.32],[1,.04],[1,1],[0,1]],'#38424e',{from:153,to:270});R('base',660,560,600,225,'#a0aeb4',{from:153,to:270,z:2});R('base-window',720,610,480,58,'#d7bc73',{from:153,to:270,z:3});P('antenna',[[960,560],[960,380],[1050,320]],'#c5d5dd',10,153,270,undefined,{z:3});O('beacon',1037,307,26,amber,{from:153,to:270,z:4});S('beacon',f=>({opacity:.25+.75*Math.sin(Math.PI*((f-153)%30)/30)}),2,[],153,270);
 T('card2',100,840,1720,145,'地球との通信が、突然途絶えた。',69,white,{from:168,to:270});
 // Scene 3: live waveform freezes, revealing a repeating pulse.
 R('monitor',110,130,1700,710,'#122f39',{from:270,to:390});for(let i=0;i<7;i++)P('mg'+i,[[180,230+i*85],[1740,230+i*85]],'#2a5058',2,270,390);
 const samples=Array.from({length:58},(_,i)=>[180+i*1560/57,510-210*Math.exp(-Math.pow((i-15)/2.2,2))-210*Math.exp(-Math.pow((i-33)/2.2,2))-210*Math.exp(-Math.pow((i-51)/2.2,2))]);P('signal',samples,cyan,8,275,390,[275,315],{z:4});T('found',160,150,1600,100,'微弱なパルスを検出',63,cyan,{from:315,to:390,z:5});P('circle',Array.from({length:40},(_,i)=>[1080+190*Math.cos(i*2*Math.PI/39),430+220*Math.sin(i*2*Math.PI/39)]),amber,9,320,390,[320,337],{z:6});A('detect','accent',315,320,.3);T('card3',100,880,1720,125,'だが、同じ間隔で光が戻ってくる。',66,white,{from:329,to:390});
 // Scene 4: break through interference with a single anime-style impulse.
 for(let i=0;i<24;i++){let angle=i*Math.PI/12;P('radial'+i,[[960+260*Math.cos(angle),540+260*Math.sin(angle)],[960+1150*Math.cos(angle),540+1150*Math.sin(angle)]],'#91bfc8',4,390,470,undefined,{z:1});}
 poly(L,'pulse',780,355,360,360,[[.5,0],[1,.5],[.5,1],[0,.5]],cyan,{from:390,to:480,z:2});S('pulse',f=>({scale:.22+1.2*out(p(f,390,435)),rotation:90*out(p(f,390,435))}),2,[435],390,480);
 V('burst','shockwave',435,465,{x:960,y:535,radius:1000,color:cyan,count:1,opacity:.75});A('bursthit','accent',435,440,.42);T('card4',110,860,1700,130,'最後の電力を、送信機に。',74,white,{from:446,to:480});
 // Scene 5: signal travels to Earth. A matching arc head and trail.
 O('moon-small',240,360,270,'#a7b3bb',{from:480,to:600});O('earth',1380,290,410,'#457d9d',{from:480,to:600});poly(L,'continent',1435,345,240,260,[[.05,.2],[.4,0],[.8,.15],[.65,.4],[.95,.65],[.55,.9],[.25,.65],[.1,.8]],'#75ad86',{from:480,to:600,z:2});
 let route=Array.from({length:45},(_,i)=>[510+i*870/44,490-195*Math.sin(Math.PI*i/44)]);P('beam',route,'#6ca5aa',17,490,600,[490,550]);P('beam-core',route,white,5,490,600,[490,550],{z:3});let g=pathGeometry(route.map(([x,y])=>({x,y})),'polyline');O('head',500,480,20,white,{from:490,to:551,z:4});S('head',f=>{let q=samplePath(g,p(f,490,550));return{x:q.x-510,y:q.y-490}},2,[550],490,551);V('arrival','shockwave',550,580,{x:1585,y:495,radius:350,count:1,color:cyan,opacity:.5});A('received','key',550,555,.25);T('card5',100,850,1720,130,'地球に、届いた。',85,white,{from:555,to:600});
 // Scene 6: quiet resolution; title card held for reading.
 T('end',130,285,1660,290,'応答あり。',176,'#cfe9e5',{from:600,fontPreset:'keifont'});T('final',130,625,1660,150,'「こちら地球。聞こえている。」',72,white,{from:607});A('endtone','accent',600,605,.12);
});
function wav(seconds,fn){const rate=48000,n=Math.round(seconds*rate),b=Buffer.alloc(44+2*n);b.write('RIFF',0);b.writeUInt32LE(36+2*n,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(clamp((fn(i/rate)+1)/2)*65534-32767),44+2*i);return b;}
await preparePictograms();
await mkdir(OUT,{recursive:true});await mkdir(PUB,{recursive:true});
await writeFile(PUB+'/silence.wav',wav(1/30,()=>0));
for(const [name,hz] of [['key',1500],['erase',650],['accent',950]])await writeFile(PUB+'/'+name+'.wav',wav(5/30,t=>.65*Math.exp(-45*t)*Math.sin(2*Math.PI*hz*t)));
// Original 22-second score: quiet minor arpeggios, low pulse, a final major resolution.
await writeFile(PUB+'/lunar-score.wav',wav(22,t=>{
 const beat=Math.floor(t*2),u=t*2-beat,env=Math.min(1,t*3,Math.max(0,(22-t)*2));
 const chord=t<8?[110,130.813,164.814,220]:t<16?[87.307,110,130.813,174.614]:[130.813,164.814,195.998,261.626];
 const note=chord[beat%4],decay=Math.exp(-5*u);
 return env*(.14*Math.sin(2*Math.PI*chord[0]*t)+.13*decay*Math.sin(2*Math.PI*note*2*t)+.06*decay*Math.sin(2*Math.PI*note*4*t)+.08*Math.exp(-11*u)*Math.sin(2*Math.PI*(52*t+2*Math.sin(t))));
}));
const report=[];
for(const x of fixtures){
 const stage=compileStage(x.plan,x.legacy,manifest);let states=0,paths=0;
 for(let f=0;f<x.D;f++){const graph=graphAt(stage.layers,stage.effects,stage.motionTracks??[],f);for(const l of visibleLayers(stage,f)){if(l.type==='path'){const v=graph.path(l.id);if(!Number.isFinite(v.length)||v.visible<0||v.visible>1)throw Error('path '+l.id);paths++;}else{const v=graph.state(l.id);if(!v.matrix.every(Number.isFinite)||!Number.isFinite(v.opacity))throw Error('state '+l.id);states++;}}}
 for(const t of stage.audioTracks)t.renderSrc='ascensionjp4/'+t.asset+'.wav';
 await writeFile(OUT+'/'+x.id+'.json',JSON.stringify(stage,null,2));report.push({id:x.id,status:'PASS',frames:stage.durationInFrames,layers:stage.layers.length,tracks:stage.motionTracks?.length??0,states,paths,audio:stage.audioTracks.length});console.log(JSON.stringify(report.at(-1)));
}
await writeFile(OUT+'/report.json',JSON.stringify(report,null,2));
