// ASCENSION JAPANESE REEL 007 / STYLE REEL 007 — original geometric research fixtures.
// No engine changes or upstream media. Run from the repository root.
import {mkdir,writeFile} from 'node:fs/promises';
import {iconAsset,iconAssets,preparePictograms} from './ascension_pictograms.mjs';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {motionAt} from '../src/keyframes.mjs';
import {graphAt,pathGeometry,samplePath} from '../src/graph.mjs';

const OUT='out/ascension-jp-007', PUB='public/ascensionjp7';
const clamp=x=>Math.max(0,Math.min(1,x)), p=(f,a,b)=>clamp((f-a)/(b-a)), smooth=x=>x*x*(3-2*x), out=x=>1-(1-x)**3, mix=(a,b,t)=>a+(b-a)*t;
const manifest={version:1,actors:[],assets:[...iconAssets,{id:'quest-score',kind:'music',path:'ascensionjp7/quest-score.wav',source:'ORPHEUS original synthesized score',license:'original fixture',credit:'ORPHEUS'},{id:'beat-score',kind:'music',path:'ascensionjp7/beat-score.wav',source:'ORPHEUS original synthetic beat',license:'original fixture',credit:'ORPHEUS'},...['key','erase','accent'].map(id=>({id,kind:'sfx',path:'ascensionjp7/'+id+'.wav',source:'ORPHEUS original synthetic fixture',license:'original fixture',credit:'ORPHEUS'}))]};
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
 fixtures.push({id,D,plan:{version:1,speech:[{line:0,gain:0,gapAfterFrames:D-1}],layers,motionTracks,visualEffects,audio},legacy:{scenes:[{speaker:'a',text:'silent research fixture',audioFrames:1,mouth:[0],audio:'ascensionjp7/silence.wav'}]}});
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



shot('A088-whip-pan',150,({D,B,T,R,L,G,S,A})=>{
 B('#1b2935');for(let i=0;i<2;i++){let a=i?68:0,b=i?D:68,id='scene'+i;G(id,0,0,1920,1080,{from:a,to:b});R(id+'bg',0,0,1920,1080,i?'#dce8dc':'#e8e1d5',{parentId:id,from:a,to:b});I(L,id+'ico',i?'check':'file',760,220,400,'ink',{parentId:id,from:a,to:b,z:2});T(id+'text',150,730,1620,180,i?'確認完了':'資料を確認',120,ink,{parentId:id,from:a,to:b,z:2});S(id,f=>({x:i?1420*(1-out(p(f,68,91))):-1420*easein(p(f,48,68))}),1,[48,68,91],a,b);}
 for(let i=0;i<12;i++)R('streak'+i,0,80+i*85,1920,5+i%4*7,'#899ba1',{from:61,to:76,z:5,opacity:.5});A('cut','erase',68,73,.21);
});
shot('A089-occlusion-cut',150,({D,B,T,R,L,S,A})=>{
 B('#e8e2d6');R('room2',0,0,1920,1080,'#d5e5e3',{from:75});I(L,'first','mail',760,230,400,'ink',{to:75});I(L,'second','folder',760,230,400,'ink',{from:75});T('t1',140,755,1640,170,'受信した資料',115,ink,{to:75});T('t2',140,755,1640,170,'保管した資料',115,ink,{from:75});R('foreground',-2200,-100,2200,1280,'#263943',{from:40,to:111,z:8,shape:{kind:'rect',fill:'#263943'}});S('foreground',f=>({x:4320*smooth(p(f,40,110))}),1,[75],40,111);A('swish','erase',72,77,.16);
});
shot('A090-versus-slam',140,({D,B,T,R,L,G,S,V,A})=>{
 B('#172a39');for(let i=0;i<2;i++){let id='side'+i,x=i?970:0;G(id,x,0,950,1080);R(id+'panel',0,0,950,1080,i?'#356a68':'#934c53',{parentId:id,shape:{kind:'rect',fill:i?'#356a68':'#934c53'}});I(L,id+'icon',i?'shield':'lock',275,250,400,'white',{parentId:id,z:2});T(id+'text',50,760,850,180,i?'対策あり':'対策なし',105,white,{parentId:id,z:3,fontPreset:'keifont'});S(id,f=>({x:(i?1:-1)*1000*(1-easein(p(f,8,34)))}),2,[34]);}
 T('vs',770,410,380,250,'VS',166,amber,{from:34,z:5,fontPreset:'roundedBlack'});V('impact','shockwave',34,56,{x:960,y:540,radius:600,count:1,color:amber,opacity:.7});A('hit','accent',34,39,.28);
});
shot('A091-light-leak',150,({D,B,T,R,O,L,S,A})=>{
 B('#715d52');R('new',0,0,1920,1080,'#3d6574',{from:76});I(L,'day','globe',780,250,360,'white',{to:76});I(L,'night','clock',780,250,360,'white',{from:76});T('daylabel',180,760,1560,150,'夕暮れ',120,white,{to:76});T('nightlabel',180,760,1560,150,'夜の時間',120,white,{from:76});
 for(let i=0;i<8;i++){let d=2200-i*190;O('light'+i,-d/2,540-d/2,d,['#c77849','#e8a75e','#f6d5a0'][i%3],{from:44,to:108,z:5+i,opacity:.18});S('light'+i,f=>({x:1920*smooth(p(f,44,107)),opacity:Math.sin(Math.PI*p(f,44,107))}),2,[76],44,108);}A('cut','erase',74,79,.1);
});
shot('A092-color-atmosphere',200,({D,B,T,O,S})=>{
 B('#17213a');for(let i=0;i<15;i++){let d=1750-i*90;O('halo'+i,960-d/2,540-d/2,d,i<8?'#6356ac':'#367e96',{opacity:.045});S('halo'+i,f=>({x:400*Math.sin(f*.018+i*.025),y:220*Math.cos(f*.016+i*.025),scale:1+.12*Math.sin(f*.022),opacity:.65+.35*Math.sin(Math.PI*p(f,0,D-1))}),2);}
 T('title',160,355,1600,320,'空気が、変わる。',145,white,{fontPreset:'keifont',z:5});
});
shot('A093-grain-dissolve',120,({D,B,T,O,S,A})=>{
 B('#182632');T('sentence',180,350,1560,330,'すべての準備を終えた',123,white,{to:39,fontPreset:'keifont'});S('sentence',f=>({opacity:1-p(f,22,39),x:8*Math.sin(f*2)*p(f,20,39)}),1,[22],0,39);
 for(let i=0;i<112;i++){let x=220+seed(i)*1480,y=430+seed(i+200)*220,d=4+seed(i+80)*14,a=20+i%7;O('grain'+i,x,y,d,i%4===0?cyan:white,{from:a,to:76,z:2});S('grain'+i,f=>{let q=out(p(f,a,44)),r=smooth(p(f,48,75));return{x:(seed(i+21)-.5)*500*q*(1-r)+(960-x)*r,y:(seed(i+70)-.5)*350*q*(1-r)+(540-y)*r,opacity:Math.sin(Math.PI*p(f,a,76))}},2,[44,48],a,76);}
 T('word',180,340,1560,360,'始動。',230,cyan,{from:65,z:4,fontPreset:'roundedBlack'});S('word',f=>({opacity:out(p(f,65,77)),scale:.87+.13*out(p(f,65,82))}),2,[77,82],65,D);A('lock','accent',76,81,.23);
});
shot('A094-pill-slot',180,({D,B,T,R,G,S,A})=>{
 B('#f2eee4');T('stem',110,390,760,230,'情報を',138,ink,{align:'left'});let labels=['集める','整える','比べる','伝える','守る'];for(let i=0;i<labels.length;i++){let a=12+i*29,b=a+29,id='pill'+i;G(id,840,390,880,220,{from:a,to:b});R(id+'bg',0,0,880,220,teal,{from:a,to:b,parentId:id,shape:{kind:'rect',fill:teal,radius:.46},z:2});T(id+'label',0,0,880,220,labels[i],125,white,{from:a,to:b,parentId:id,z:3});S(id,f=>({y:130*(1-out(p(f,a,a+8)))-100*easein(p(f,b-7,b)),opacity:out(p(f,a,a+7))*(1-p(f,b-7,b))}),1,[a+8,b-7],a,b);A('tick'+i,'key',a+8,a+13,.13);}T('end',850,390,950,230,'活かす。',125,ink,{from:157,align:'left',fontPreset:'keifont'});
});
shot('A095-beat-type',180,({D,B,T,R,S,A})=>{
 B('#1c2437');A('beat','beat-score',0,D,.85);T('title',140,350,1640,320,'鼓動を刻め',174,white,{fontPreset:'roundedBlack'});const pulse=f=>Math.exp(-(f%15)/3.8);S('title',f=>({scale:1+.08*pulse(f),scaleX:1+.045*pulse(f),scaleY:1+.025*pulse(f)}),2,Array.from({length:12},(_,i)=>i*15));for(let i=0;i<12;i++)R('marker'+i,240+i*120,865,80,20,i%4===0?amber:cyan,{from:i*15,z:2});T('sub',240,180,1440,90,'120 BPM / オリジナル合成ビート',55,'#a9c2ce');
});
shot('A096-magician-card',156,({D,B,T,R,L,G,S,P,V,A})=>{
 B('#142137');for(let i=0;i<8;i++){let angle=i*Math.PI/4;P('spark'+i,[[960+35*Math.cos(angle),540+35*Math.sin(angle)],[960+390*Math.cos(angle),540+390*Math.sin(angle)]],cyan,7,5,15,[5,10]);}
 G('card',310,200,620,730,{from:12});R('face',0,0,620,730,'#ecede1',{parentId:'card',from:12,z:2});I(L,'icon','shield',130,125,360,'teal',{parentId:'card',from:12,z:3});T('cardname',30,530,560,140,'守護者',92,ink,{parentId:'card',from:12,z:3,fontPreset:'keifont'});S('card',f=>{let q=out(p(f,12,62));return{x:340*(1-q),y:-140*Math.sin(Math.PI*q),scale:.08+.92*q,rotation:360*(1-q)}},2,[62],12,D);V('ring','shockwave',62,83,{x:620,y:540,radius:430,count:1,color:cyan,opacity:.5});T('headline',1020,305,800,290,'新たな力を\n手に入れた',102,white,{from:72,align:'left',fontPreset:'keifont'});A('magic','accent',62,67,.24);
});
shot('A097-letter-drop',150,({D,B,T,R,S,A})=>{
 B('#eee7d2');R('ground',160,742,1600,7,'#918f7b');const chars=[...'冒険開始！'];chars.forEach((c,i)=>{let a=5+i*8,hit=a+24,id='glyph'+i;T(id,270+i*275,410,270,320,c,224,ink,{from:a,fontPreset:'roundedBlack'});S(id,f=>{let t=p(f,a,hit),u=p(f,hit,hit+14),v=p(f,hit+14,hit+23),bounce=95*4*u*(1-u)+28*4*v*(1-v);return{y:-680*(1-t*t)-bounce,rotation:(seed(i)-.5)*12*p(f,hit,hit+2)*(1-smooth(p(f,108,120)))}},2,[hit,hit+14,hit+23,108,120],a,D);A('land'+i,'key',hit,hit+5,.16);});T('sub',200,810,1520,140,'準備はいいか。',92,teal,{from:122});
});
shot('S031-deep-space',180,({D,B,T,O,P,S})=>{
 B('#101b2d');for(let i=0;i<55;i++)star(O,'star'+i,seed(i)*1920,seed(i+80)*1080,3+seed(i+200)*4);
 O('planet',1170,280,570,'#466d94');O('source',200,360,290,'#d68a73');const pts=[[490,505],[780,505],[1050,545],[1170,565]];P('light',pts,amber,10,20,D,[20,110]);O('head',479,494,22,amber,{from:20});const g=pathGeometry(pts.map(([x,y])=>({x,y})),'polyline');S('head',f=>{let q=samplePath(g,p(f,20,110));return{x:q.x-490,y:q.y-505}},2,[110],20,D);
 T('heading',120,70,1680,110,'光と観測 — 概念図',70,white);T('legend',110,900,1700,100,'金：光　赤：光源　青：観測側',53,white);
});
shot('S032-neon-step',180,({D,B,T,R,S})=>{
 B('#152934');for(let i=0;i<8;i++){let x=20+i*245;R('building'+i,x,140+(i%3)*70,200,720,'#203944');for(let j=0;j<4;j++)R('window'+i+'-'+j,x+40,310+j*90,120,16,i%2?'#c96e74':'#75c4b0',{opacity:.55});}
 for(let i=0;i<12;i++){let y=825+i%3*50;R('trail'+i,seed(i)*1400,y,160+seed(i+80)*300,7,i%2?'#d17b85':'#77d1bd',{opacity:.35});S('trail'+i,f=>({x:(i%2?1:-1)*Math.floor(f/4)*9}),3);}
 T('title',160,120,1600,190,'夜の街、流れる時間',120,white,{fontPreset:'keifont'});T('note',150,940,1620,90,'残像を模した図形表現',48,'#b0c8c7');
});
shot('S033-ink-wash',180,({D,B,T,L,O,P,S})=>{
 B('#f0eadb');for(let i=0;i<3;i++){let x=80+i*390,y=320+i*80;poly(L,'mountain'+i,x,y,1000,620,[[0,.65],[.15,.48],[.32,.12],[.44,.26],[.56,.03],[.78,.5],[1,.68],[1,1],[0,1]],['#c3c6bd','#959f98','#586b68'][i],{from:8+i*18,opacity:.72});S('mountain'+i,f=>({opacity:out(p(f,8+i*18,48+i*18))}),3,[48+i*18],8+i*18,D);}
 P('river',[[0,845],[560,870],[1150,830],[1920,890]],'#9aa9a3',6,64,D,[64,105]);T('title',1330,130,420,520,'静寂',150,'#3a4a47',{from:90,fontPreset:'keifont'});O('stamp',1510,690,94,'#ad6252',{from:115});T('stamptext',1510,690,94,94,'印',52,white,{from:115,z:2});
});
shot('S034-clockwork',180,({D,B,T,R,O,P,G,S,A})=>{
 B('#594b3c');R('map',100,100,1720,880,'#dbc6a2');for(let i=0;i<3;i++){let x=290+i*560,y=540+(i%2)*-140,id='gear'+i;G(id,x,y,250,250);O(id+'rim',25,25,200,'#a8874e',{parentId:id,shape:{kind:'ellipse',fill:'#a8874e',stroke:'#6c5636',strokeWidth:12}});O(id+'hub',98,98,54,'#6c5636',{parentId:id,z:2});for(let j=0;j<8;j++){let a=j*Math.PI/4;R(id+'tooth'+j,105+100*Math.cos(a),105+100*Math.sin(a),40,40,'#997743',{parentId:id,z:1});}S(id,f=>({rotation:(i%2?-1:1)*Math.floor(f/6)*9}),3);T('place'+i,x-120,y+250,490,100,['拠点A','拠点B','拠点C'][i],60,'#594534',{from:25+i*25});}
 P('route',[[415,665],[975,525],[1535,665]],red,9,95,D,[95,145]);T('head',160,130,1600,125,'歯車で結ぶ架空の地図',83,'#594534');A('lock','key',145,150,.14);
});
shot('S035-y2k-chrome',150,({D,B,T,R,O,G,S,A})=>{
 B('#d9e95f');G('blob',230,320,430,430);O('outer',0,0,430,'#9099b5',{parentId:'blob'});O('mid',34,25,360,'#c0c8de',{parentId:'blob',z:1});O('shine',70,52,180,'#f6f6f5',{parentId:'blob',z:2});O('reflection',158,210,228,'#647190',{parentId:'blob',z:2});S('blob',f=>({y:-160*Math.abs(Math.sin(f*Math.PI/30)),scaleX:1+.12*Math.exp(-(f%30)/5),scaleY:1-.14*Math.exp(-(f%30)/5)}),2,[30,60,90,120]);T('title',740,260,1080,350,'未来モード',170,'#303c67',{fontPreset:'roundedBlack'});R('badge',1000,650,640,145,'#c778bb',{shape:{kind:'rect',fill:'#c778bb',radius:.3}});T('badge-text',1000,650,640,145,'LEVEL UP!',85,white,{z:3,fontPreset:'roundedBlack'});for(let a of [30,60,90,120])A('pop'+a,'key',a,a+5,.13);
});
shot('P004-quest-start',720,({D,B,T,R,O,L,G,S,P,A,V})=>{
 B('#17283c');A('score','quest-score',0,D,.75);
 for(let i=0;i<25;i++)O('star'+i,seed(i)*1920,seed(i+100)*650,5+seed(i+70)*5,'#bdc5cc',{to:120});
 O('moon',1280,125,285,'#d5d5b7',{to:120});poly(L,'mountain',0,460,1920,620,[[0,.4],[.2,.1],[.4,.55],[.68,0],[.85,.43],[1,.16],[1,1],[0,1]],'#31495b',{to:120});T('intro',110,125,1200,270,'夜明けを探す旅',132,white,{to:120,align:'left',fontPreset:'keifont'});
 R('paper',0,0,1920,1080,'#d5c7a1',{from:120,to:240});poly(L,'island',180,140,1560,800,[[0,.4],[.22,0],[.58,.14],[.82,.02],[1,.5],[.72,.9],[.4,1],[.05,.8]],'#8fa58a',{from:120,to:240});const route=[[330,720],[750,500],[1020,620],[1450,330]];P('route',route,'#a6534b',10,130,240,[130,208]);for(let i=0;i<4;i++)O('point'+i,route[i][0]-17,route[i][1]-17,34,red,{from:130+i*24,to:240,z:3});T('maplabel',140,75,1640,110,'失われた灯を求めて',75,ink,{from:120,to:240,z:4});
 R('item-bg',0,0,1920,1080,'#273552',{from:240,to:375});G('artifact',690,235,540,540,{from:240,to:375});poly(L,'gem',0,0,540,540,[[.5,0],[1,.45],[.5,1],[0,.45]],'#68c1cc',{parentId:'artifact',from:240,to:375,z:3});poly(L,'facet',270,0,270,540,[[0,0],[1,.45],[0,1]],'#328b9c',{parentId:'artifact',from:240,to:375,z:4});S('artifact',f=>({scale:.2+.8*out(p(f,240,294)),rotation:180*(1-out(p(f,240,294))),y:15*Math.sin((f-240)*.05)}),2,[294],240,375);V('unlock','shockwave',294,322,{x:960,y:505,radius:650,count:1,color:cyan,opacity:.55});A('get','accent',294,299,.21);T('getlabel',120,850,1680,130,'「暁の結晶」を手に入れた',85,white,{from:309,to:375});
 R('gate-bg',0,0,1920,1080,'#202a36',{from:375,to:540});for(let i=0;i<2;i++){let id='door'+i;R(id,370+i*590,150,590,780,'#50606d',{from:375,to:540,z:2});S(id,f=>({x:(i?1:-1)*590*smooth(p(f,428,505))}),2,[428,505],375,540);}O('light',760,330,400,amber,{from:420,to:540,z:1});T('challenge',100,850,1720,120,'閉ざされた門が、いま開く。',79,white,{from:450,to:540,z:4});A('gate','accent',428,433,.2);
 R('final-bg',0,0,1920,1080,'#e9dfbf',{from:540,z:1});O('sun',710,110,500,'#dca85f',{from:540,z:2});poly(L,'ridge',0,600,1920,480,[[0,.5],[.3,.14],[.55,.52],[.79,.05],[1,.5],[1,1],[0,1]],'#6a8e83',{from:540,z:3});T('final-title',120,360,1680,290,'黎明の旅人',170,'#203b45',{from:564,z:4,fontPreset:'keifont'});T('subtitle',170,810,1580,130,'冒険は、ここから始まる。',84,white,{from:625,z:5});A('end','accent',564,569,.16);
});
function wav(seconds,fn){const rate=48000,n=Math.round(seconds*rate),b=Buffer.alloc(44+2*n);b.write('RIFF',0);b.writeUInt32LE(36+2*n,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(clamp((fn(i/rate)+1)/2)*65534-32767),44+2*i);return b;}
await preparePictograms();
await mkdir(OUT,{recursive:true});await mkdir(PUB,{recursive:true});
await writeFile(PUB+'/silence.wav',wav(1/30,()=>0));
for(const [name,hz] of [['key',1500],['erase',650],['accent',950]])await writeFile(PUB+'/'+name+'.wav',wav(5/30,t=>.65*Math.exp(-45*t)*Math.sin(2*Math.PI*hz*t)));



const beatSound=t=>{const u=t%0.5;return .52*Math.exp(-15*u)*Math.sin(2*Math.PI*(54*u+3*(1-Math.exp(-40*u))))+.08*Math.exp(-25*u)*Math.sin(2*Math.PI*1500*u);};
await writeFile(PUB+'/beat-score.wav',wav(6,beatSound));
await writeFile(PUB+'/quest-score.wav',wav(24,t=>{let k=Math.floor(t*4),u=t*4-k,n=[261.626,329.628,391.995,523.251,293.665,349.228,440,587.33][k%8];return Math.min(1,t*8,Math.max(0,(24-t)*2))*(.13*Math.exp(-5*u)*Math.sign(Math.sin(2*Math.PI*n*t))+.06*Math.sin(2*Math.PI*130.813*t)+.24*beatSound(t));}));
const report=[];
for(const x of fixtures){
 const stage=compileStage(x.plan,x.legacy,manifest);let states=0,paths=0;
 for(let f=0;f<x.D;f++){const graph=graphAt(stage.layers,stage.effects,stage.motionTracks??[],f);for(const l of visibleLayers(stage,f)){if(l.type==='path'){const v=graph.path(l.id);if(!Number.isFinite(v.length)||v.visible<0||v.visible>1)throw Error('path '+l.id);paths++;}else{const v=graph.state(l.id);if(!v.matrix.every(Number.isFinite)||!Number.isFinite(v.opacity))throw Error('state '+l.id);states++;}}}
 for(const t of stage.audioTracks)t.renderSrc='ascensionjp7/'+t.asset+'.wav';
 await writeFile(OUT+'/'+x.id+'.json',JSON.stringify(stage,null,2));report.push({id:x.id,status:'PASS',frames:stage.durationInFrames,layers:stage.layers.length,tracks:stage.motionTracks?.length??0,states,paths,audio:stage.audioTracks.length});console.log(JSON.stringify(report.at(-1)));
}
await writeFile(OUT+'/report.json',JSON.stringify(report,null,2));
