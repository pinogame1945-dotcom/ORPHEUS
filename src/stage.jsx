import React,{useEffect,useState} from 'react';
import {captionFont,requiredCaptionFonts} from './caption_fonts.mjs';
import {AbsoluteFill,Composition,Sequence,Loop,Audio,Img,OffthreadVideo,staticFile,registerRoot,useCurrentFrame,delayRender,continueRender,cancelRender} from 'remotion';
import {cameraAt} from './camera.mjs';
import {motionAt} from './keyframes.mjs';
import {mediaFrame} from './media.mjs';
import {graphAt,partialPath,samplePath,graphMode} from './graph.mjs';
import {filterAt,cameraFor,activeVisualOverlays,transitionCoverage,visualProgress,particleState} from './visual_effects.mjs';
import {FPS,WIDTH,HEIGHT} from './model.mjs';
import {visibleLayers,stagePortraitKey} from './stage.mjs';
import {trackVolume} from './audio.mjs';
import {chartGeometry,chartNumber} from './charts.mjs';
import {layerFx,shakeFx,activeOverlays,commentRows,radialPoints} from './effects.mjs';

const fontFamily=p=>captionFont(p)?'"'+captionFont(p).family+'", Noto Sans CJK JP, sans-serif':'Noto Sans CJK JP, sans-serif';
const fontWeight=(p,fallback)=>captionFont(p)?.weight??fallback;
function Chart({chart:c,box,preset,frame,from,to}){
 const g=chartGeometry(c),wide=c.style==='editorial',W=wide?1600:1000;
 const len=Math.min(c.revealFrames??0,to-from);
 const progress=i=>{
  if(!len)return 1;
  const step=len*.38/Math.max(1,c.values.length-1),a=i*step,b=Math.max(1,len-1-(c.values.length-1)*step);
  const t=Math.max(0,Math.min(1,(frame-from-a)/b));return 1-(1-t)**3;
 };
 const source=c.source.replace(/^(?:出典[：:]\s*)+/u,'');
 return <svg viewBox={'0 0 '+W+' 600'} style={box} fontFamily={fontFamily(preset)}>
  <rect width={W} height="600" rx={wide?24:15} fill={wide?'#f5f8fb':'#ffffff'}/>
  {wide&&<rect x="0" y="0" width={W} height="8" rx="4" fill={c.color}/>}
  <text x={wide?60:500} y={wide?67:51} fontSize={wide?42:30} fontWeight="800" textAnchor={wide?'start':'middle'} fill="#17232d">{c.title}</text>
  <text x={wide?60:32} y={wide?108:85} fontSize={wide?26:19} fill="#475569">{c.unit}</text>
  {g.ticks.map((t,i)=><g key={i}><line x1={g.left} x2={g.right} y1={t.y} y2={t.y} stroke="#d6dce2"/><text x={g.left-14} y={t.y+7} fontSize={wide?26:20} textAnchor="end" fill="#475569">{chartNumber(t.value)}</text></g>)}
  <line x1={g.left} x2={g.right} y1={g.bottom} y2={g.bottom} stroke="#334155" strokeWidth="2"/>
  {c.type==='line'&&<polyline fill="none" stroke={c.color} strokeWidth="5" points={g.points.map(p=>p.x+','+p.y).join(' ')}/>}
  {g.points.map((p,i)=>{const a=progress(i),y=g.bottom-(g.bottom-p.y)*a;
   return <g key={i}>
    {c.type==='bar'?<rect x={p.x-g.barWidth/2} y={y} width={g.barWidth} height={g.bottom-y} rx={wide?8:0} fill={p.color??c.color}/>:<circle cx={p.x} cy={p.y} r="7" fill={p.color??c.color}/>}
    <text x={p.x} y={y-(wide?17:13)} fontSize={wide?36:21} fontWeight="800" textAnchor="middle" fill="#17232d" opacity={a>=.995?1:0}>{chartNumber(p.value)}</text>
    <text x={p.x} y={wide?515:523} fontSize={wide?28:19} textAnchor="middle" fill="#334155">{p.label}</text>
   </g>;
  })}
  {c.showSource!==false&&<text x={wide?60:30} y={wide?567:574} fontSize={wide?24:18} fill="#475569">出典：{source}</text>}
 </svg>;
}
function Layer({layer:l,speech,frame}){
 const box={position:'absolute',left:l.x,top:l.y,width:l.width,height:l.height,opacity:l.opacity??1,boxSizing:'border-box'};
 if(l.type==='group')return null;
 if(l.type==='shape'){
  const s=l.shape,w=l.width,h=l.height,paint={fill:s.fill,stroke:s.stroke,strokeWidth:s.strokeWidth};
  return <svg style={{...box,overflow:'visible'}} viewBox={'0 0 '+w+' '+h}>{s.kind==='rect'?<rect width={w} height={h} rx={Math.min(w,h)*s.radius} {...paint}/>:s.kind==='ellipse'?<ellipse cx={w/2} cy={h/2} rx={w/2} ry={h/2} {...paint}/>:<polygon points={s.points.map(p=>p.x*w+','+p.y*h).join(' ')} {...paint}/>}</svg>;
 }
 if(l.type==='chart')return <Chart chart={l.chart} box={box} preset={l.fontPreset} frame={frame} from={l.from} to={l.to}/>;
 if(l.type==='solid')return <div style={{...box,backgroundColor:l.color}}/>;
 if(l.type==='image')return <Img src={staticFile(l.src)} style={{...box,objectFit:l.fit??'contain',transform:l.flip?'scaleX(-1)':undefined}}/>;
 if(l.type==='media'){
  const mask=l.media.mask,style={...box,objectFit:l.fit??'contain',transform:l.flip?'scaleX(-1)':undefined,...(mask?{clipPath:'inset('+['top','right','bottom','left'].map(k=>(mask[k]??0)+'%').join(' ')+')'}:{})};
  if(l.frameSources)return <Img src={staticFile(l.frameSources[mediaFrame(l,frame)])} style={style}/>;
  if(!l.renderSrc)throw Error('Media not prepared: '+l.id);
  const video=<OffthreadVideo muted src={staticFile(l.renderSrc)} style={style}/>;
  return <Sequence from={l.from} durationInFrames={l.to-l.from} layout="none">{l.media.loop?<Loop durationInFrames={l.media.cycleFrames} layout="none">{video}</Loop>:video}</Sequence>;
 }
 if(l.type==='portrait'){
  const key=stagePortraitKey(l,speech,frame);
  return <Img src={staticFile('generated/cast/'+key+'.png')} style={{...box,objectFit:'contain',objectPosition:'center bottom',transform:l.flip?'scaleX(-1)':undefined}}/>;
 }
 if(l.captionLines)return <div style={{...box,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:l.presentation==='popBox'?(l.align==='left'?'flex-start':l.align==='right'?'flex-end':'center'):'center',fontFamily:captionFont(l.fontPreset)?'"'+captionFont(l.fontPreset).family+'", Noto Sans CJK JP, sans-serif':'Noto Sans CJK JP, sans-serif',fontSize:l.fontSize,fontWeight:captionFont(l.fontPreset)?.weight??800,backgroundColor:l.presentation==='outline'?'transparent':l.background,border:l.presentation==='outline'?'4px solid transparent':(l.borderWidth??4)+'px solid '+l.borderColor,borderRadius:l.radius,padding:l.captionRaster?0:l.padding,lineHeight:l.lineHeight+'px',whiteSpace:'pre',boxShadow:l.presentation==='outline'?'none':l.presentation==='popBox'?'0 0 0 2px #0004, 0 5px 9px #0006':'0 3px 8px #0002',...(l.presentation==='outline'?{WebkitTextStroke:'7px '+l.borderColor,paintOrder:'stroke fill',textShadow:'0 3px 5px #0008'}:{})}}>
  {l.captionRaster?<Img src={staticFile(l.captionRaster)} style={{position:'absolute',left:-(l.borderWidth??4),top:-(l.borderWidth??4),width:l.width,height:l.height,objectFit:'fill'}}/>:l.captionLines.map((line,i)=><div key={i} style={{height:l.lineHeight,flexShrink:0}}>{line.map((g,j)=><span key={j} style={{color:g.color}}>{g.text}</span>)}</div>)}
 </div>;
 if(l.textRaster)return <div style={{...box,backgroundColor:l.background??'transparent',border:l.borderColor?'4px solid '+l.borderColor:undefined,borderRadius:l.radius??0}}><Img src={staticFile(l.textRaster)} style={{position:'absolute',left:l.borderColor?-4:0,top:l.borderColor?-4:0,width:l.width,height:l.height,objectFit:'fill'}}/></div>;
 return <div style={{...box,display:'flex',alignItems:'center',justifyContent:l.align==='left'?'flex-start':'center',textAlign:l.align??'center',fontFamily:fontFamily(l.fontPreset),fontSize:l.fontSize??48,fontWeight:fontWeight(l.fontPreset,l.fontWeight??700),color:l.color??'#111',backgroundColor:l.background??'transparent',border:l.borderColor?'4px solid '+l.borderColor:undefined,borderRadius:l.radius??0,padding:l.padding??12,lineHeight:1.35,whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{l.text}</div>;
}
function Overlay({effect:e,frame}){
 if(e.type==='dim')return <AbsoluteFill style={{backgroundColor:e.color,opacity:e.opacity}}/>;
 if(e.type==='spotlight'){
  const r=e.rect;
  return <svg width={WIDTH} height={HEIGHT} style={{position:'absolute',inset:0}}><path d={`M0 0 H${WIDTH} V${HEIGHT} H0 Z M${r.x} ${r.y} h${r.width} v${r.height} h-${r.width} Z`} fill={e.color} opacity={e.opacity} fillRule="evenodd"/></svg>;
 }
 if(e.type==='radial')return <svg width={WIDTH} height={HEIGHT} style={{position:'absolute',inset:0,opacity:e.opacity}}>{Array.from({length:e.count},(_,i)=><polygon key={i} points={radialPoints(e,i)} fill={e.color}/>)}</svg>;
 if(e.type==='time_skip')return <AbsoluteFill style={{backgroundColor:e.background,color:e.color,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:fontFamily(e.fontPreset),fontWeight:fontWeight(e.fontPreset,800),fontSize:e.fontSize,textAlign:'center',whiteSpace:'pre-wrap',padding:80,boxSizing:'border-box'}}>{e.text}</AbsoluteFill>;
 if(e.type==='comments')return <div style={{position:'absolute',left:e.x,top:e.y,width:e.width,height:e.height,overflow:'hidden',background:'#101010d9',padding:'0 20px',boxSizing:'border-box',borderRadius:14,fontFamily:fontFamily(e.fontPreset),fontSize:e.fontSize,color:'#fff',fontWeight:fontWeight(e.fontPreset,700)}}>
  {commentRows(e,frame).map((text,i)=><div key={i} style={{height:e.rowHeight,display:'flex',alignItems:'center',borderBottom:'1px solid #ffffff33',boxSizing:'border-box',whiteSpace:'nowrap'}}>{text}</div>)}
 </div>;
 return null;
}
function GraphPath({layer:l,geometry:g}){
 const p=l.path,points=partialPath(g,g.visible);if(points.length<2)return null;
 const tip=samplePath(g,g.visible),size=Math.max(12,p.strokeWidth*3),a=tip.angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
 const left=[tip.x-size*c-size*.5*s,tip.y-size*s+size*.5*c],right=[tip.x-size*c+size*.5*s,tip.y-size*s-size*.5*c];
 return <svg width={WIDTH} height={HEIGHT} style={{position:'absolute',inset:0,overflow:'visible',opacity:l.opacity??1}}><polyline points={points.map(q=>q.x+','+q.y).join(' ')} fill="none" stroke={p.stroke} strokeWidth={p.strokeWidth} strokeLinecap="round" strokeLinejoin="round"/>{p.arrow&&<polygon points={[[tip.x,tip.y],left,right].map(q=>q.join(',')).join(' ')} fill={p.stroke}/>}</svg>;
}
function VisualOverlay({effect:e,frame}){
 const p=visualProgress(e,frame);
 if(['fadeColor','flash','wipe','slide'].includes(e.type)){
  const coverage=transitionCoverage(e,frame);
  if(e.type==='fadeColor'||e.type==='flash')return <AbsoluteFill style={{backgroundColor:e.color,opacity:coverage}}/>;
  const hidden=(1-coverage)*100;
  const inset={left:'0 '+hidden+'% 0 0',right:'0 0 0 '+hidden+'%',up:'0 0 '+hidden+'% 0',down:hidden+'% 0 0 0'}[e.direction];
  if(e.type==='wipe')return <AbsoluteFill style={{backgroundColor:e.color,clipPath:'inset('+inset+')'}}/>;
  const move={left:'translateX(-'+hidden+'%)',right:'translateX('+hidden+'%)',up:'translateY(-'+hidden+'%)',down:'translateY('+hidden+'%)'}[e.direction];
  return <AbsoluteFill style={{backgroundColor:e.color,transform:move}}/>;
 }
 if(e.type==='shockwave')return <svg width={WIDTH} height={HEIGHT} style={{position:'absolute',inset:0}}><circle cx={e.x} cy={e.y} r={Math.max(1,p*e.radius)} fill="none" stroke={e.color} strokeWidth={Math.max(2,20*(1-p))} opacity={e.opacity*(1-p)}/></svg>;
 return <svg width={WIDTH} height={HEIGHT} style={{position:'absolute',inset:0}}>{particleState(e,frame).map((a,i)=><circle key={i} cx={a.x} cy={a.y} r={a.r} fill={e.color} opacity={a.opacity}/>)}</svg>;
}
const loadedCaptionFonts=new Map();
function loadCaptionFont(f){
 if(!loadedCaptionFonts.has(f.family)){
  const face=new FontFace(f.family,'url("'+staticFile(f.src)+'")',{weight:String(f.weight)});
  loadedCaptionFonts.set(f.family,face.load().then(ready=>{document.fonts.add(ready);}));
 }
 return loadedCaptionFonts.get(f.family);
}
function useCaptionFonts(layers){
 const fonts=requiredCaptionFonts(layers.filter(l=>!l.captionRaster&&!l.textRaster));
 const [handle]=useState(()=>fonts.length?delayRender('Load caption fonts'):null);
 const identity=fonts.map(f=>f.family).sort().join('|');
 useEffect(()=>{
  if(handle===null)return;
  Promise.all(fonts.map(loadCaptionFont)).then(()=>continueRender(handle)).catch(err=>cancelRender(err));
 },[handle,identity]);
}
function Stage({layers,speech,audioTracks=[],effects=[],cameras=[],motionTracks=[],visualEffects=[],visualOnly=false}){
 useCaptionFonts([...layers,...effects]);
 const frame=useCurrentFrame(),shake=shakeFx(effects,frame);
 const camera=motionAt(motionTracks,'@camera',frame)??cameraAt(cameras,frame);
 const graph=graphMode(layers)?graphAt(layers,effects,motionTracks,frame):null;
 const ordered=[...visibleLayers({layers},frame).map(l=>({l,z:l.z,order:l.order})),...activeOverlays(effects,frame).map(e=>({e,z:e.z,order:e.order}))].sort((a,b)=>a.z-b.z||a.order-b.order);
 return <AbsoluteFill style={{backgroundColor:'#000',overflow:'hidden'}}>
  <AbsoluteFill style={{transform:`translate(${shake.x}px,${shake.y}px) scale(${shake.scale})`}}>
   {ordered.map(({l,e})=>{
    if(e)return <Overlay key={e.id} effect={e} frame={frame}/>;
    if(l.type==='group')return null;
    if(graph){
     const hud=l.screenSpace===true||Boolean(l.captionLines),view=hud?{x:0,y:0,scale:1}:cameraFor(visualEffects,l.id,frame,camera);
     const v=graph.state(l.id);
     return <AbsoluteFill key={l.id} style={{transformOrigin:'0 0',transform:`translate(${view.x}px,${view.y}px) scale(${view.scale})`}}><AbsoluteFill style={{opacity:v.opacity,filter:filterAt(visualEffects,l.id,frame,speech),transformOrigin:'0 0',transform:'matrix('+v.matrix.join(',')+')'}}>{l.type==='path'?<GraphPath layer={l} geometry={graph.path(l.id)}/>:<Layer layer={l} speech={speech} frame={frame}/>}</AbsoluteFill></AbsoluteFill>;
    }
    const parent=l.attachTo?layers.find(p=>p.id===l.attachTo):l;
    const f=layerFx(effects,parent.id,frame);
    const m=motionAt(motionTracks,parent.id,frame);
    const motionStyle=m?{opacity:m.opacity,transform:`translate(${m.x}px,${m.y}px) rotate(${m.rotation}deg) scale(${m.scale*(m.scaleX??1)},${m.scale*(m.scaleY??1)})`,transformOrigin:`${parent.x+parent.width*m.pivot.x}px ${parent.y+parent.height*m.pivot.y}px`}:null;
    const hud=l.screenSpace===true||Boolean(l.captionLines);
    const view=hud?{x:0,y:0,scale:1}:cameraFor(visualEffects,l.id,frame,camera);
    return <AbsoluteFill key={l.id} style={{transformOrigin:'0 0',transform:`translate(${view.x}px,${view.y}px) scale(${view.scale})`}}><AbsoluteFill style={{opacity:f.opacity,filter:filterAt(visualEffects,l.id,frame,speech),transform:`translate(${f.x}px,${f.y}px) scale(${f.scale})`,transformOrigin:`${parent.x+parent.width/2}px ${parent.y+parent.height/2}px`}}>{motionStyle?<AbsoluteFill style={motionStyle}><Layer layer={l} speech={speech} frame={frame}/></AbsoluteFill>:<Layer layer={l} speech={speech} frame={frame}/>}</AbsoluteFill></AbsoluteFill>;
   })}
  </AbsoluteFill>
  {activeVisualOverlays(visualEffects,frame).map(e=><VisualOverlay key={e.id} effect={e} frame={frame}/>)}
  {!visualOnly&&<StageAudio speech={speech} audioTracks={audioTracks} layers={layers}/>}
 </AbsoluteFill>;
}
function StageAudio({speech=[],audioTracks=[],layers=[]}){const media=layers.filter(l=>l.type==='media'&&l.mediaAudio);return <>{media.map(l=><Sequence key={'media-'+l.id} from={l.from} durationInFrames={l.to-l.from} layout="none">{l.media.loop?<Loop durationInFrames={l.media.cycleFrames} layout="none"><Audio src={staticFile(l.mediaAudio)} volume={l.media.volume}/></Loop>:<Audio src={staticFile(l.mediaAudio)} volume={l.media.volume}/>}</Sequence>)}  {audioTracks.map(t=><Sequence key={'audio-'+t.id} from={t.from} durationInFrames={t.to-t.from} layout="none"><Audio src={staticFile(t.renderSrc)} volume={f=>trackVolume(t,f,speech)}/></Sequence>)}
  {speech.map((s,i)=><Sequence key={i} from={s.from} durationInFrames={s.to-s.from} layout="none"><Audio src={staticFile(s.audio)} volume={s.gain??1}/></Sequence>)}
 </>;}
function Root(){return <><Composition id="ORPHEUSStage" component={Stage} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{durationInFrames:1,layers:[],speech:[]}} calculateMetadata={({props})=>({durationInFrames:props.durationInFrames})}/><Composition id="ORPHEUSAudio" component={StageAudio} durationInFrames={1} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{durationInFrames:1,speech:[],audioTracks:[]}} calculateMetadata={({props})=>({durationInFrames:props.durationInFrames})}/></>;}
registerRoot(Root);
