import fs from 'node:fs';
import {preparePictograms} from '../../scripts/ascension_pictograms.mjs';
await preparePictograms();
const read=p=>JSON.parse(fs.readFileSync(p)),save=(p,x)=>fs.writeFileSync(p,JSON.stringify(x));
const {scenes:S}=read('out/timeline.json');
const assets=new Map(),layers=[],motionTracks=[],speech=[],events=[],flows=[];
const styles={};
for(const actor of ['a','b'])styles[actor]={x:960,y:813,maxWidth:1770,fontSize:61,lineHeight:79,maxLines:2,maxStack:1,anchorX:'center',fitWidth:'auto',presentation:'box',fontPreset:'sans',background:'#fffdf4',color:'#112b36',borderColor:actor==='a'?'#167147':'#ad335b',borderWidth:7,align:'center',padding:17,z:90};
let cursor=0;
const reg=(k,kind='image')=>{
 if(!assets.has(k))assets.set(k,{id:k,kind,path:'noon/'+k+(['music','sfx'].includes(kind)?'.wav':'.png'),source:['light','dim','night'].includes(k)?'ChatGPT generated shop set, 2026-12-13':'ORPHEUS Noon original / ASCENSION',credit:'ORPHEUS',license:'Project production use'});return k
};
const L=(type,id,from,to,x,y,width,height,z,ext)=>{layers.push({type,id,from,to,x,y,width,height,z,...ext});return id};
const move=(target,from,to,keyframes,extra={})=>motionTracks.push({target,from,to,keyframes,...extra});
const fly=['copy','shared','paper','doors','phish','cloud','pass','clean','vpn','remote'];
for(const [i,s] of S.entries()){
 const a=s.speaker,c=s.cut,f=cursor,t=f+s.audioFrames+s.gap;cursor=t;
 speech.push({line:i,actor:a,gain:1,gapAfterFrames:s.gap});
 events.push({at:f,op:'CLEAR_ALL'},{at:f,op:'REPLACE',actor:a,speech:i});
 const big=['title','rewind'].includes(c),close=['close','solo','end'].includes(c),duo=c==='duo';
 const chart=['size','count','extort','route','quiz','real','stop','paper','report','missing'].includes(c);
 const bg=big||chart?'blue':close&&['!','*'].includes(s.mood)?s.mood==='*'?'panic':a==='a'?'burst':'sting':duo||c==='end'?'light':(s.num===2||['threat','lock','leak'].includes(c))?'night':'dim';
 const shop=['light','dim','night'].includes(bg);
 const back=L('image','bg'+i,f,t,shop?-96:0,shop?-54:0,shop?2112:1920,shop?1188:1080,0,{asset:reg(bg)});
 if(shop){const x=a==='a'?1:-1;move(back,f,t,[{at:0,x:x*-22,ease:'linear'},{at:1,x:x*22}]);}
 for(const k of (big||chart?[]:duo?['a','b']:[a])){
  const active=k===a;
  const h=duo?(active?1860:1690):close?(c==='solo'?2260:2750):1590;
  const w=Math.round(h*(k==='a'?783/1473:858/1769));
  const mid=close?960:duo?(k==='a'?477:1443):k==='a'?325:1595;
  const y=Math.round((close?483:duo?478:475)-h*(k==='a'?.213:.19));
  const id=L('actor','face'+k+i,f,t,Math.round(mid-w*(k==='a'?.59:.5)),y,w,h,22,{actor:k,roleLine:i,flip:k==='a'});
  if(!active)continue;
  if(s.mood==='*')move(id,f,f+17,[0,1,2,3,4,5,6].map(n=>({at:n/6,x:(6-n)*5*(n%2?1:-1)})));
  else if(s.mood==='!'||s.mood==='+')move(id,f,f+16,[{at:0},{at:.34,y:-39},{at:.72,y:6},{at:1,y:0}]);
  else if(close)move(id,f,Math.min(f+17,t),[{at:0,scale:.9,ease:'easeOut'},{at:1,scale:1}],{pivot:{x:.5,y:.2}});
 }
 if(!duo&&!close){
  let art=({83:'unique',88:'change',89:'change',104:'menu',107:'clock',130:'wait',138:'yesterday',140:'finalnote'})[i]??c;
  const w=big?1500:chart?1320:1160,h=big?690:chart?728:640;
  const x=big||chart?(1920-w)/2:a==='a'?700:60,y=chart?90:big?106:146;
  const id=L('image','inset'+i,f,t,x,y,w,h,10,{asset:reg(art)});
  if(![93,95,119,42,35,40,70].includes(i)&&(S[i-1]?.cut!==c||i===140)&&!fly.includes(c)&&flows.length<62){
   flows.push({from:f,body:{op:'call',name:'ascension_list_item',args:{target:id,frames:Math.min(15,t-f),startY:42,startScale:big?.75:.95}}});
  }
  if(fly.includes(art)){
   let start=f+5,end=Math.min(t-1,f+Math.round((t-f)*.48));
   const path=L('path','wire'+i,start,t,0,0,1920,1080,13,{path:{kind:'cubic',points:[[410,306],[481,196],[677,196],[736,306]].map(([u,v])=>({x:x+u,y:y+v})),stroke:'#de4938',strokeWidth:9,draw:{from:start,to:end}}});
   L('shape','dot'+i,start,t,x+390,y+285,35,35,14,{shape:{kind:'ellipse',fill:'#e94732',stroke:'#172f38',strokeWidth:4},pathFollow:{path,from:start,to:end}});
  }
  if(i===93||i===94||i===95||i===119||i===120){
   const isReport=i>=119;
   for(let n=0;n<3;n++){
    const beat=f+(i===93?t-f:i===94?Math.min(t-f,4+n*17):i===95?5+n*4:i===119?(n===0?10:t-f):n===0?0:n===1?8:Math.floor((t-f)*.46));
    if(beat<=f)continue;
    if(isReport)L('shape','row'+i+'_'+n,f,beat,x+39,y+153+n*156,1200,151,14,{shape:{kind:'rect',fill:'#fff9e9'}});
    else L('shape','cell'+i+'_'+n,f,beat,x+49+n*350,y+159,341,412,14,{shape:{kind:'rect',fill:'#fff9e9'}});
   }
  }
  if(['size','extort','route','count'].includes(c)&&S[i-1].cut!==c){
   const mask=L('shape','reveal'+i,f,f+41,x+55,y+186,w-120,485,14,{shape:{kind:'rect',fill:'#fff9e9'}});
   move(mask,f,f+41,[{at:0,scaleX:1},{at:.3,scaleX:1},{at:1,scaleX:.05}],{pivot:{x:1,y:.5}});
  }
 }
 if(i&&S[i-1].num!==s.num){
  for(let j=0;j<5;j++){
   const strip=L('solid','wipe'+i+'_'+j,f-7+j,f+7+j,0,j*216,1920,216,42,{color:j===2?'#ffd460':'#155f55'});
   move(strip,f-7+j,f+7+j,[{at:0,x:-1920,ease:'easeOut'},{at:.48,x:0,ease:'easeIn'},{at:1,x:1920}]);
  }
 }
}
const audio=[{id:'theme',asset:reg('music','music'),from:0,to:cursor,gain:.96,duck:{gain:.85,attack:4,release:7}},{id:'stings',asset:reg('cues','sfx'),from:0,to:cursor,gain:.86}];
save('out/noon-stage.json',{version:1,layers,speech,flows,flowTemplates:read('research/ascension/flow-templates.v0.1.json'),motionTracks,captions:{styles,events},audio});
save('out/noon-manifest.json',{version:1,assets:[...assets.values()],actors:['a','b'].map(k=>({id:k,kind:'portrait',portrait:k,speaker:k}))});
console.log(cursor,flows.length);
