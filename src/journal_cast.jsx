import React from 'react';
import {AbsoluteFill,Audio,Composition,Img,Sequence,staticFile,useCurrentFrame,registerRoot} from 'remotion';
import {blinkAt,mouthAt} from './motion.mjs';
import {actingAt,gazeName} from './journal_acting.mjs';
const FPS=30,W=1280,H=720;
const cast={
 a:{w:770,h:800,scale:.655,x:27,y:85,eye_L:[350,352,.17],eye_R:[516,372,.04],mouth:[427,445,.22],color:'#b4f46c',name:'ずんだもん',role:'社会の闇に興味津々'},
 b:{w:768,h:702,scale:.72,x:724,y:105,eye_L:[298,302,-.24],eye_R:[446,273,-.14],mouth:[391,371,0],color:'#ff87cb',name:'四国めたん',role:'解説・裏取り担当'}
};
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
function Part({id,name,style={}}){const c=cast[id];return <Img src={staticFile('generated/journal-cast/'+id+'/'+name+'.png')} style={{position:'absolute',left:0,top:0,width:c.w,height:c.h,pointerEvents:'none',...style}}/>}
function Feature({id,name,value,eyeScale=1,gaze=[0,0]}){
 const c=cast[id], [x,y,slope]=c[name], mouth=name==='mouth';
 const v=clamp(value), visibility=smooth((v-(mouth?.045:.06))/(mouth?.15:.2));
 const scale=mouth&&id==='b' ? .5+1.08*v : Math.max(.025,v*(mouth?1:eyeScale));
 const matrix='matrix(1,'+((1-scale)*slope)+',0,'+scale+',0,0)';
 return <><Part id={id} name={mouth?name:gazeName(name,...gaze)} style={{opacity:visibility,transformOrigin:x+'px '+y+'px',transform:matrix}}/><Part id={id} name={name+'_closed'} style={{opacity:1-visibility}}/></>
}

function MetanMouth({value,mood=0}){
 const v=smooth(clamp(value)*1.1);
 const x=391,y=371,half=8.8+2.1*v;
 const top=y-1-4.5*v, bottom=y+3.2+11.5*v+1.3*mood;
 const d='M '+(x-half)+' '+(y-0.5)+' Q '+x+' '+top+' '+(x+half)+' '+(y-0.5)+' Q '+x+' '+bottom+' '+(x-half)+' '+(y-0.5)+' Z';
 const smile='M '+(x-half)+' '+(y-0.5)+' Q '+x+' '+(y+5+2*mood)+' '+(x+half)+' '+(y-0.5);
 return <svg viewBox="0 0 768 702" style={{position:'absolute',inset:0,width:768,height:702,pointerEvents:'none'}}>
  {v<.045?<path d={smile} stroke="#805053" strokeWidth="1.65" strokeLinecap="round" fill="none"/>:<path d={d} fill="#dc8c90" stroke="#805053" strokeWidth="1.45" strokeLinejoin="round"/>}
 </svg>
}
function smoothMouth(scene,local,active){
 if(!active)return 0;
 const at=f=>mouthAt(scene?.mouth||[],f,true);
 return .18*at(local-1)+.64*at(local)+.18*at(local+1);
}

function Rig({id,frame,scene,previous}){
 const c=cast[id], active=scene?.speaker===id && frame-scene.start<scene.audioFrames;
 const local=scene?frame-scene.start:0, mouth=id==='b'?smoothMouth(scene,local,active):mouthAt(scene?.mouth||[],local,active);
 const b=blinkAt(frame,id==='a'?22:57);
 const ac=actingAt(scene,previous,frame,id), t=frame/FPS, amp=ac.amp, angle=(id==='a'?0.65:0.3)*Math.sin(t*2.6)*amp+ac.nod*(id==='a'?1.5:-1.3);
 const bob=(id==='a'?2.7:1.3)*Math.sin(t*3.2)*amp+ac.nod*4;
 const brow=(name,x,y,sign)=><Part id={id} name={name} style={{transformOrigin:x+'px '+y+'px',transform:'translateY('+ac.browY+'px) rotate('+(sign*ac.browR)+'deg)'}}/>;
 const patch=(name,k,x,y,w,h)=><Img src={staticFile('generated/journal-cast/a/'+name+'_'+k+'.png')} style={{position:'absolute',left:x,top:y,width:w,height:h,pointerEvents:'none'}}/>;
 return <div style={{position:'absolute',left:c.x,top:c.y+bob,width:c.w,height:c.h,transformOrigin:'50% 85%',transform:'scale('+c.scale+') rotate('+angle+'deg)',translate:((c.scale-1)*c.w/2)+'px '+((c.scale-1)*c.h*.85)+'px'}}>
  {id==='a'?<><Part id={id} name="face_base_motion"/>{patch('ears',ac.ears,0,0,770,215)}{patch('hand',ac.hand,0,425,300,345)}{brow('brow_L',367,281,1)}{brow('brow_R',520,301,-1)}</>:<Part id={id} name="face_base"/>}
  <Feature id={id} name="eye_L" value={b} eyeScale={ac.eye} gaze={[ac.gx,ac.gy]}/><Feature id={id} name="eye_R" value={b} eyeScale={ac.eye} gaze={[ac.gx,ac.gy]}/>{id==='b'?<MetanMouth value={mouth} mood={ac.mood}/>:<Feature id={id} name="mouth" value={mouth}/>}
 </div>
}
function Skyline(){
 return <svg width={W} height={H} style={{position:'absolute',inset:0}}><defs><linearGradient id="sky" x2="0" y2="1"><stop stopColor="#030813"/><stop offset="1" stopColor="#112e4a"/></linearGradient></defs><rect width={W} height={H} fill="url(#sky)"/>{Array.from({length:40},(_,i)=>{let x=i*34-12,h=62+(i*53%170),y=486-h;return <g key={i}><rect x={x} y={y} width={26+i%7} height={h} fill={i%2?'#112033':'#0b182a'}/>{Array.from({length:Math.floor(h/13)},(_,j)=><g key={j}>{[0,1,2].map(k=>(i*7+j*3+k*5)%7<3?<rect key={k} x={x+4+k*7} y={y+7+j*13} width="3" height="4" fill={j%3?'#5a84a6':'#dbbd81'} opacity=".7"/>:null)}</g>)}</g>})}{[130,373,640,907,1150].map(x=><rect key={x} x={x} y="0" width="9" height="525" fill="#253c4f" opacity=".8"/>)}<rect y="480" width={W} height="8" fill="#46667c"/><path d="M0 510H1280" stroke="#2d81ae" strokeWidth="2"/></svg>
}
function Nameplate({id}){const c=cast[id];return <div style={{position:'absolute',left:id==='a'?75:785,top:565,width:390,height:64,background:'linear-gradient(110deg,#e7edf1,#fff)',borderLeft:'7px solid '+c.color,color:'#0b1520',boxShadow:'0 4px 15px #0009',padding:'4px 14px',boxSizing:'border-box',transform:'skewX(-6deg)'}}><div style={{fontSize:25,fontWeight:900}}>{c.name}</div><div style={{fontSize:14,fontWeight:700}}>{c.role}</div></div>}
function Journal({timeline}){
 const frame=useCurrentFrame();
 const scene=timeline.scenes.find(s=>frame>=s.start&&frame<s.start+s.frames)??timeline.scenes.at(-1);
 const previous=timeline.scenes[timeline.scenes.indexOf(scene)-1];
 return <AbsoluteFill style={{fontFamily:'Noto Sans CJK JP, sans-serif',color:'white',background:'#071321',overflow:'hidden'}}>
  <Skyline/>
  <div style={{position:'absolute',left:433,top:94,width:414,height:242,background:'radial-gradient(ellipse at 50% 38%,#235d5c,#071720 70%)',border:'5px solid #7797a7',boxShadow:'0 0 25px #031019',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column'}}>
   <div style={{fontSize:28,fontWeight:900}}>週刊</div><div style={{fontSize:39,fontWeight:900}}><span style={{color:'#b4f46c'}}>ずんだ</span>ジャーナル</div><div style={{fontSize:12,letterSpacing:3,color:'#bed1d6'}}>WEEKLY ZUNDA JOURNAL</div>
   <div style={{marginTop:16,borderTop:'1px solid #639f99',paddingTop:9,fontSize:16}}>今週のニュース、その裏側</div>
  </div>
  <div style={{position:'absolute',top:0,left:0,width:W,height:50,background:'#07121eeb',borderBottom:'2px solid #6eadbf',display:'flex',alignItems:'center',padding:'0 24px',boxSizing:'border-box',gap:18}}><span style={{fontSize:17,fontWeight:900,color:'#a9f66b'}}>JOURNAL</span><span style={{fontSize:20,fontWeight:800}}>番組フォーマット試作</span><span style={{marginLeft:'auto',fontSize:14,color:'#a9bfcf'}}>CAST TEST / v0.7</span></div>
  <Rig id="a" frame={frame} scene={scene} previous={previous}/><Rig id="b" frame={frame} scene={scene} previous={previous}/>
  <div style={{position:'absolute',left:0,top:544,width:W,height:176,background:'linear-gradient(180deg,#52697d 0%,#25384a 9%,#102030 12%,#0b1520 100%)',borderTop:'5px solid #9db0bb',boxShadow:'0 -7px 16px #0003'}}/>
  <Nameplate id="a"/><Nameplate id="b"/>
  <div style={{position:'absolute',left:0,right:0,top:643,bottom:0,background:'#07101bea',borderTop:'2px solid '+(cast[scene?.speaker]?.color??'#fff'),display:'flex',alignItems:'center',justifyContent:'center',fontSize:30,fontWeight:900,textAlign:'center',padding:'0 40px',boxSizing:'border-box'}}>{scene?.text??''}</div>
  <div style={{position:'absolute',right:16,top:525,fontSize:11,color:'#d5e0e7'}}>VOICEVOX:ずんだもん・四国めたん</div>
  {timeline.scenes.map((s,i)=><Sequence key={i} from={s.start} durationInFrames={s.audioFrames} layout="none"><Audio src={staticFile(s.audio)}/></Sequence>)}
 </AbsoluteFill>
}
const fallback={scenes:[],durationInFrames:1};
function Root(){return <Composition id="JournalCastV07" component={Journal} width={W} height={H} fps={FPS} durationInFrames={1} defaultProps={{timeline:fallback}} calculateMetadata={({props})=>({durationInFrames:Math.max(1,props.timeline.durationInFrames)})}/>}
registerRoot(Root);
