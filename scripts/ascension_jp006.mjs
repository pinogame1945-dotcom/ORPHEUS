// ASCENSION JAPANESE REEL 006 / STYLE REEL 006 — original geometric research fixtures.
// No engine changes or upstream media. Run from the repository root.
import {mkdir,writeFile} from 'node:fs/promises';
import {iconAsset,iconAssets,preparePictograms} from './ascension_pictograms.mjs';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {motionAt} from '../src/keyframes.mjs';
import {graphAt,pathGeometry,samplePath} from '../src/graph.mjs';

const OUT='out/ascension-jp-006', PUB='public/ascensionjp6';
const clamp=x=>Math.max(0,Math.min(1,x)), p=(f,a,b)=>clamp((f-a)/(b-a)), smooth=x=>x*x*(3-2*x), out=x=>1-(1-x)**3, mix=(a,b,t)=>a+(b-a)*t;
const manifest={version:1,actors:[],assets:[...iconAssets,{id:'harbor-score',kind:'music',path:'ascensionjp6/harbor-score.wav',source:'ORPHEUS original synthesized score',license:'original fixture',credit:'ORPHEUS'},...['key','erase','accent'].map(id=>({id,kind:'sfx',path:'ascensionjp6/'+id+'.wav',source:'ORPHEUS original synthetic fixture',license:'original fixture',credit:'ORPHEUS'}))]};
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
 fixtures.push({id,D,plan:{version:1,speech:[{line:0,gain:0,gapAfterFrames:D-1}],layers,motionTracks,visualEffects,audio},legacy:{scenes:[{speaker:'a',text:'silent research fixture',audioFrames:1,mouth:[0],audio:'ascensionjp6/silence.wav'}]}});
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


shot('A078-assemble-type',168,({D,B,T,R,G,S,A})=>{
 B(navy);for(let i=0;i<12;i++)R('grid'+i,80+i*147,0,2,1080,'#314950',{to:52});const boxes=[[120,140,1680,90],[120,265,1040,410],[1200,265,600,410],[120,710,800,230],[960,710,840,230]];
 boxes.forEach(([x,y,w,h],i)=>{let a=6+i*8,id='panel'+i;R(id,x,y,w,h,i===0?'#65818a':'#34515e',{from:a});S(id,f=>({x:(i%2?450:-450)*(1-out(p(f,a,a+18))),y:(i-2)*55*(1-out(p(f,a,a+18))),rotation:(i%2?9:-9)*(1-out(p(f,a,a+18))),opacity:out(p(f,a,a+8))}),2,[a+18],a,D);});
 const labels=[['企画',160,140,68,58],['知識を物語に',180,340,120,63],['構成',1260,365,92,81],['調査',190,765,92,92],['制作',1040,765,92,102]];
 labels.forEach(([word,x,y,size,start],j)=>{[...word].forEach((c,i)=>{let a=start+i*3,id='glyph'+j+'-'+i;T(id,x+i*size,y,size,size*1.45,c,size,white,{from:a,z:4});S(id,f=>{let q=out(p(f,a,a+16));return{x:(seed(i+j*9)-.5)*370*(1-q),y:(seed(i+j*11+32)-.5)*310*(1-q),rotation:(seed(i+j*13+64)-.5)*120*(1-q),scale:.55+.45*q,opacity:q}},2,[a+16],a,D);});});A('lock','accent',136,141,.19);
});
shot('A079-crane-rise',165,({D,B,T,R,O,S,A})=>{
 B('#e8eee9');for(let i=0;i<7;i++){let y=180+i*118;R('row'+i,140,y,1640,104,i===3?'#bad9cc':'#ffffff');T('label'+i,180,y,850,104,['受付','記録','分類','確認','調査','対応','完了'][i],52,ink,{align:'left',z:2});R('track'+i,1110,y+40,560,20,'#d4ded9',{z:2});R('progress'+i,1110,y+40,80+i*65,20,teal,{z:3});}
 T('head',140,55,1640,100,'全体の進行状況',64,ink,{align:'left'});S('@camera',f=>{let q=out(p(f,24,126)),s=mix(2.8,1,q);return cam(s,mix(750,960,q),mix(586,540,q));},2,[24,126]);O('done',1690,180+3*118+31,42,teal,{from:132,z:4});A('settle','key',132,137,.12);
});
shot('A080-document-write',150,({D,B,T,R,L,S,A})=>{
 B('#27323b');R('window',180,120,1560,840,'#faf6ed');R('sidebar',1300,145,400,790,'#e3e8df',{z:1});const lines=[['観測記録',270,210,88,8],['対象：架空の灯台',270,350,56,27],['状態：点灯を確認',270,440,56,46],['備考：定期点検済み',270,530,56,65]];
 lines.forEach(([word,x,y,size,a],j)=>{[...word].forEach((c,i)=>{let k=a+i*2;T('text'+j+'-'+i,x+i*size,y,size,size*1.4,c,size,ink,{from:k,z:2});});});R('highlight',260,431,665,89,'#b5d8bc',{from:77,z:1,opacity:.4});
 T('history',1330,170,340,90,'履歴',58,ink,{z:3});for(let i=0;i<4;i++){let a=84+i*8,y=290+i*140;R('hist'+i,1330,y,340,110,'#ffffff',{from:a,z:2});T('histtext'+i,1340,y,320,110,'記録 '+(i+1),42,ink,{from:a,z:3});S('hist'+i,f=>({y:-35*(1-out(p(f,a,a+8))),opacity:out(p(f,a,a+8))}),2,[a+8],a,D);A('tick'+i,'key',a,a+4,.09);}
 S('@camera',f=>{let q=out(p(f,0,85));return cam(mix(1.45,1,q),mix(770,960,q),mix(385,540,q));},2,[85]);
});
shot('A081-gradient-charge',105,({D,B,T,S,P,A})=>{
 B('#151728');let chars=[...'加速する未来'];const colors=['#55c8d7','#72d3c5','#a7b8ee','#b88cdd','#dd81ba','#e997a8'];chars.forEach((c,i)=>{let x=240+i*240,a=12+i*3;T('base'+i,x,355,240,280,c,205,'#dce5ed',{fontPreset:'roundedBlack'});T('lit'+i,x,355,240,280,c,205,colors[i],{from:a,fontPreset:'roundedBlack',z:2});S('lit'+i,f=>({opacity:out(p(f,a,a+4)),scale:1+.045*Math.sin(Math.PI*p(f,a,a+9))}),2,[a+4,a+9],a,D);});
 for(let i=0;i<3;i++){let a=40+i*17,x=520+i*350;P('spark'+i,[[x,675],[x+28,650],[x+57,677],[x+86,649]],'#bda5e9',5,a,a+7,undefined,{z:4});}A('charge','accent',30,35,.2);
});
shot('A082-letterspace-draw',120,({D,B,T,P,O})=>{
 B('#24384b');O('moon',1440,100,150,'#b9c7c7',{opacity:.65});const glyphs=[[[.05,.55],[.05,1],[.95,1],[.95,.55]],[[.5,0],[.5,1]],[[.05,0],[.05,.55],[0,1]],[[.5,0],[.5,1]],[[.95,0],[.95,1]]];
 // Original hand-authored monoline 山 and 川, simultaneous normalized path drawing.
 glyphs.forEach((pts,i)=>{let gx=i<2?360:1130;P('stroke'+i,pts.map(([x,y])=>[gx+x*430+(i>=2?0:0),275+y*430]),white,16,16,D,[16,68]);});T('label',180,800,1560,110,'山と川',70,white,{from:73});
});
shot('A083-neon-frame',140,({D,B,T,R,L,P,S,A})=>{
 B('#171a2d');for(let i=0;i<4;i++){let x=110+i*45,y=100+i*30,w=1700-i*90,h=880-i*60;P('echo'+i,[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],'#4b3e71',5,5+i*4,112,[5+i*4,29+i*4],{opacity:.5});}
 const a=[[350,540],[350,210],[1570,210],[1570,540]],b=[[350,540],[350,870],[1570,870],[1570,540]];
 for(let i=0;i<2;i++){let pts=i?a:b;P('glow'+i,pts,'#5b4d91',25,8,D,[8,30]);P('core'+i,pts,'#c6b3f3',5,8,D,[8,30],{z:3});}R('pane',367,227,1186,626,'#273951',{from:30});S('pane',f=>({opacity:out(p(f,30,70))}),2,[70],30,D);
 for(let i=0;i<3;i++){let a=45+i*12,x=420+i*380;R('card'+i,x,350,345,355,'#415973',{from:a,z:4});I(L,'ico'+i,['computer','folder','shield'][i],x+92,420,160,'white',{from:a+14,z:5});T('name'+i,x,590,345,90,['入力','整理','確認'][i],53,white,{from:a+14,z:6});S('card'+i,f=>({y:-220*(1-out(p(f,a,a+14))),scale:1+.1*(1-out(p(f,a,a+14))),opacity:out(p(f,a,a+8))}),2,[a+14],a,D);A('fit'+i,'key',a+14,a+18,.1);}
});
shot('A084-tabletop-tilt',120,({D,B,T,R,G,L,S,A})=>{
 B('#253544');G('sheet',260,200,1400,710);R('shadow',12,30,1400,710,'#101f2b',{parentId:'sheet'});R('page',0,0,1400,710,'#f2eee4',{parentId:'sheet',z:1});T('title',60,45,1280,130,'観測ノート',94,ink,{parentId:'sheet',z:2});for(let i=0;i<3;i++){let x=70+i*445;R('box'+i,x,250,400,375,'#d5e3df',{parentId:'sheet',z:2});I(L,'icon'+i,['globe','clock','file'][i],x+110,335,180,'ink',{parentId:'sheet',z:3});}
 S('sheet',f=>{let q=out(p(f,18,67));return{scaleY:.055+.945*q,scale:mix(1.23,1,q),y:100*(1-q),rotation:-4*(1-q)}},1,[18,67],0,D);A('open','accent',67,72,.12);
});
shot('A085-waterfall-wall',180,({D,B,T,R,L,G,S})=>{
 B('#182734');for(let col=0;col<3;col++){let id='wall'+col;G(id,110+col*580,0,540,1080);for(let j=-1;j<6;j++){let y=j*290,n=j+1;R(id+'card'+n,0,y,530,265,(j+col+2)%2?'#dce6df':'#b4c8d0',{parentId:id,z:1});I(L,id+'icon'+n,['computer','file','mail','globe','clock','shield','folder'][n],165,y+40,200,'ink',{parentId:id,z:2});}S(id,f=>({y:(col===1?1:-1)*f*(col===1?1.9:2.5)}),2);}
 R('band',0,790,1920,290,'#182734',{z:7,opacity:.92});T('label',140,830,1640,170,'積み重なる記録',114,white,{z:8,fontPreset:'keifont'});
});
shot('A086-row-embed',120,({D,B,T,R,G,S,A})=>{
 B('#f5f1e8');heading(T,'情報が一覧に収まる');const rows=['名前','日時','対象','状態','担当'];for(let i=0;i<5;i++){let y=230+i*145,a=[12,22,31,39,46][i],id='row'+i;rect(R,'slot'+i,240,y,1440,120,'#e9e6dc','#c4c6be');G(id,240,y,1440,120,{from:a});R(id+'bg',0,0,1440,120,'#ffffff',{parentId:id,from:a,z:2});T(id+'label',40,0,450,120,rows[i],58,ink,{parentId:id,from:a,z:3,align:'left'});R(id+'value',500,45,850-i*85,24,'#a7c8ba',{parentId:id,from:a,z:3});S(id,f=>({y:-170*(1-easein(p(f,a,a+12))),scaleX:1+.06*(1-p(f,a,a+12)),scaleY:1-.22*(1-p(f,a,a+12)),opacity:out(p(f,a,a+4))}),2,[a+12],a,D);R('seam'+i,240,y+116,1440,4,teal,{from:a+12,to:a+25,z:5});S('seam'+i,f=>({scaleX:Math.max(.05,out(p(f,a+12,a+17))),opacity:1-p(f,a+17,a+25)}),1,[a+17],a+12,a+25);A('fit'+i,'key',a+12,a+16,.09);}
});
shot('A087-exploded-view',170,({D,B,T,R,L,G,S,P,A})=>{
 B('#e8ece5');heading(T,'構造を分解して見る');const plate=[[0,.42],[.54,0],[1,.43],[.46,1]];
 for(let i=0;i<4;i++){let y=640-i*60,x=480+i*40,a=18+i*5,id='layer'+i;G(id,x,y,900,225);poly(L,id+'shadow',0,18,900,225,plate,'#7e9698',{parentId:id,z:i*4+1});poly(L,id+'plate',0,0,900,225,plate,['#9bb9aa','#c3d3bc','#7fa4bd','#e6bd72'][i],{parentId:id,z:i*4+2});T(id+'label',250,40,400,125,['土台','通信','処理','表示'][i],50,ink,{parentId:id,z:i*4+3});S(id,f=>{let q=out(p(f,a,a+23))*(1-smooth(p(f,110-i*4,137-i*4)));return{y:-i*120*q,x:i*30*q}},2,[a+23,110-i*4,137-i*4]);}
 T('explain',140,875,1640,120,'四つの役割が、ひとつの仕組みになる。',67,ink,{from:142});A('seat','accent',137,142,.2);
});
shot('S026-tabletop-miniature',180,({D,B,T,R,O,G,S,K,A})=>{
 B('#c5ab88');R('wall',0,0,1920,660,'#cad7cd');R('desk',0,660,1920,420,'#a98b69');R('window',1140,95,500,450,'#e6e3cf');R('mullion1',1380,95,16,450,'#8b9b91');R('mullion2',1140,310,500,15,'#8b9b91');
 for(let i=0;i<3;i++){let x=560+i*340,h=110+i*100;R('step'+i,x,900-h,300,h,['#d4bf96','#c7a780','#af8265'][i]);}
 G('bean',260,740,160,160);O('body',0,0,160,'#e08463',{parentId:'bean',z:4});R('eye1',49,49,13,20,ink,{parentId:'bean',z:5});R('eye2',97,49,13,20,ink,{parentId:'bean',z:5});K('bean',[{f:0,x:0,y:0},{f:25,x:0,y:0,ease:'easeOut'},{f:46,x:350,y:-235},{f:62,x:350,y:-110,ease:'hold'},{f:85,x:350,y:-110,ease:'easeOut'},{f:106,x:690,y:-350},{f:120,x:690,y:-210,ease:'hold'},{f:140,x:690,y:-210,ease:'easeOut'},{f:158,x:1030,y:-455},{f:173,x:1030,y:-310},{f:179,x:1030,y:-310}]);T('title',130,100,900,160,'机の上の小さな冒険',82,ink,{align:'left',fontPreset:'keifont'});for(let a of [62,120,173])A('step'+a,'key',a,a+5,.12);
});
shot('S027-archival',180,({D,B,T,R,L,O,P,S})=>{
 B('#6c5949');for(let i=0;i<11;i++)R('wood'+i,0,i*108,1920,3,'#58483e');R('letter',130,150,770,760,'#e9dcc0');T('head',180,205,660,120,'航海日誌',87,'#604f40');for(let i=0;i<7;i++)R('writing'+i,195,390+i*57,520+(i%3)*40,9,'#9c866c');R('photo',1030,200,720,580,'#eee0bf');R('image',1060,230,660,470,'#8c998b');O('sun',1430,270,160,'#d5c79e');poly(L,'hill',1060,400,660,300,[[0,.6],[.35,.1],[.6,.5],[.8,.2],[1,.5],[1,1],[0,1]],'#566b64');T('note',1040,700,700,70,'架空の記録資料',40,'#604f40');S('@camera',f=>{let q=smooth(p(f,0,86)),r=smooth(p(f,100,179));return cam(mix(1.95,1,q)+.36*r,mix(mix(520,960,q),1390,r),mix(540,510,r));},2,[86,100]);T('caption',100,950,1720,90,'資料風の創作映像 — 実在の史料ではない',45,'#fff3db',{screenSpace:true,z:30,background:'#554439'});
});
shot('S028-map-explainer',240,({D,B,T,R,L,O,P,S,A})=>{
 B('#85b6c7');poly(L,'land',200,50,1720,1030,[[0,0],[.15,.2],[.06,.37],[.21,.6],[.12,.9],[.3,1],[1,1],[1,0]],'#bdc7a2');for(let i=0;i<7;i++){let x=900+i*112,y=80+(i%3)*95;poly(L,'mountain'+i,x,y,320,390,[[0,1],[.52,0],[1,1]],['#8d9f83','#9caf91','#6b887b'][i%3]);poly(L,'shade'+i,x+150,y+4,170,386,[[0,0],[1,1],[.04,1]],'#627e73');}
 O('lake',1350,640,290,'#7eacc1',{z:2});const route=[[510,840],[660,650],[840,570],[1010,390],[1210,470],[1480,750]],g=pathGeometry(route.map(([x,y])=>({x,y})),'polyline');P('river',[[440,880],[620,720],[790,690],[1030,600],[1370,780]],'#6da9bc',20,0,D,undefined,{z:3});P('route',route,'#bd6740',10,20,D,[20,170],{z:5});O('head',498,828,24,'#fff4d5',{from:20,z:6});S('head',f=>{let q=samplePath(g,p(f,20,170));return{x:q.x-510,y:q.y-840}},3,[170],20,D);
 for(let i=0;i<3;i++){let [x,y]=route[[0,3,5][i]],a=[20,110,170][i];O('pin'+i,x-34,y-34,68,'#bd6740',{from:a,z:6});T('num'+i,x-34,y-34,68,68,String(i+1),44,white,{from:a,z:7});A('mark'+i,'key',a,a+5,.1);}
 R('legend',65,65,700,180,'#f4eddb',{z:10});T('title',90,75,650,90,'架空の島を巡る',62,ink,{z:11,align:'left'});T('sub',90,165,650,60,'地形・経路は説明用の創作',36,ink,{z:11,align:'left'});
});
shot('S029-product-keynote',180,({D,B,T,R,L,O,G,S,A})=>{
 B('#f4f2ed');O('shadow',560,760,800,'#d1d3ce',{opacity:.3,shape:{kind:'ellipse',fill:'#d1d3ce'}});G('device',665,170,590,730);R('edge',18,17,590,730,'#7b928d',{parentId:'device',shape:{kind:'rect',fill:'#7b928d',radius:.09},z:1});R('body',0,0,590,730,'#273b42',{parentId:'device',shape:{kind:'rect',fill:'#273b42',radius:.09},z:2});R('screen',25,25,540,680,'#e2ebe6',{parentId:'device',shape:{kind:'rect',fill:'#e2ebe6',radius:.08},z:3});T('ui',45,95,500,150,'記録',85,ink,{parentId:'device',z:4});I(L,'ico','check',205,280,180,'teal',{parentId:'device',z:4});T('small',55,520,480,100,'保存済み',54,teal,{parentId:'device',z:4});S('device',f=>({scale:mix(1.6,1,out(p(f,0,42))),x:240*(1-out(p(f,0,42)))-370*smooth(p(f,72,105)),rotation:5*(1-out(p(f,0,42)))}),2,[42,72,105]);T('title',990,320,840,290,'記録を、もっと簡単に。',106,ink,{from:105,align:'left',fontPreset:'keifont'});A('reveal','key',105,110,.12);
});
shot('S030-shadow-puppet',180,({D,B,T,R,L,O,G,S,P,A})=>{
 B('#e7c58c');R('edge1',0,0,100,1080,'#3e2b21');R('edge2',1820,0,100,1080,'#3e2b21');R('edge3',0,0,1920,70,'#3e2b21');O('halo',610,165,700,'#f1d9a8',{opacity:.5});G('puppet',330,290,350,550);O('head',80,0,155,'#6c392d',{parentId:'puppet',z:3});poly(L,'body',45,130,245,330,[[.5,0],[.8,.25],[1,1],[0,1],[.2,.25]],'#9d4836',{parentId:'puppet',z:3});R('leg1',100,420,27,115,'#6c392d',{parentId:'puppet',z:3});R('leg2',220,420,27,115,'#6c392d',{parentId:'puppet',z:3});G('arm',250,180,140,40,{parentId:'puppet'});R('arm-shape',0,0,140,40,'#6c392d',{parentId:'arm',z:4});O('joint',235,177,38,'#ba8954',{parentId:'puppet',z:5});S('arm',f=>({rotation:-35-40*Math.sin(Math.PI*p(f,45,100))}),2,[45,100]);S('puppet',f=>({x:160*out(p(f,0,32)),y:7*Math.sin(f*.08)}),2,[32]);P('rod',[[635,815],[815,410]],'#604332',8);T('title',930,240,830,270,'影が語る物語',108,'#6c392d',{from:42,fontPreset:'keifont'});T('sub',930,620,830,130,'光の向こうの劇場',63,'#6c392d',{from:85});A('tap','key',42,47,.12);
});
// 24-second original fictional documentary vignette.
shot('P003-lighthouse',720,({D,B,T,R,O,L,G,S,P,A})=>{
 B('#243b52');A('score','harbor-score',0,D,.75);
 // 0–4: opening archival-style postcard; fictional location.
 R('postcard',220,150,1480,750,'#e7d9ba',{to:120});R('sea1',270,370,1380,465,'#72979d',{to:120});poly(L,'shore1',270,580,1380,255,[[0,.6],[.3,.2],[.55,.6],[.8,.1],[1,.4],[1,1],[0,1]],'#6c8174',{to:120});R('tower1',900,280,120,365,'#f4e4c6',{to:120});R('lamp1',880,250,160,90,'#9c6750',{to:120});T('title',300,160,1320,100,'小さな灯台',92,ink,{to:120,fontPreset:'keifont',z:5});T('note',100,940,1720,100,'架空の港の物語',54,white,{to:120});
 // 4–9: route on a simplified original map, not actual maritime information.
 R('water',0,0,1920,1080,'#80b1be',{from:120,to:270});poly(L,'island',160,60,1660,930,[[0,0],[1,0],[.8,.5],[.6,.8],[.28,.7],[.15,1],[0,.9]],'#c5ccaa',{from:120,to:270});const route=[[320,870],[590,760],[880,790],[1300,480],[1530,370]];P('route',route,'#9f583d',10,142,270,[142,224],{z:2});let g=pathGeometry(route.map(([x,y])=>({x,y})),'polyline');O('boat-dot',306,856,28,white,{from:142,to:270,z:3});S('boat-dot',f=>{let q=samplePath(g,p(f,142,224));return{x:q.x-320,y:q.y-870}},2,[224],142,270);T('maptext',120,80,1300,120,'帰り道を示す、ひとつの光。',76,ink,{from:120,to:270,align:'left'});A('route-hit','key',224,229,.1);
 // 9–14: dark sea and lighthouse beam.
 R('nightsea',0,680,1920,400,'#233b53',{from:270,to:420});for(let i=0;i<24;i++)O('star'+i,90+seed(i)*1740,60+seed(i+99)*490,4+seed(i+44)*4,'#ccd8d7',{from:270,to:420});poly(L,'rock',0,720,1920,360,[[0,.7],[.26,.2],[.42,.1],[.58,.7],[1,1],[0,1]],'#243137',{from:270,to:420});R('tower',640,300,175,550,'#b4b6ac',{from:270,to:420,z:2});R('stripe',640,485,175,100,'#a2594c',{from:270,to:420,z:3});R('lamp',615,265,225,125,'#ebc16b',{from:270,to:420,z:4});poly(L,'beam',815,220,1105,240,[[0,.43],[1,0],[1,1],[0,.58]],'#ead69b',{from:300,to:420,opacity:.28,z:3});S('beam',f=>({opacity:.1+.9*Math.sin(Math.PI*p(f,300,419)),rotation:-6+12*p(f,300,419)}),2,[300,419],300,420);T('nighttext',110,930,1700,100,'夜が深くても、光は消えない。',72,white,{from:330,to:420});
 // 14–19: a boat reaches shore. Moving silhouettes and calm parallax.
 R('sea2',0,650,1920,430,'#3f6e82',{from:420,to:570});O('dawn',1200,180,320,'#dfaa70',{from:420,to:570});G('boat',200,670,420,230,{from:420,to:570});poly(L,'hull',0,130,420,100,[[0,0],[1,0],[.8,1],[.2,1]],'#202d39',{parentId:'boat',from:420,to:570,z:3});R('mast',202,0,12,150,'#202d39',{parentId:'boat',from:420,to:570,z:3});poly(L,'sail',216,5,160,135,[[0,0],[1,1],[0,1]],'#ebdec1',{parentId:'boat',from:420,to:570,z:3});S('boat',f=>({x:930*smooth(p(f,420,556)),y:8*Math.sin((f-420)*.1)}),2,[556],420,570);T('arrival',130,120,1660,130,'そして、船は港へ帰る。',85,white,{from:478,to:570});A('arrival-sound','key',556,561,.1);
 // 19–24: title and quiet finish.
 R('end-bg',0,0,1920,1080,'#efe2c9',{from:570,z:1});T('ending',130,310,1660,240,'小さな光、大きな役割。',130,ink,{from:585,z:2,fontPreset:'keifont'});T('endnote',150,685,1620,100,'創作短編 / ORPHEUS',60,teal,{from:632,z:2});A('endtone','key',632,637,.12);
});
function wav(seconds,fn){const rate=48000,n=Math.round(seconds*rate),b=Buffer.alloc(44+2*n);b.write('RIFF',0);b.writeUInt32LE(36+2*n,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(clamp((fn(i/rate)+1)/2)*65534-32767),44+2*i);return b;}
await preparePictograms();
await mkdir(OUT,{recursive:true});await mkdir(PUB,{recursive:true});
await writeFile(PUB+'/silence.wav',wav(1/30,()=>0));
for(const [name,hz] of [['key',1500],['erase',650],['accent',950]])await writeFile(PUB+'/'+name+'.wav',wav(5/30,t=>.65*Math.exp(-45*t)*Math.sin(2*Math.PI*hz*t)));


await writeFile(PUB+'/harbor-score.wav',wav(24,t=>{const k=Math.floor(t*2),u=t*2-k,ns=t<12?[130.813,155.563,195.998,261.626]:[130.813,164.814,195.998,261.626],n=ns[k%4];return Math.min(1,t*2,Math.max(0,(24-t)*1.8))*(.10*Math.sin(2*Math.PI*ns[0]*t)+.18*Math.exp(-4*u)*Math.sin(2*Math.PI*n*2*t)+.04*Math.exp(-6*u)*Math.sin(2*Math.PI*n*4*t));}));
const report=[];
for(const x of fixtures){
 const stage=compileStage(x.plan,x.legacy,manifest);let states=0,paths=0;
 for(let f=0;f<x.D;f++){const graph=graphAt(stage.layers,stage.effects,stage.motionTracks??[],f);for(const l of visibleLayers(stage,f)){if(l.type==='path'){const v=graph.path(l.id);if(!Number.isFinite(v.length)||v.visible<0||v.visible>1)throw Error('path '+l.id);paths++;}else{const v=graph.state(l.id);if(!v.matrix.every(Number.isFinite)||!Number.isFinite(v.opacity))throw Error('state '+l.id);states++;}}}
 for(const t of stage.audioTracks)t.renderSrc='ascensionjp6/'+t.asset+'.wav';
 await writeFile(OUT+'/'+x.id+'.json',JSON.stringify(stage,null,2));report.push({id:x.id,status:'PASS',frames:stage.durationInFrames,layers:stage.layers.length,tracks:stage.motionTracks?.length??0,states,paths,audio:stage.audioTracks.length});console.log(JSON.stringify(report.at(-1)));
}
await writeFile(OUT+'/report.json',JSON.stringify(report,null,2));
