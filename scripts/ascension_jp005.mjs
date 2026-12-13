// ASCENSION JAPANESE REEL 005 / STYLE REEL 005 — original geometric research fixtures.
// No engine changes or upstream media. Run from the repository root.
import {mkdir,writeFile} from 'node:fs/promises';
import {iconAsset,iconAssets,preparePictograms} from './ascension_pictograms.mjs';
import {compileStage,visibleLayers} from '../src/stage.mjs';
import {motionAt} from '../src/keyframes.mjs';
import {graphAt,pathGeometry,samplePath} from '../src/graph.mjs';

const OUT='out/ascension-jp-005', PUB='public/ascensionjp5';
const clamp=x=>Math.max(0,Math.min(1,x)), p=(f,a,b)=>clamp((f-a)/(b-a)), smooth=x=>x*x*(3-2*x), out=x=>1-(1-x)**3, mix=(a,b,t)=>a+(b-a)*t;
const manifest={version:1,actors:[],assets:[...iconAssets,{id:'comic-score',kind:'music',path:'ascensionjp5/comic-score.wav',source:'ORPHEUS original synthesized score',license:'original fixture',credit:'ORPHEUS'},{id:'demo-voice',kind:'sfx',path:'ascensionjp5/demo-voice.wav',source:'ORPHEUS synthetic test signal',license:'original fixture',credit:'ORPHEUS'},...['key','erase','accent'].map(id=>({id,kind:'sfx',path:'ascensionjp5/'+id+'.wav',source:'ORPHEUS original synthetic fixture',license:'original fixture',credit:'ORPHEUS'}))]};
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
 fixtures.push({id,D,plan:{version:1,speech:[{line:0,gain:0,gapAfterFrames:D-1}],layers,motionTracks,visualEffects,audio},legacy:{scenes:[{speaker:'a',text:'silent research fixture',audioFrames:1,mouth:[0],audio:'ascensionjp5/silence.wav'}]}});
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

const voiceEnvelope=f=>Math.max(0,Math.min(1,(f-18)/7,(62-f)/8),Math.min(1,(f-84)/8,(128-f)/9))*(.55+.45*Math.abs(Math.sin(f*.49)));
const tone='#315c79';
shot('A069-segmented-thumb',120,({D,B,T,R,L,G,S,V,A})=>{
 B('#e8e5dc');heading(T,'切り替えの瞬間');G('control',410,380,1100,250);R('base',0,0,1100,250,'#b9c9ce',{parentId:'control',shape:{kind:'rect',fill:'#b9c9ce',radius:.48},z:1});R('thumb',10,10,540,230,'#ffffff',{parentId:'control',shape:{kind:'rect',fill:'#ffffff',radius:.45},z:2});T('a',0,0,550,250,'見る',95,ink,{parentId:'control',z:3});T('b',550,0,550,250,'編集',95,ink,{parentId:'control',z:3});S('control',f=>({y:180*(1-out(p(f,0,20))),opacity:out(p(f,0,12))}),2);S('thumb',f=>({x:540*out(p(f,52,60))}),1,[52,60]);T('pointer',1390,730,170,160,'➤',130,ink,{from:23,z:5});S('pointer',f=>({x:-330*out(p(f,23,50)),y:-240*out(p(f,23,50)),rotation:-50,scale:1-.14*Math.sin(Math.PI*p(f,49,56))}),2,[49,52,56],23,D);V('tap','shockwave',52,66,{x:1200,y:510,radius:160,count:1,color:teal,opacity:.45});A('click','key',52,57,.23);I(L,'old','file',870,185,170,'ink',{to:60});I(L,'new','check',870,185,170,'teal',{from:60});S('new',f=>({scale:.1+.9*out(p(f,60,72))+.12*Math.sin(Math.PI*p(f,69,80))}),1,[69,72,80],60,D);
});
shot('A070-radial-phone',168,({D,B,T,R,O,L,G,S,A})=>{
 B('#d8c7af');for(let i=0;i<4;i++){let d=1680-i*300;O('ring'+i,960-d/2,540-d/2,d,['#ded0bd','#e5d9c6','#eee5d5','#f7f0e3'][i]);S('ring'+i,f=>({scale:1+.045*Math.sin(f*.055-i*1.7)}),2);}
 R('phone',710,95,500,890,'#354047',{z:4,shape:{kind:'rect',fill:'#354047',radius:.08}});R('screen',730,118,460,844,'#f7f5ee',{z:5,shape:{kind:'rect',fill:'#f7f5ee',radius:.06}});T('head',760,135,400,90,'今日の予定',54,ink,{z:6});for(let i=0;i<5;i++){let y=250+i*122;R('item'+i,755,y,410,104,'#dce7df',{z:6});T('txt'+i,785,y,350,104,['起床','散歩','読書','休憩','就寝'][i],42,ink,{z:7});S('item'+i,f=>({opacity:.68+.32*Math.sin(Math.PI*p(f,20+i*15,75+i*15))}),2);}
 for(let i=0;i<2;i++){let a=24+i*20,x=i?1280:170,id='chip'+i;G(id,x,440,470,175,{from:a});R(id+'bg',0,0,470,175,'#ffffff',{from:a,parentId:id,z:8});I(L,id+'icon',i?'clock':'check',22,43,90,'teal',{from:a,parentId:id,z:9});T(id+'label',120,0,330,175,i?'時間管理':'習慣化',62,ink,{from:a,parentId:id,z:9});S(id,f=>({scale:.7+.3*out(p(f,a,a+18)),opacity:out(p(f,a,a+12)),y:24*Math.sin((f-a)*.04)*out(p(f,a,a+20))}),2,[a+18],a,D);A('pop'+i,'key',a,a+5,.12);}
});
shot('A071-word-relay',180,({D,B,T,R,L,G,S,A})=>{
 B('#18252f');const words=['集める','比べる','伝える'],icons=['folder','network','mail'];G('film',0,0,1920,1080);
 for(let i=0;i<3;i++){let y=280+i*560;R('card'+i,110,y,820,520,i%2?'#bfcbd1':'#f0eee3',{parentId:'film',z:1});I(L,'ico'+i,icons[i],375,y+85,290,'ink',{parentId:'film',z:2});T('cap'+i,130,y+415,780,80,'資料 '+(i+1),48,ink,{parentId:'film',z:2});}
 S('film',f=>({y:-560*(smooth(p(f,52,70))+smooth(p(f,112,130)))}),2,[52,70,112,130]);T('noun',1030,330,780,120,'情報を',80,'#9fb4bd',{align:'left'});for(let i=0;i<3;i++){let a=i*60;T('verb'+i,1010,470,850,230,words[i],140,white,{from:a,to:i===2?D:a+60,align:'left',fontPreset:'keifont'});if(i)A('step'+i,'key',a,a+5,.15);}
 R('top',0,0,990,190,'#18252f',{z:9});R('bottom',0,890,990,190,'#18252f',{z:9});
});
shot('A072-theme-sweep',140,({D,B,T,R,L,S,A})=>{
 B('#f4eee4');const dark='#172c39';for(let i=0;i<8;i++){let x=i*240,a=40+(7-i)*6;R('tile'+i,x,0,240,1080,dark,{from:a,z:1});S('tile'+i,f=>({scaleX:Math.max(.05,out(p(f,a,a+9))),x:120*(1-out(p(f,a,a+9)))}),1,[a+9],a,D);}
 for(let i=0;i<3;i++){let x=160+i*550,a=40+(7-Math.floor((x+240)/240))*6;R('card'+i,x,330,490,420,'#dce7df',{to:a,z:2});R('night'+i,x,330,490,420,'#365063',{from:a,z:2});I(L,'dayIcon'+i,['computer','mail','lock'][i],x+165,430,160,'ink',{to:a,z:3});I(L,'nightIcon'+i,['computer','mail','lock'][i],x+165,430,160,'white',{from:a,z:3});}
 T('day',90,45,1740,120,'ライトモード',70,ink,{to:83,z:5});T('night',90,45,1740,120,'ダークモード',70,white,{from:83,z:5});A('toggle','key',40,45,.2);
});
shot('A073-logo-lockup',132,({D,B,T,O,L,S,A})=>{
 B('#182331');O('halo',780,360,360,cyan,{to:39,shape:{kind:'ellipse',fill:'none',stroke:cyan,strokeWidth:16}});S('halo',f=>({scale:4.5-3.5*smooth(p(f,2,36)),rotation:90*p(f,0,38),opacity:1-p(f,32,39)}),1,[2,32,36],0,39);
 I(L,'logo','shield',820,400,280,'white',{from:30});S('logo',f=>({scale:.85+.15*out(p(f,30,39)),x:-390*smooth(p(f,43,65)),opacity:out(p(f,30,39))}),1,[39,43,65],30,D);
 [...'ORPHEUS'].forEach((c,i)=>{let a=58+i*3;T('letter'+i,735+i*133,398,133,240,c,132,white,{from:a});S('letter'+i,f=>({x:38*(1-out(p(f,a,a+10))),opacity:out(p(f,a,a+10))}),2,[a+10],a,D);});T('tag',250,780,1420,120,'知識から、物語へ。',68,cyan,{from:94});A('lock','accent',38,43,.22);
});
shot('A074-voice-waveform',172,({D,B,T,R,O,S,A})=>{
 B('#ede8e0');heading(T,'入力音の波形');R('pill',180,325,1560,370,'#ffffff',{shape:{kind:'rect',fill:'#ffffff',radius:.25}});for(let i=0;i<48;i++){let x=238+i*28;R('bar'+i,x,390,13,240,teal,{shape:{kind:'rect',fill:teal,radius:.3}});S('bar'+i,f=>{let sample=f-(47-i)*.6,q=.05+.90*voiceEnvelope(sample)*Math.pow(Math.sin(Math.PI*(i+.5)/48),.45);return{scaleY:q}},2,[18,62,84,128]);}
 T('status1',180,740,1560,110,'合成テスト音：入力中',60,ink,{to:135});T('status2',180,740,1560,110,'入力完了',76,teal,{from:135});A('sound','demo-voice',0,D,.8);A('done','key',135,140,.16);
});
shot('A075-cursor-flyover',240,({D,B,T,R,L,K,S,A})=>{
 B('#e7eeea');const pos=[[480,290],[1440,290],[1440,790],[480,790]],names=['受信','確認','保全','報告'],icons=['mail','check','lock','file'];for(let i=0;i<4;i++){let [x,y]=pos[i];R('card'+i,x-390,y-210,780,420,'#ffffff');I(L,'icon'+i,icons[i],x-100,y-160,200,'teal',{z:1});T('label'+i,x-340,y+75,680,100,names[i],72,ink,{z:2});}
 const keys=[{f:0,scale:1,x:0,y:0},{f:18,scale:1,x:0,y:0}];for(let i=0;i<4;i++){let a=20+i*45,[x,y]=pos[i];keys.push({f:a+20,...cam(1.45,x,y),ease:'hold'},{f:a+39,...cam(1.45,x,y),ease:'smooth'});A('click'+i,'key',a+24,a+29,.15);}keys.push({f:219,scale:1,x:0,y:0,ease:'hold'},{f:239,scale:1,x:0,y:0});K('@camera',keys);
 T('cursor',450,240,120,110,'➤',90,red,{z:8});const ckeys=[{f:0,x:0,y:0},{f:18,x:0,y:0}];for(let i=0;i<4;i++){let [x,y]=pos[i],a=20+i*45;ckeys.push({f:a+17,x:x-450,y:y-240,ease:'hold'},{f:a+38,x:x-450,y:y-240,ease:'smooth'});}ckeys.push({f:239,x:30,y:550});K('cursor',ckeys);
});
shot('A076-spotlight-card',172,({D,B,T,R,L,O,G,S,P,A})=>{
 B('#181b21');for(let i=0;i<3;i++)R('dim'+i,170+i*550,320,500,430,'#272c34');for(let i=0;i<8;i++){let d=850-i*65;O('light'+i,960-d/2,540-d/2,d,'#ddbc84',{opacity:.027,z:1});S('light'+i,f=>({x:550*(1-out(p(f,0,35))),opacity:1}),2);}
 G('hero',710,320,500,430,{from:35});R('hero-bg',0,0,500,430,'#eee5d0',{parentId:'hero',from:35,z:4});I(L,'icon','file',160,72,180,'ink',{parentId:'hero',from:35,z:5});T('label',15,290,470,100,'重要な資料',62,ink,{parentId:'hero',from:35,z:6});S('hero',f=>({scale:1+.16*Math.sin(Math.PI*p(f,42,141)),y:-95*Math.sin(Math.PI*p(f,42,141)),opacity:out(p(f,35,42))}),2,[42,141],35,D);P('outline',[[710,320],[1210,320],[1210,750],[710,750],[710,320]],amber,6,35,46,[35,45],{z:7});A('select','accent',35,40,.13);
});
shot('A077-text-on-path',160,({D,B,T,P,S,A})=>{
 B('#e9e7dc');const word=[...'未来へ進む'];const pts=Array.from({length:40},(_,i)=>[150+i*1560/39,850-550*Math.sin(i*Math.PI/78)]);P('curve',pts,teal,8,0,D,[0,80]);const g=pathGeometry(pts.map(([x,y])=>({x,y})),'polyline');
 word.forEach((c,i)=>{let a=8+i*9,x=385+i*230;T('glyph'+i,100,740,150,160,c,128,ink,{from:a,fontPreset:'keifont'});S('glyph'+i,f=>{let q=out(p(f,a,a+45)),s=samplePath(g,q*.75),r=smooth(p(f,a+45,a+65));return{x:mix(s.x-175,x-100,r),y:mix(s.y-820,-380,r),rotation:-18*(1-r),opacity:out(p(f,a,a+8))}},2,[a+45,a+65],a,D);A('glyphsound'+i,'key',a+45,a+50,.1);});
});
shot('S021-bouncy-flat',180,({D,B,T,R,O,S,K,A})=>{
 B('#f5e8bd');O('sun',1380,100,240,'#e5b047');R('ground',0,800,1920,280,'#8bc7a5');O('hero',250,560,240,'#e4765e');const k=[{f:0,x:0,y:0,scaleX:1,scaleY:1},{f:16,x:0,y:30,scaleX:1.2,scaleY:.75},{f:35,x:420,y:-350,scaleX:.87,scaleY:1.15},{f:53,x:810,y:40,scaleX:1.3,scaleY:.65},{f:64,x:810,y:0,scaleX:1,scaleY:1},{f:85,x:810,y:25,scaleX:1.2,scaleY:.8},{f:104,x:1110,y:-300,scaleX:.9,scaleY:1.1},{f:123,x:1400,y:30,scaleX:1.25,scaleY:.75},{f:135,x:1400,y:0,scaleX:1,scaleY:1},{f:179,x:1400,y:0,scaleX:1,scaleY:1}];K('hero',k,0,D,{x:.5,y:1});T('title',100,150,1720,190,'小さな一歩、大きな跳躍',102,ink,{fontPreset:'keifont'});A('land1','accent',53,58,.22);A('land2','accent',123,128,.22);
});
shot('S022-investigation',240,({D,B,T,R,O,P,S,L})=>{
 B('#142536');heading(T,'架空の事件：記録から経過を復元',white);for(let i=0;i<10;i++)P('grid'+i,[[140+i*180,190],[140+i*180,950]],'#2b4659',2);let map=[[220,280],[1420,280],[1420,780],[220,780],[220,280]];P('map',map,'#83b9ce',6,0,D,[0,25]);P('rooms',[[650,280],[650,510],[1420,510]],'#83b9ce',5,12,D,[12,32]);P('rooms2',[[1050,510],[1050,780]],'#83b9ce',5,20,D,[20,36]);const route=[[260,680],[500,680],[500,410],[880,410],[880,680],[1260,680]];const g=pathGeometry(route.map(([x,y])=>({x,y})),'polyline');P('route',route,amber,9,40,D,[40,170]);O('cursor',245,665,30,amber,{from:40,z:2});S('cursor',f=>{let q=samplePath(g,p(f,40,170));return{x:q.x-260,y:q.y-680}},2,[170],40,D);for(let i=0;i<3;i++){let a=60+i*50;T('event'+i,1440,260+i*185,410,150,['01 受付','02 移動','03 到着'][i],42,amber,{from:a});}
 T('note',140,935,1640,90,'時刻・場所・記録はすべて架空の例',46,white);
});
shot('S023-fui-hud',180,({D,B,T,R,O,P,S})=>{
 B('#081b27');heading(T,'観測システム / DEMO',cyan);for(let i=0;i<9;i++)P('v'+i,[[130+i*200,210],[130+i*200,905]],'#173948',2);for(let i=0;i<6;i++)P('h'+i,[[130,210+i*140],[1730,210+i*140]],'#173948',2);const route=[[260,760],[600,540],[1100,650],[1530,330]];P('route',route,cyan,5,15,D,[15,120]);for(let i=0;i<4;i++){let [x,y]=route[i],a=15+i*35;O('node'+i,x-35,y-35,70,'#081b27',{from:a,shape:{kind:'ellipse',fill:'#081b27',stroke:cyan,strokeWidth:5},z:2});T('tag'+i,x-180,y+55,360,70,'POINT '+(i+1),35,cyan,{from:a,z:3});}for(let f=0;f<D;f+=6)T('counter'+f,1250,110,600,90,'FRAME '+String(f).padStart(3,'0'),42,white,{from:f,to:Math.min(D,f+6),align:'right'});T('state',150,910,1620,110,'観測完了',63,amber,{from:130});
});
shot('S024-bubble-chart',210,({D,B,T,O,P,S})=>{
 B('#f2eee5');heading(T,'架空の4群の推移');const step=f=>f<80?p(f,0,80):f<105?1:f<145?1-.6*p(f,105,145):.4+.6*p(f,145,185);for(let i=0;i<=5;i++){let y=840-i*108;P('grid'+i,[[230,y],[1700,y]],'#c4c7c0',2);T('axis'+i,90,y-25,120,50,String(i*20),32,ink);}P('axisX',[[230,300],[230,840],[1700,840]],ink,5);T('units',120,185,850,80,'縦：成果の仮スコア',42,ink,{align:'left'});T('unitx',950,860,700,80,'横：活動量の仮スコア →',40,ink);for(let i=0;i<4;i++){let x=340+i*250,y=710-i*82,d=110+i*26;O('bubble'+i,x-d/2,y-d/2,d,[teal,red,'#e0af4d','#708bb9'][i],{opacity:.7,z:2});S('bubble'+i,f=>({x:(150+i*35)*step(f),y:-(130+i*22)*step(f),scale:Math.sqrt(1+(.5+i*.15)*step(f))}),2,[80,105,145,185]);}for(let f=0;f<D;f+=5)T('period'+f,1280,170,510,110,'時点 '+Math.round(1+9*step(f)),65,ink,{from:f,to:Math.min(D,f+5)});T('note',180,965,1560,70,'説明用の合成データ・面積＝仮の規模',38,ink);
});
shot('S025-scratched-title',150,({D,B,T,P,R,S,A})=>{
 B('#191b21');for(let i=0;i<36;i++){let x=seed(i)*1920,y=seed(i+99)*1080;P('scratch'+i,[[x,y],[x+20+seed(i+82)*100,y-7]],'#6c6b6b',2,0,D,undefined,{opacity:.5});}T('name',160,340,1600,320,'消えた記録',155,'#d5d3cc',{fontPreset:'roundedBlack'});S('name',f=>({x:(seed(Math.floor(f/2))-0.5)*14,y:(seed(Math.floor(f/2)+40)-0.5)*9,rotation:(seed(Math.floor(f/2)+90)-.5)*1.5}),2);R('redline',280,740,1360,9,'#9f3d42',{from:55});T('sub',160,820,1600,110,'記憶は、証拠ではない。',58,white,{from:68});A('noise','erase',55,60,.15);
});
// 24-second silent-dialogue comedy. Six beats, original synthetic music.
shot('P002-late-hero',720,({D,B,T,R,O,L,G,S,K,P,A,V})=>{
 B('#f2e9c9');A('score','comic-score',0,D,.75);
 const hero='#e17b62',green='#8ac5a6';
 R('floor',0,820,1920,260,green);
 // 0–4 s: clock, heroic boast.
 I(L,'alarm','clock',780,220,360,'ink',{to:120});T('title',130,70,1660,130,'勇者、寝坊する。',105,ink,{to:120,fontPreset:'keifont'});T('line1',140,870,1640,120,'「今日こそ伝説の冒険へ！」',76,ink,{from:48,to:120});A('alarm-beep','key',42,47,.22);
 // 4–9 s: small round hero jumps towards exit, runs into closed door.
 R('door',1510,300,280,520,'#526b64',{from:120,to:270});O('knob',1710,550,32,amber,{from:120,to:270,z:2});O('hero1',220,570,250,hero,{from:120,to:270,z:3});K('hero1',[{f:120,x:0,y:0,scaleX:1,scaleY:1},{f:150,x:0,y:25,scaleX:1.2,scaleY:.8},{f:188,x:510,y:-330,scaleX:.9,scaleY:1.14},{f:217,x:1050,y:0,scaleX:1.23,scaleY:.75,ease:'hold'},{f:224,x:1050,y:0,scaleX:1.23,scaleY:.75},{f:245,x:900,y:0,scaleX:1,scaleY:1},{f:269,x:900,y:0}],120,270,{x:.5,y:1});V('impact','shockwave',217,239,{x:1500,y:645,radius:300,color:amber,count:1,opacity:.65});A('bonk','accent',217,222,.3);T('line2',180,870,1560,120,'……鍵がない。',83,ink,{from:237,to:270});
 // 9–14 s: a fake grand reveal, the forgotten key rests on the table.
 R('table',580,620,760,65,'#9c7964',{from:270,to:420});R('leg1',620,675,50,145,'#9c7964',{from:270,to:420});R('leg2',1250,675,50,145,'#9c7964',{from:270,to:420});O('key-ring',710,365,170,'none',{from:270,to:420,z:3,shape:{kind:'ellipse',fill:'none',stroke:'#b74e3d',strokeWidth:28}});R('key-shaft',865,434,350,30,red,{from:270,to:420,z:3});R('key-tooth1',1095,446,30,70,red,{from:270,to:420,z:3});R('key-tooth2',1175,446,30,95,red,{from:270,to:420,z:3});for(let i=0;i<18;i++){let a=i*Math.PI/9;P('ray'+i,[[960+230*Math.cos(a),480+230*Math.sin(a)],[960+940*Math.cos(a),480+940*Math.sin(a)]],'#c5a54e',4,315,350,undefined,{z:2});}T('line3',160,90,1600,130,'伝説の装備（忘れ物）',94,ink,{from:315,to:420,fontPreset:'roundedBlack'});A('reveal','accent',315,320,.18);
 // 14–19 s: back at the entrance; a note is waiting.
 R('door2',1450,300,300,520,'#526b64',{from:420,to:570});O('hero2',250,570,250,hero,{from:420,to:570,z:3});S('hero2',f=>({x:850*out(p(f,420,480)),y:-100*Math.sin(Math.PI*p(f,420,480))}),2,[480],420,570);R('note',980,250,690,260,'#ffffff',{from:480,to:570,z:5});T('note-text',1010,255,630,250,'冒険の受付\n終了しました',76,red,{from:480,to:570,z:6,fontPreset:'keifont'});A('notice','key',480,485,.24);
 // 19–24 s: deadpan ending. Leave sufficient reading time.
 O('hero3',835,490,250,hero,{from:570,z:3});R('eye1',900,560,20,30,ink,{from:570,z:4});R('eye2',1000,560,20,30,ink,{from:570,z:4});R('mouth',945,625,35,7,ink,{from:570,z:4});T('line4',130,100,1660,170,'世界は、今日も平和だった。',112,ink,{from:590,fontPreset:'keifont'});T('end',150,875,1620,120,'完',84,ink,{from:665});A('endtone','key',665,670,.1);
});
function wav(seconds,fn){const rate=48000,n=Math.round(seconds*rate),b=Buffer.alloc(44+2*n);b.write('RIFF',0);b.writeUInt32LE(36+2*n,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(clamp((fn(i/rate)+1)/2)*65534-32767),44+2*i);return b;}
await preparePictograms();
await mkdir(OUT,{recursive:true});await mkdir(PUB,{recursive:true});
await writeFile(PUB+'/silence.wav',wav(1/30,()=>0));
for(const [name,hz] of [['key',1500],['erase',650],['accent',950]])await writeFile(PUB+'/'+name+'.wav',wav(5/30,t=>.65*Math.exp(-45*t)*Math.sin(2*Math.PI*hz*t)));

await writeFile(PUB+'/demo-voice.wav',wav(172/30,t=>.32*voiceEnvelope(t*30)*Math.sin(2*Math.PI*180*t)*(0.6+0.4*Math.sin(2*Math.PI*7*t))));
await writeFile(PUB+'/comic-score.wav',wav(24,t=>{const k=Math.floor(t*3),u=t*3-k,n=[261.626,329.628,391.995,523.251,349.228,440,523.251,392][k%8];return .24*Math.exp(-6*u)*(Math.sin(2*Math.PI*n*t)+.25*Math.sin(2*Math.PI*n*2*t))*Math.min(1,Math.max(0,(24-t)*2));}));
const report=[];
for(const x of fixtures){
 const stage=compileStage(x.plan,x.legacy,manifest);let states=0,paths=0;
 for(let f=0;f<x.D;f++){const graph=graphAt(stage.layers,stage.effects,stage.motionTracks??[],f);for(const l of visibleLayers(stage,f)){if(l.type==='path'){const v=graph.path(l.id);if(!Number.isFinite(v.length)||v.visible<0||v.visible>1)throw Error('path '+l.id);paths++;}else{const v=graph.state(l.id);if(!v.matrix.every(Number.isFinite)||!Number.isFinite(v.opacity))throw Error('state '+l.id);states++;}}}
 for(const t of stage.audioTracks)t.renderSrc='ascensionjp5/'+t.asset+'.wav';
 await writeFile(OUT+'/'+x.id+'.json',JSON.stringify(stage,null,2));report.push({id:x.id,status:'PASS',frames:stage.durationInFrames,layers:stage.layers.length,tracks:stage.motionTracks?.length??0,states,paths,audio:stage.audioTracks.length});console.log(JSON.stringify(report.at(-1)));
}
await writeFile(OUT+'/report.json',JSON.stringify(report,null,2));
