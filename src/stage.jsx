import React from 'react';
import {AbsoluteFill,Composition,Sequence,Audio,Img,staticFile,registerRoot,useCurrentFrame} from 'remotion';
import {FPS,WIDTH,HEIGHT} from './model.mjs';
import {visibleLayers,stagePortraitKey} from './stage.mjs';
import {trackVolume} from './audio.mjs';

function Layer({layer:l,speech,frame}){
 const box={position:'absolute',left:l.x,top:l.y,width:l.width,height:l.height,opacity:l.opacity??1,boxSizing:'border-box'};
 if(l.type==='solid')return <div style={{...box,backgroundColor:l.color}}/>;
 if(l.type==='image')return <Img src={staticFile(l.src)} style={{...box,objectFit:l.fit??'contain',transform:l.flip?'scaleX(-1)':undefined}}/>;
 if(l.type==='portrait'){
  const key=stagePortraitKey(l,speech,frame);
  return <Img src={staticFile('generated/cast/'+key+'.png')} style={{...box,objectFit:'contain',objectPosition:'center bottom',transform:l.flip?'scaleX(-1)':undefined}}/>;
 }
 if(l.captionLines)return <div style={{...box,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',fontFamily:'Noto Sans CJK JP, sans-serif',fontSize:l.fontSize,fontWeight:800,backgroundColor:l.background,border:'4px solid '+l.borderColor,borderRadius:l.radius,padding:l.padding,lineHeight:l.lineHeight+'px',whiteSpace:'pre',boxShadow:'0 3px 8px #0002'}}>
  {l.captionLines.map((line,i)=><div key={i} style={{height:l.lineHeight,flexShrink:0}}>{line.map((g,j)=><span key={j} style={{color:g.color}}>{g.text}</span>)}</div>)}
 </div>;
 return <div style={{...box,display:'flex',alignItems:'center',justifyContent:l.align==='left'?'flex-start':'center',textAlign:l.align??'center',fontFamily:'Noto Sans CJK JP, sans-serif',fontSize:l.fontSize??48,fontWeight:l.fontWeight??700,color:l.color??'#111',backgroundColor:l.background??'transparent',border:l.borderColor?'4px solid '+l.borderColor:undefined,borderRadius:l.radius??0,padding:l.padding??12,lineHeight:1.35,whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{l.text}</div>;
}
function Stage({layers,speech,audioTracks=[]}){
 const frame=useCurrentFrame();
 return <AbsoluteFill style={{backgroundColor:'#000',overflow:'hidden'}}>
  {visibleLayers({layers},frame).map(l=><Layer key={l.id} layer={l} speech={speech} frame={frame}/>)}
  {audioTracks.map(t=><Sequence key={'audio-'+t.id} from={t.from} durationInFrames={t.to-t.from} layout="none"><Audio src={staticFile(t.renderSrc)} volume={f=>trackVolume(t,f,speech)}/></Sequence>)}
  {speech.map((s,i)=><Sequence key={i} from={s.from} durationInFrames={s.to-s.from} layout="none"><Audio src={staticFile(s.audio)} volume={s.gain??1}/></Sequence>)}
 </AbsoluteFill>;
}
function Root(){return <Composition id="ORPHEUSStage" component={Stage} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{durationInFrames:1,layers:[],speech:[]}} calculateMetadata={({props})=>({durationInFrames:props.durationInFrames})}/>;}
registerRoot(Root);
