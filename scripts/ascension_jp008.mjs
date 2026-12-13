// ASCENSION JAPANESE REEL 008 / STYLE REEL 008 — original geometric research fixtures.
// No engine changes or upstream media. Run from the repository root.
import {mkdir,writeFile} from 'node:fs/promises';
import {iconAsset,iconAssets,preparePictograms} from './ascension_pictograms.mjs';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {motionAt} from '../src/keyframes.mjs';
import {graphAt,pathGeometry,samplePath} from '../src/graph.mjs';

const OUT='out/ascension-jp-008', PUB='public/ascensionjp8';
const clamp=x=>Math.max(0,Math.min(1,x)), p=(f,a,b)=>clamp((f-a)/(b-a)), smooth=x=>x*x*(3-2*x), out=x=>1-(1-x)**3, mix=(a,b,t)=>a+(b-a)*t;
const manifest={version:1,actors:[],assets:[...iconAssets,{id:'season-score',kind:'music',path:'ascensionjp8/season-score.wav',source:'ORPHEUS original synthesized score',license:'original fixture',credit:'ORPHEUS'},{id:'beat-score',kind:'music',path:'ascensionjp8/beat-score.wav',source:'ORPHEUS original synthetic beat',license:'original fixture',credit:'ORPHEUS'},...['key','erase','accent'].map(id=>({id,kind:'sfx',path:'ascensionjp8/'+id+'.wav',source:'ORPHEUS original synthetic fixture',license:'original fixture',credit:'ORPHEUS'}))]};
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
 fixtures.push({id,D,plan:{version:1,speech:[{line:0,gain:0,gapAfterFrames:D-1}],layers,motionTracks,visualEffects,audio},legacy:{scenes:[{speaker:'a',text:'silent research fixture',audioFrames:1,mouth:[0],audio:'ascensionjp8/silence.wav'}]}});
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




shot('A098-aurora-bloom',156,({D,B,T,R,O,S})=>{
 B('#ececec');for(let i=0;i<18;i++){let d=1600-i*65;O('purple'+i,640-d/2,1100-d/2,d,'#7355ba',{opacity:.055,z:1});S('purple'+i,f=>({y:-460*out(p(f,6,86)),scale:1+.15*out(p(f,6,86)),opacity:1-.6*smooth(p(f,89,100))}),2,[86,89,100]);O('orange'+i,1270-d*.35,1120-d*.35,d*.7,'#db9064',{opacity:.06,z:2});S('orange'+i,f=>({y:-400*out(p(f,6,86)),x:95*Math.sin(f*.08),opacity:1-.6*smooth(p(f,89,100))}),2,[86,89,100]);}
 R('night',0,0,1920,1080,'#10111d',{from:89,z:4});S('night',f=>({opacity:.84*smooth(p(f,89,100))}),2,[100],89,D);T('before',150,300,1620,300,'静かな日々は続いた。',116,ink,{to:87,z:5});S('before',f=>({opacity:1-smooth(p(f,65,86))}),2,[65],0,87);T('after',150,300,1620,300,'すべてが変わる。',128,white,{from:109,z:6});S('after',f=>({opacity:out(p(f,109,132)),y:45*(1-out(p(f,109,132)))}),2,[132],109,D);
});
shot('A099-avatar-bracket',156,({D,B,T,R,L,G,S,A})=>{
 B(paper);T('stem',100,390,550,200,'チームの',100,ink);T('tail',1250,390,550,200,'役割を担う',90,ink);const pos=f=>[35,70,105].reduce((a,b)=>a+out(p(f,b,b+18)),0);const labels=['企画','調査','制作','検証'];for(let i=0;i<4;i++){let id='actor'+i;G(id,800,350,320,320);I(L,id+'ico',['person','globe','computer','check'][i],0,0,320,i%2?'teal':'ink',{parentId:id,z:2});S(id,f=>{let d=i-pos(f);return{y:d*300,scale:Math.max(.5,1-Math.abs(d)*.36),opacity:Math.max(0,1-Math.abs(d)*1.05)}},2,[35,53,70,88,105,123]);T('label'+i,710,760,500,110,labels[i],75,teal,{from:i?35+(i-1)*35+9:0,to:i===3?D:35+i*35+9,z:5});}
 for(let i=0;i<4;i++){let x=i%2?1160:730,y=i<2?320:690,dx=i%2?-1:1,dy=i<2?1:-1;R('h'+i,x+Math.min(0,dx*65),y,65,8,teal,{z:5});R('v'+i,x,y+Math.min(0,dy*65),8,65,teal,{z:5});}for(let a of [35,70,105])A('tick'+a,'key',a,a+5,.14);
});
shot('A100-beat-theme',150,({D,B,T,R,G,S,A})=>{
 B('#24384b');const themes=[['#24384b','#b3d6cf','静寂'],['#49344a','#ebaa76','躍動'],['#263b44','#9bd6b4','調和'],['#3d3659','#c5b6ea','創造']];const starts=[0,30,60,90];for(let i=0;i<4;i++){let a=starts[i],b=i===3?D:starts[i+1];R('bg'+i,0,0,1920,1080,themes[i][0],{from:a,to:b});R('pill'+i,530,385,860,260,themes[i][1],{from:a,to:b,z:2,shape:{kind:'rect',fill:themes[i][1],radius:.45}});T('word'+i,530,385,860,260,themes[i][2],150,ink,{from:a,to:b,z:3});S('word'+i,f=>({y:100*(1-out(p(f,a,a+7))),opacity:out(p(f,a,a+6))}),1,[a+7],a,b);S('pill'+i,f=>({scaleY:1+.08*Math.sin(Math.PI*p(f,a,a+8))}),2,[a+8],a,b);A('beat'+i,'accent',a,a+5,.25);}
 T('lead',130,130,1660,120,'表現は、ひとつではない。',75,white,{z:5});
});
shot('A101-soft-word-reveal',120,({D,B,T,R,S})=>{
 B(paper);R('rule',140,160,1640,5,red);const terms=[['知識を',170,340,450],['映像に',640,340,450],['変える。',1120,340,650]];terms.forEach(([t,x,y,w],i)=>{let a=10+i*5;T('word'+i,x,y,w,230,t,123,i===2?red:ink,{from:a,align:'left'});S('word'+i,f=>{let q=out(p(f,a,a+25));return{y:65*(1-q),opacity:q}},2,[a+25],a,D);});T('sub',180,660,1560,150,'伝えるための、もうひとつの方法。',65,ink,{from:33,align:'left'});S('sub',f=>({opacity:out(p(f,33,60)),y:26*(1-out(p(f,33,60)))}),2,[60],33,D);
});
shot('A102-brand-ink',120,({D,B,T,P,G,R,S,A})=>{
 B('#f1e9da');P('v',[[960,190],[960,890]],ink,4,0,34,[0,10]);P('h',[[230,540],[1690,540]],ink,4,8,34,[8,18]);G('lockup',0,0,1920,1080);[...'ORPHEUS'].forEach((c,i)=>{let a=10+i*3;T('letter'+i,270+i*195,350,195,270,c,170,ink,{parentId:'lockup',from:a,z:2,fontPreset:'roundedBlack'});S('letter'+i,f=>({scale:1+.48*(1-out(p(f,a,a+12))),opacity:out(p(f,a,a+12))}),2,[a+12],a,D);});[...'知識を物語へ'].forEach((c,i)=>T('sub'+i,650+i*100,670,100,120,c,65,teal,{parentId:'lockup',from:38+i*2,z:3}));S('lockup',f=>({y:-80*smooth(p(f,105,119)),scale:1-.1*smooth(p(f,105,119)),opacity:1-smooth(p(f,105,119))}),2,[105]);A('press','accent',40,45,.15);
});
shot('A103-data-landscape',180,({D,B,T,P,O,S})=>{
 B('#142638');const center=[[960,1080],[960,720],[1090,540],[1280,390]];P('main',center,cyan,13,0,D,[0,50]);for(let i=0;i<10;i++){let x=i<5?0:1920,y=1050-(i%5)*135,a=10+i*4;const pts=[[x,y],[mix(x,950,.35),y-40],[mix(x,1060,.75),y-100],[1090,540],[1280,390]];P('flow'+i,pts,i%2?'#5d91aa':'#3e6f83',4,a,D,[a,a+38]);if(i%2===0)T('tag'+i,Math.max(80,Math.min(1580,mix(x,960,.55))),y-120,220,55,'DATA '+String(i+1).padStart(2,'0'),32,white,{from:a+38});}S('@camera',f=>cam(1+.22*smooth(p(f,0,179)),mix(960,1120,p(f,0,179)),mix(650,530,p(f,0,179))),3);T('title',100,75,1720,140,'情報は、ひとつの流れになる。',81,white,{from:116,screenSpace:true,z:10});
});
shot('A104-doc-park',180,({D,B,T,R,G,P,S,A})=>{
 B('#e5e9e2');G('doc',250,110,1040,860);R('page',0,0,1040,860,'#ffffff',{parentId:'doc'});T('head',70,45,900,120,'点検記録',90,ink,{parentId:'doc',z:2});for(let i=0;i<9;i++)R('line'+i,90,230+i*60,790-(i%3)*75,10,'#a3b3ad',{parentId:'doc',z:2});S('doc',f=>({x:-550*smooth(p(f,8,42)),scale:1-.08*smooth(p(f,8,42))}),2,[8,42]);for(let i=0;i<3;i++){let a=50+i*39,y=200+i*245;R('pill'+i,810,y,950,160,'#ffffff',{from:a,z:3,shape:{kind:'rect',fill:'#ffffff',stroke:teal,strokeWidth:5,radius:.4}});T('text'+i,835,y,900,160,['対象を明確に','記録を確認','結果を保存'][i],76,ink,{from:a+8,z:4});P('lead'+i,[[390,390+i*60],[650,390+i*60],[810,y+80]],teal,5,a+8,Math.min(D,a+40),[a+8,a+18],{z:2});S('pill'+i,f=>({scale:.9+.1*out(p(f,a,a+12))+.04*Math.sin(Math.PI*p(f,a+8,a+18)),opacity:out(p(f,a,a+6))}),2,[a+12,a+18],a,D);A('tap'+i,'key',a+8,a+13,.13);}
});
shot('A105-glass-input',120,({D,B,T,R,O,G,S})=>{
 B('#e7e4de');for(let i=0;i<12;i++){let d=1050-i*65;O('light'+i,1280-d/2,600-d/2,d,'#dba16a',{opacity:.055});S('light'+i,f=>({opacity:1-smooth(p(f,15,84))}),2,[15,84]);}G('input',190,390,1540,260);R('base',0,0,1540,260,'#f8f8f5',{parentId:'input',z:1,shape:{kind:'rect',fill:'#f8f8f5',radius:.48,stroke:'#bfcac6',strokeWidth:4}});O('warm',1260,20,220,'#e6b27e',{parentId:'input',z:2});S('warm',f=>({opacity:1-smooth(p(f,15,84))}),2,[15,84]);[...'今日の記録をまとめてください'].forEach((c,i)=>T('char'+i,58+i*74,0,74,260,c,69,ink,{parentId:'input',from:12+i*3,z:3}));for(let i=0;i<5;i++)R('wave'+i,1320+i*22,75+(i%3)*15,12,110-(i%3)*30,teal,{parentId:'input',z:4});S('input',f=>({scale:1+.25*(1-out(p(f,0,20)))}),2,[20]);
});
shot('A106-lead-word',120,({D,B,T,S})=>{
 B('#1c3241');T('lead',160,350,550,240,'知識',156,white,{fontPreset:'keifont'});S('lead',f=>{let q=smooth(p(f,16,44));return{x:525*(1-q),scale:1+1.3*(1-q),y:-65*q}},2,[16,44]);T('rest',720,285,1040,240,'を物語にする。',137,white,{from:32,align:'left'});S('rest',f=>({x:110*(1-out(p(f,32,53))),opacity:out(p(f,32,53))}),2,[53],32,D);T('sub',180,650,1560,130,'ORPHEUS',80,cyan,{from:53});S('sub',f=>({opacity:out(p(f,53,72))}),2,[72],53,D);
});
shot('A107-neon-marquee',150,({D,B,T,G,S,R})=>{
 B('#131b2b');for(let i=0;i<9;i++)R('brick'+i,0,120*i,1920,3,'#263246');const labels=['調査　分析　調査　分析','構成　制作　構成　制作','検証　公開　検証　公開'];const colors=[cyan,'#eb80b8',amber];for(let row=0;row<3;row++){let id='row'+row;G(id,-1920,110+row*300,5760,260);for(let i=0;i<3;i++)T(id+'text'+i,i*1920,0,1920,260,labels[row],142,colors[row],{parentId:id,z:2,fontPreset:'roundedBlack'});S(id,f=>({x:(row===1?-1:1)*f*9,opacity:(.23+.77*Math.max(0,Math.sin((f-row*14)*Math.PI/21)))*(1-.85*p(f,126+row*5,140+row*3))}),2,[126,140]);}
});
// Five previously unmapped styles. Original artwork only.
shot('S036-era-media',240,({D,B,T,R,L,O,P,S,A})=>{
 B('#e9dfc6');const pts=[[650,540],[810,380],[960,460],[1110,380],[1270,540],[1110,510],[960,650],[810,510],[650,540]];
 const bg=['#e9dfc6','#e5d0a8','#142c23','#302957'],fg=[ink,'#513f2e','#90d8a6','#f0cb87'];for(let i=0;i<4;i++){let a=i*60,b=a+60;R('bg'+i,0,0,1920,1080,bg[i],{from:a,to:b});P('bird'+i,pts,fg[i],i===1?19:12,a,b,[a,a+20],{z:2});T('era'+i,130,820,1660,150,['筆と紙','木版印刷','ブラウン管','デジタル'][i],100,fg[i],{from:a+20,to:b,z:4});if(i===2)for(let j=0;j<30;j++)R('scan'+j,0,j*36,1920,3,'#294b38',{from:a,to:b,z:3,opacity:.6});if(i===3)for(let j=0;j<8;j++)R('pixel'+j,790+j*45,470+(j%3)*45,40,40,fg[i],{from:a+10,to:b,z:3});A('era-hit'+i,'key',a,a+5,.15);}
});
shot('S037-watercolor-field',210,({D,B,T,L,O,P,S})=>{
 B('#dae6e4');O('sun',1420,80,200,'#f0c77d',{opacity:.65});poly(L,'far',0,220,1920,600,[[0,.65],[.22,.12],[.42,.48],[.67,.03],[.86,.45],[1,.19],[1,1],[0,1]],'#a1b6c1',{opacity:.8});poly(L,'field',0,540,1920,540,[[0,.4],[.27,.08],[.6,.32],[1,0],[1,1],[0,1]],'#a9c28b');for(let i=0;i<48;i++){let x=seed(i)*1920,y=740+seed(i+40)*260;O('leaf'+i,x,y,40+seed(i+90)*85,i%2?'#749b72':'#bfd29b',{opacity:.65});S('leaf'+i,f=>({x:12*Math.sin(f*.08-x*.004),rotation:8*Math.sin(f*.08-x*.004)}),3);}for(let i=0;i<80;i++)O('grain'+i,seed(i+300)*1920,seed(i+400)*1080,3+seed(i+500)*9,'#8d9f91',{opacity:.11});T('title',120,90,1320,170,'風の通る丘',114,'#45665e',{fontPreset:'keifont',align:'left'});
});
shot('S038-mineral-mural',180,({D,B,T,R,L,O,P,S})=>{
 B('#d5bd96');for(let i=0;i<70;i++)O('texture'+i,seed(i)*1920,seed(i+100)*1080,8+seed(i+200)*60,'#8f7256',{opacity:.09});for(let i=0;i<12;i++){let x=65+i*155;R('top'+i,x,60,125,24,'#9c6345');R('bottom'+i,x,995,125,24,'#487e72');}
 for(let i=0;i<2;i++){let x=i?1080:240;poly(L,'ribbon'+i,x,240,600,470,[[0,.2],[.2,0],[.45,.35],[.67,.22],[1,.85],[.83,1],[.57,.53],[.35,.72],[.12,.39]],i?'#376c88':'#a6503e',{opacity:.86});S('ribbon'+i,f=>({x:(i?-1:1)*110*out(p(f,0,80)),y:28*Math.sin(f*.04+i)}),3,[80]);}for(let i=0;i<8;i++){let a=2*Math.PI*i/8;O('petal'+i,920+110*Math.cos(a),510+110*Math.sin(a),100,'#589780',{from:50+i*5});}O('center',900,490,120,'#cba354',{from:94,z:2});T('title',130,800,1660,130,'鉱物色と飾り帯',82,'#53392e',{from:110});
});
shot('S039-festive-print',180,({D,B,T,R,L,O,P,S,A})=>{
 B('#a92c2d');for(let i=0;i<12;i++){let x=70+i*150,a=i*3;P('top'+i,[[x,90],[x+90,90],[x+90,145],[x+30,145],[x+30,115],[x+65,115]],'#d9af59',6,a,D,[a,a+9]);P('bottom'+i,[[x,935],[x+90,935],[x+90,990],[x+30,990],[x+30,960],[x+65,960]],'#d9af59',6,a,D,[a,a+9]);}for(let i=0;i<2;i++){let x=i?1390:230;for(let j=0;j<8;j++){let a=2*Math.PI*j/8;O('flower'+i+'-'+j,x+100*Math.cos(a),495+100*Math.sin(a),100,'#dbad58',{from:20+j*5});}O('heart'+i,x,495,100,'#e8d1a0',{from:60,z:2});}
 T('title',450,305,1020,420,'福来る',210,'#f5e4b8',{from:32,fontPreset:'roundedBlack',z:4});S('title',f=>({scale:1+.17*(1-out(p(f,32,48))),opacity:out(p(f,32,40))}),2,[48],32,D);R('stamp',1230,740,110,110,'#692e32',{from:95});T('stamptext',1230,740,110,110,'福',75,white,{from:95,z:2});A('stamp-hit','accent',95,100,.2);
});
shot('S040-lacquer-screen',210,({D,B,T,L,R,O,P,S,A})=>{
 B('#161820');const points=[];for(let i=0;i<6;i++){let x=210+i*250,y=245+(i%2)*24;poly(L,'panel'+i,x,y,250,650,[[0,.04],[1,0],[1,.96],[0,1]],i%2?'#303035':'#202127');R('edge'+i,x,y,5,650,'#b79552');points.push([x+125,680-(i%3)*125-i*20]);}
 P('goldpath',points,'#d8b563',11,20,D,[20,128],{z:3});for(let i=0;i<6;i++){let [x,y]=points[i],a=20+i*20;O('inlay'+i,x-22,y-22,44,['#d7b6d4','#9dc9bd','#a9c4e0'][i%3],{from:a,z:4});S('inlay'+i,f=>({scale:1+.15*Math.sin(Math.PI*p(f,a,a+15)),opacity:.75+.25*Math.sin(f*.1+i)}),2,[a+15],a,D);A('point'+i,'key',a,a+5,.1);}T('title',150,75,1620,130,'金の軌跡',98,'#dfbf79',{from:135,fontPreset:'keifont'});T('caption',170,930,1580,80,'折面と螺鈿の図形による近似表現',48,'#e8dec8');
});
function wav(seconds,fn){const rate=48000,n=Math.round(seconds*rate),b=Buffer.alloc(44+2*n);b.write('RIFF',0);b.writeUInt32LE(36+2*n,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(clamp((fn(i/rate)+1)/2)*65534-32767),44+2*i);return b;}
await preparePictograms();
await mkdir(OUT,{recursive:true});await mkdir(PUB,{recursive:true});
await writeFile(PUB+'/silence.wav',wav(1/30,()=>0));
for(const [name,hz] of [['key',1500],['erase',650],['accent',950]])await writeFile(PUB+'/'+name+'.wav',wav(5/30,t=>.65*Math.exp(-45*t)*Math.sin(2*Math.PI*hz*t)));



const beatSound=t=>{const u=t%0.5;return .52*Math.exp(-15*u)*Math.sin(2*Math.PI*(54*u+3*(1-Math.exp(-40*u))))+.08*Math.exp(-25*u)*Math.sin(2*Math.PI*1500*u);};
await writeFile(PUB+'/beat-score.wav',wav(6,beatSound));
await writeFile(PUB+'/season-score.wav',wav(24,t=>{let k=Math.floor(t*4),u=t*4-k,n=[261.626,329.628,391.995,523.251,293.665,349.228,440,587.33][k%8];return Math.min(1,t*8,Math.max(0,(24-t)*2))*(.13*Math.exp(-5*u)*Math.sign(Math.sin(2*Math.PI*n*t))+.06*Math.sin(2*Math.PI*130.813*t)+.24*beatSound(t));}));
const report=[];
for(const x of fixtures){
 const stage=compileStage(x.plan,x.legacy,manifest);let states=0,paths=0;
 for(let f=0;f<x.D;f++){const graph=graphAt(stage.layers,stage.effects,stage.motionTracks??[],f);for(const l of visibleLayers(stage,f)){if(l.type==='path'){const v=graph.path(l.id);if(!Number.isFinite(v.length)||v.visible<0||v.visible>1)throw Error('path '+l.id);paths++;}else{const v=graph.state(l.id);if(!v.matrix.every(Number.isFinite)||!Number.isFinite(v.opacity))throw Error('state '+l.id);states++;}}}
 for(const t of stage.audioTracks)t.renderSrc='ascensionjp8/'+t.asset+'.wav';
 await writeFile(OUT+'/'+x.id+'.json',JSON.stringify(stage,null,2));report.push({id:x.id,status:'PASS',frames:stage.durationInFrames,layers:stage.layers.length,tracks:stage.motionTracks?.length??0,states,paths,audio:stage.audioTracks.length});console.log(JSON.stringify(report.at(-1)));
}
await writeFile(OUT+'/report.json',JSON.stringify(report,null,2));
