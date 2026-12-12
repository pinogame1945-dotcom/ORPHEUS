import React from 'react';
import {AbsoluteFill,Composition,Sequence,Audio,staticFile,registerRoot,useCurrentFrame,interpolate} from 'remotion';
import {FPS,WIDTH,HEIGHT,VOICES,visibleCast} from './model.mjs';
import {Character,palette} from './portrait.jsx';
const chapters=['intro','network','rules','limits','summary'];
const copy={
 intro:['01 / 導入','通信の門番','ファイアウォールは通信をルールで制御する'],
 network:['02 / 仕組み','通信をどう制御する？','外部・ファイアウォール・内部の関係'],
 rules:['03 / 判断','許可と拒否','必要な通信だけを通す'],
 limits:['04 / 限界','万能の盾ではない','許可された通信にもリスクがある'],
 summary:['05 / 結論','守る対象を把握する','複数の対策を組み合わせる'],
};
const green='#82e0aa',red='#ff8293',blue='#8ec6ff';
function Icon({kind,x,y,color=blue}){
 return <g transform={'translate('+x+' '+y+')'} stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
 {kind==='globe'&&<><circle r="44"/><ellipse rx="20" ry="44"/><path d="M-42 0H42 M-35 -24H35 M-35 24H35"/></>}
 {kind==='shield'&&<><path d="M0 -48 L42 -32 V5 Q37 35 0 48 Q-37 35 -42 5 V-32Z" fill="#173b52"/><path d="M-19 1 L-6 14 L20 -15"/></>}
 {kind==='server'&&<>{[-28,5,38].map(z=><g key={z}><rect x="-44" y={z-13} width="88" height="26" rx="6"/><circle cx="-29" cy={z} r="3" fill={color}/><path d={'M-15 '+z+'H27'}/></g>)}</>}
 {kind==='warning'&&<><path d="M0 -48 L47 38 H-47Z"/><path d="M0 -19V11 M0 25V26" strokeWidth="7"/></>}
 </g>;
}
function Diagram({visual,frame}){
 const travel=(frame%66)/66;
 const node=(x,y,label,kind,color)=> <g key={label}><rect x={x-114} y={y-80} width="228" height="164" rx="22" fill="#11253b" stroke={color} strokeOpacity=".65" strokeWidth="2"/><Icon kind={kind} x={x} y={y-11} color={color}/><text x={x} y={y+63} fill="#e9f2ff" textAnchor="middle" fontSize="26" fontWeight="700">{label}</text></g>;
 const link=(x1,x2,y,color)=> <g stroke={color} strokeWidth="4" fill="none"><path d={'M'+x1+' '+y+'H'+x2} strokeDasharray="9 9" opacity=".8"/><path d={'M'+(x2-12)+' '+(y-8)+'L'+x2+' '+y+'L'+(x2-12)+' '+(y+8)}/></g>;
 const packet=(x1,x2,y,color)=> <circle cx={x1+(x2-x1)*travel} cy={y} r="9" fill={color}/>;
 return <svg width="100%" height="100%" viewBox="0 0 1000 300" style={{overflow:'visible'}}>
 {['intro','network'].includes(visual)&&<>{link(239,376,137,blue)}{link(624,761,137,green)}{packet(239,376,137,blue)}{packet(624,761,137,green)}{node(125,137,'外部','globe',blue)}{node(500,137,'制御','shield',green)}{node(875,137,'内部','server',blue)}<text x="500" y="278" fontSize="24" textAnchor="middle" fill="#9eb8d1">通信のルールを適用する境界</text></>}
 {visual==='rules'&&<>{node(500,145,'ルール判定','shield',blue)}{link(85,370,145,blue)}{link(630,910,82,green)}{link(630,910,212,red)}{packet(85,370,145,blue)}{packet(630,910,82,green)}<path d="M900 196l28 28m0 -28l-28 28" stroke={red} strokeWidth="6" strokeLinecap="round"/><text x="150" y="114" fill="#dbeaff" textAnchor="middle" fontSize="26">受信</text><text x="770" y="54" fill={green} fontSize="29">許可</text><text x="770" y="186" fill={red} fontSize="29">拒否</text></>}
 {visual==='limits'&&<>{node(125,145,'許可通信','globe',blue)}{node(500,145,'通過','shield',green)}{node(875,145,'脆弱性','warning',red)}{link(239,376,145,green)}{link(624,761,145,red)}{packet(624,761,145,red)}<text x="500" y="280" fontSize="25" textAnchor="middle" fill={red}>通信の許可 ≠ アプリの安全</text></>}
 {visual==='summary'&&<>{['資産の把握','必要な通信','多層防御'].map((s,i)=><g key={s} transform={'translate('+(45+i*320)+' 56)'}><rect width="270" height="175" rx="22" fill="#112a3b" stroke={green} strokeOpacity=".65" strokeWidth="2"/><circle cx="135" cy="62" r="29" fill="#1d5b4a"/><path d="M121 62l9 10 20-21" stroke={green} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/><text x="135" y="137" fontSize="29" textAnchor="middle" fontWeight="700" fill="#ecf8ff">{s}</text></g>)}</>}
 </svg>;
}
function Scene({scene,title,credits,number,total,totalFrames}){
 const frame=useCurrentFrame(),global=scene.start+frame;
 const enter=interpolate(frame,[0,10],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const color=palette[scene.speaker]??'#e6c783', cast=visibleCast(scene), info=copy[scene.visual],chapter=chapters.indexOf(scene.visual);
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 15%, #233d60 0%, #0d192c 69%, #080e1b 100%)',color:'#eaf2ff',fontFamily:'Noto Sans CJK JP, sans-serif',overflow:'hidden'}}>
  <AbsoluteFill style={{backgroundImage:'linear-gradient(#8ec6ff0b 1px, transparent 1px),linear-gradient(90deg,#8ec6ff0b 1px, transparent 1px)',backgroundSize:'64px 64px',transform:'translateY('+((global/4)%64)+'px)',pointerEvents:'none'}}/>
  <div style={{position:'absolute',top:0,left:0,height:7,width:1920*Math.min(1,(global+1)/totalFrames),background:'linear-gradient(90deg,#83db91,#8ec6ff,#f59cc7)'}}/>
  <div style={{position:'absolute',top:34,left:65,display:'flex',alignItems:'center',gap:24}}>
   <div style={{fontSize:29,fontWeight:800,letterSpacing:6,color:'#b1d8ff'}}>ORPHEUS</div><div style={{height:28,width:2,background:'#597594'}}/><div style={{fontSize:25,color:'#9cb5d3'}}>SECURITY BASICS / EP. 01</div>
  </div>
  <div style={{position:'absolute',right:65,top:35,fontSize:25,color:'#9cb5d3'}}>SCENE {String(number+1).padStart(2,'0')} / {String(total).padStart(2,'0')}</div>
  <div style={{position:'absolute',top:83,left:65,right:65,fontSize:48,fontWeight:800}}>{title}</div>
  <div style={{position:'absolute',top:159,left:65,right:65,display:'flex',gap:10}}>
   {['導入','仕組み','ルール','限界','まとめ'].map((s,i)=><div key={s} style={{flex:1,textAlign:'center',fontSize:24,padding:'8px 0',borderBottom:'4px solid '+(i===chapter?color:i<chapter?'#7496b6':'#30435b'),color:i===chapter?'#fff':'#8ca6c2',fontWeight:i===chapter?800:500}}>{s}</div>)}
  </div>
  <div style={{position:'absolute',top:235,left:cast.length?385:100,width:cast.length?1150:1720,height:495,border:'1px solid #56789c',borderRadius:26,background:'linear-gradient(145deg,#182d47,#0c1c30)',boxShadow:'0 16px 48px #0006',padding:'25px 40px',boxSizing:'border-box',opacity:.72+.28*enter,transform:'translateY('+((1-enter)*8)+'px)'}}>
   <div style={{fontSize:23,fontWeight:700,letterSpacing:3,color:color}}>{info[0]}</div>
   <div style={{fontSize:55,fontWeight:800,marginTop:6}}>{info[1]}</div>
   <div style={{fontSize:27,color:'#a8c4de',marginTop:7}}>{info[2]}</div>
   <div style={{height:300,marginTop:12}}><Diagram visual={scene.visual} frame={frame}/></div>
  </div>
  {cast.includes("a")&&<div style={{position:'absolute',left:32,top:284}}><Character speaker="a" scene={scene} frame={frame}/></div>}
  {cast.includes("b")&&<div style={{position:'absolute',right:32,top:284}}><Character speaker="b" scene={scene} frame={frame}/></div>}
  <div style={{position:'absolute',left:65,right:65,top:752,height:245,background:'#0a1426f5',border:'2px solid '+color,borderRadius:24,padding:'18px 42px',boxSizing:'border-box',boxShadow:'0 10px 30px #0005'}}>
   <div style={{display:'flex',alignItems:'center',gap:12,fontSize:27,fontWeight:800,color}}><span style={{width:12,height:12,borderRadius:12,background:color}}/>{scene.speakerName??VOICES[scene.speaker].name}<span style={{fontSize:20,color:'#819bb6',fontWeight:500}}>{VOICES[scene.speaker].role}</span></div>
   <div style={{height:161,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',fontSize:57,lineHeight:1.26,fontWeight:800,color:'#f8fbff'}}>
    {scene.lines.map((line,i)=><div key={i} style={{whiteSpace:'nowrap'}}>{line}</div>)}
   </div>
  </div>
  <div style={{position:'absolute',bottom:26,left:65,fontSize:20,color:'#829bb7'}}>ORPHEUS / FROM KNOWLEDGE TO NARRATIVE</div>
  <div style={{position:'absolute',bottom:26,right:65,fontSize:20,color:'#829bb7'}}>{credits.join(' / ')} / 立ち絵：坂本アヒル</div>
  <Audio src={staticFile(scene.audio)}/>
 </AbsoluteFill>;
}
function Video({title,scenes,credits,durationInFrames}){
 return <AbsoluteFill>{scenes.map((scene,i)=><Sequence key={i} from={scene.start} durationInFrames={scene.frames}><Scene scene={scene} title={title} credits={credits} number={i} total={scenes.length} totalFrames={durationInFrames}/></Sequence>)}</AbsoluteFill>;
}
function Root(){return <Composition id="ORPHEUS" component={Video} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{title:'ORPHEUS',scenes:[],durationInFrames:1,credits:[]}} calculateMetadata={({props})=>({durationInFrames:props.durationInFrames})}/>;}
registerRoot(Root);
