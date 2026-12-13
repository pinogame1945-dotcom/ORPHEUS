// Build the pilot from measured VOICEVOX durations. No synthetic speech or cast assets.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {iconAsset,iconAssets,preparePictograms} from './ascension_pictograms.mjs';
import {compileStage} from '../src/stage.mjs';
import {inspectStage} from '../src/quality.mjs';
const legacy=JSON.parse(await readFile('out/timeline.json','utf8'));
const manifest={version:1,assets:iconAssets,actors:[{id:'zundamon',kind:'portrait',portrait:'a',speaker:'a'},{id:'metan',kind:'portrait',portrait:'b',speaker:'b'}]};
const speech=legacy.scenes.map((s,i)=>({line:i,actor:s.speaker==='a'?'zundamon':'metan',gain:.92,gapAfterFrames:i===legacy.scenes.length-1?24:9}));
let cursor=0;const bounds=legacy.scenes.map((s,i)=>{const from=cursor;cursor+=s.audioFrames+speech[i].gapAfterFrames;return{from,to:cursor}});
const layers=[],motionTracks=[],effects=[],visualEffects=[];
const bg='#f1eee5',ink='#283d42',teal='#34695f',red='#b44d40',yellow='#e3b756';
let serial=0;
const L=(id,type,x,y,width,height,from,to,extra={})=>{layers.push({id,type,x,y,width,height,from,to,...extra});return id};
const R=(id,x,y,w,h,c,f,t,extra={})=>L(id,'shape',x,y,w,h,f,t,{shape:{kind:'rect',fill:c,radius:.035},...extra});
const O=(id,x,y,d,c,f,t,extra={})=>L(id,'shape',x,y,d,d,f,t,{shape:{kind:'ellipse',fill:c},...extra});
const T=(id,x,y,w,h,text,size,c,f,t,extra={})=>L(id,'text',x,y,w,h,f,t,{text,fontSize:size,color:c,padding:0,fontPreset:'sans',...extra});
const P=(id,points,c,w,f,t,draw)=>L(id,'path',0,0,1920,1080,f,t,{z:4,path:{kind:'polyline',points:points.map(([x,y])=>({x,y})),stroke:c,strokeWidth:w,...(draw?{draw:{from:f,to:Math.min(t,f+draw)}}:{})}});
function pop(id,f,t,dy=40){if(t-f<3)return;let a=Math.min(15,t-f-1)/(t-f-1);let keys=[{at:0,y:dy,scale:.9,opacity:0,ease:'easeOut'},{at:a,y:0,scale:1,opacity:1,ease:'hold'}];if(a<1)keys.push({at:1,y:0,scale:1,opacity:1});motionTracks.push({target:id,from:f,to:t,keyframes:keys})}
function paper(id,x,y,w,h,f,t,c='#ffffff'){R(id,x,y,w,h,c,f,t,{shape:{kind:'rect',fill:c,stroke:'#abb8b0',strokeWidth:4,radius:.025}});for(let j=0;j<3;j++)R(id+'line'+j,x+34,y+90+j*44,w-100-j*35,12,'#bdc7c2',f,t,{z:1})}
function icon(id,x,y,f,t,c){O(id,x,y,130,c,f,t);L(id+'person','image',x+23,y+23,84,84,f,t,{asset:iconAsset('person','white'),z:2});}
function header(text,f,t){T('header'+serial++,100,35,1720,100,text,50,ink,f,t,{align:'left',screenSpace:true,z:20,fontPreset:'keifont'})}
const from=i=>bounds[i].from,to=i=>bounds[i].to,D=cursor;
L('background','solid',0,0,1920,1080,0,D,{color:bg,z:-100,screenSpace:true});
// Dialogue represented by diagrams, not by licensed character artwork.
header('送信先の間違い',from(0),to(1));
paper('mail',160,250,540,360,from(0),to(1));T('attachment',200,250,460,90,'添付資料',56,ink,from(0),to(1),{z:2});
icon('recipient',1430,335,from(0),to(1),red);
P('route',[[700,430],[900,430],[1150,430],[1430,400]],red,10,from(0),to(1),26);
T('recipient-label',1320,510,350,90,'別の取引先',48,red,from(0),to(1),{z:3});
R('history',730,570,490,125,'#ffffff',from(1),to(1));T('history-label',730,570,490,125,'送信履歴',58,ink,from(1),to(1),{z:5});P('cross',[[760,585],[1190,680]],red,12,from(1),to(1),12);P('cross2',[[1190,585],[760,680]],red,12,from(1),to(1),12);
header('報告に必要な情報',from(2),to(3));
const a=from(2),b=to(3);icon('employee',230,360,a,b,teal);icon('contact',1480,360,a,b,teal);
P('report-arrow',[[360,425],[1450,425]],teal,10,a,b,25);T('report-to',1370,530,360,90,'社内窓口',48,teal,a,b);
const labels=['送信先','送信内容','送信時刻'];for(let i=0;i<3;i++){let f=Math.min(to(3)-3,from(3)+i*18);let id='info'+i;R(id,510+i*300,250,275,115,'#ffffff',f,b,{z:2});T(id+'text',510+i*300,250,275,115,labels[i],48,ink,f,b,{z:3});pop(id,f,b);pop(id+'text',f,b);}
header('確証を待たなくていい',from(4),to(5));O('question',650,230,340,yellow,from(4),to(5));T('question-mark',650,230,340,340,'？',220,ink,from(4),to(5),{z:2,fontPreset:'roundedBlack'});P('qroute',[[1000,400],[1370,400]],teal,8,from(5),to(5),22);icon('qcontact',1370,335,from(5),to(5),teal);T('qreport',1240,530,390,110,'報告窓口',50,teal,from(5),to(5));
header('証拠の保全',from(6),to(6));paper('record',480,220,650,430,from(6),to(6));T('log-title',520,225,570,95,'送信記録',65,ink,from(6),to(6),{z:2});P('safe-frame',[[460,200],[1150,200],[1150,670],[460,670],[460,200]],teal,10,from(6),to(6),36);O('lock',1260,330,200,teal,from(6),to(6));T('lock-text',1260,330,200,200,'保全',58,'#ffffff',from(6),to(6),{z:5});
header('初動の基本',from(7),D);icon('last-employee',290,340,from(7),D,teal);icon('last-contact',1480,340,from(7),D,teal);P('last-route',[[420,405],[1480,405]],teal,12,from(7),D,22);
R('last-rule',660,250,600,120,'#ffffff',from(8),D,{z:2});T('last-rule-text',660,250,600,120,'社内手順に従う',64,teal,from(8),D,{z:3,fontPreset:'keifont'});pop('last-rule',from(8),D);pop('last-rule-text',from(8),D);
const styles={};for(const [id,borderColor] of [['zundamon','#438a55'],['metan','#b54f76']])styles[id]={x:960,y:790,maxWidth:1720,fontSize:52,maxLines:2,maxStack:1,anchorX:'center',fitWidth:'auto',presentation:'popBox',fontPreset:'keifont',background:'#ffffff',color:'#222222',borderColor,align:'left',padding:16,z:50};
const events=[];for(let i=0;i<speech.length;i++){events.push({at:from(i),op:'CLEAR_ALL'},{at:from(i),op:'REPLACE',actor:speech[i].actor,speech:i});}
const plan={version:1,speech,layers,motionTracks,effects,visualEffects,captions:{styles,events}};
await preparePictograms();
await mkdir('out',{recursive:true});
await writeFile('out/pilot001-manifest.json',JSON.stringify(manifest,null,2));
await writeFile('out/pilot001-stage.json',JSON.stringify(plan,null,2));
const stage=compileStage(plan,legacy,manifest,{}, {deferTypography:true});
console.log('Pilot frames',stage.durationInFrames,'speech',stage.speech.length,'layers',stage.layers.length);
