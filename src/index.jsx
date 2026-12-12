import React from 'react';
import {AbsoluteFill,Composition,Sequence,Audio,staticFile,registerRoot,useCurrentFrame,interpolate} from 'remotion';
import {FPS,WIDTH,HEIGHT,VOICES} from './model.mjs';
const accents={a:'#76e0a3',b:'#f5a9d7'};
const panels={
 intro:['通信の門番','ファイアウォール','ネットワークを通る通信を制御'],
 network:['通信の流れ','外部 → 門番 → 内部','通信ルールで通過を判断'],
 rules:['許可と拒否','必要な通信は許可','不要な通信は拒否'],
 limits:['万能ではない','許可された通信にもリスク','他の対策と組み合わせる'],
 summary:['今日の結論','必要な通信だけを許可','守る対象を把握する'],
};
function Avatar({speaker,active}){
 const c=accents[speaker];
 return <div style={{width:260,textAlign:'center',opacity:active?1:0.55}}>
  <svg width="230" height="230" viewBox="0 0 230 230">
   <circle cx="115" cy="115" r="103" fill="#172c43" stroke={c} strokeWidth={active?8:3}/>
   <ellipse cx="115" cy="125" rx="68" ry="64" fill="#f8e8d2"/>
   <path d="M51 105 Q58 45 115 51 Q172 45 179 105 Q145 87 115 69 Q85 94 51 105" fill={c}/>
   <circle cx="91" cy="125" r="7" fill="#233548"/><circle cx="139" cy="125" r="7" fill="#233548"/>
   <path d="M98 154 Q115 169 132 154" fill="none" stroke="#233548" strokeWidth="5" strokeLinecap="round"/>
  </svg>
  <div style={{fontSize:32,color:c,fontWeight:700}}>{speaker==='a'?'聞き手':'解説役'}</div>
 </div>;
}
function Scene({scene,title,credits}){
 const frame=useCurrentFrame(),panel=panels[scene.visual];
 const opacity=interpolate(frame,[0,6],[0,1],{extrapolateRight:'clamp'});
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 30%, #213a57 0%, #101b2d 70%)',color:'#eaf2ff',fontFamily:'Noto Sans CJK JP, sans-serif'}}>
  <div style={{position:'absolute',top:38,left:80,fontSize:30,color:'#9db5d3',letterSpacing:4}}>ORPHEUS / SECURITY BASICS</div>
  <div style={{position:'absolute',top:90,left:80,right:80,fontSize:48,fontWeight:700}}>{title}</div>
  <div style={{position:'absolute',top:185,left:370,width:1180,height:510,border:'2px solid #45627d',borderRadius:28,background:'#14263b',padding:56,boxSizing:'border-box',display:'flex',flexDirection:'column',justifyContent:'center',gap:36,opacity}}>
   <div style={{fontSize:34,color:'#9db5d3'}}>{panel[0]}</div>
   <div style={{fontSize:72,fontWeight:800,color:'#f2f7ff'}}>{panel[1]}</div>
   <div style={{fontSize:40,color:'#b9d0e6'}}>{panel[2]}</div>
   {scene.visual==='network'&&<div style={{display:'flex',gap:16,alignItems:'center'}}>{['外部','制御','内部'].map((t,i)=><React.Fragment key={t}>{i>0&&<span style={{fontSize:38}}>→</span>}<span style={{border:'2px solid #76e0a3',borderRadius:12,padding:'14px 30px',fontSize:32}}>{t}</span></React.Fragment>)}</div>}
  </div>
  <div style={{position:'absolute',left:55,top:455}}><Avatar speaker="a" active={scene.speaker==='a'}/></div>
  <div style={{position:'absolute',right:55,top:455}}><Avatar speaker="b" active={scene.speaker==='b'}/></div>
  <div style={{position:'absolute',left:75,right:75,bottom:100,height:210,background:'#0b1526',borderRadius:25,border:'3px solid '+accents[scene.speaker],display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',padding:'18px 32px',boxSizing:'border-box',color:accents[scene.speaker],fontWeight:700,fontSize:58,lineHeight:1.35}}>
   {scene.lines.map((line,i)=><div key={i} style={{whiteSpace:'nowrap'}}>{line}</div>)}
  </div>
  <div style={{position:'absolute',bottom:35,left:80,right:80,textAlign:'right',fontSize:23,color:'#9db5d3'}}>{credits.join(' / ')}</div>
  <Audio src={staticFile(scene.audio)}/>
 </AbsoluteFill>;
}
function Video({title,scenes,credits}){
 return <AbsoluteFill>{scenes.map((scene,i)=><Sequence key={i} from={scene.start} durationInFrames={scene.frames}><Scene scene={scene} title={title} credits={credits}/></Sequence>)}</AbsoluteFill>;
}
function Root(){return <Composition id="ORPHEUS" component={Video} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{title:'ORPHEUS',scenes:[],durationInFrames:1,credits:Object.values(VOICES).map(v=>v.credit)}} calculateMetadata={({props})=>({durationInFrames:props.durationInFrames})}/>;}
registerRoot(Root);
