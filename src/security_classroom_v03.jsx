import React, {useEffect,useState} from 'react';
import {AbsoluteFill,Audio,Composition,Img,Sequence,staticFile,useCurrentFrame,registerRoot,delayRender,continueRender,cancelRender} from 'remotion';
import {eyeState,mouthState} from './journal_sprite.mjs';
import {roleFor} from './acting.mjs';
import {offsets} from './journal_poses.mjs';
import {CAPTION_FONTS} from './caption_fonts.mjs';
import {layoutProgress,reveal,underline,cueFrame,focusOpacity} from './classroom_motion.mjs';
import {CLASSROOM_THEME,DEMO_LESSON} from './classroom_presets.mjs';
const T=CLASSROOM_THEME,{width:W,height:H,fps:FPS}=T;
const C={a:{actor:'zundamon',name:'ずんだもん',color:'#d2eaa0'},b:{actor:'metan',name:'四国めたん',color:'#f4c0d7'}};
const cl=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=cl(x);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;
const box=(x,y,w,h)=>({position:'absolute',left:x,top:y,width:w,height:h,boxSizing:'border-box'});
function poseFor(scene,id){if(!scene)return 'normal';const r=roleFor(scene,id);if(['happy','confused','surprised','angry'].includes(r.emotion))return r.emotion;if(r.emotion==='panic')return 'surprised';if(r.pose==='think')return 'confused';if(['point','raise','whisper'].includes(r.pose))return 'explain';return 'normal'}
function Actor({id,scene,frame,p}){
 const c=C[id],pose=poseFor(scene,id),w=lerp(T.cast.intro.width,T.cast.explain.width,p),h=w*1402/1122;
 const x=lerp(T.cast.intro[id],T.cast.explain[id],p),y=lerp(T.cast.intro.bottom,T.cast.explain.bottom,p)-h;
 const path=pose==='normal'?'generated/journal-sprite/'+c.actor+'/'+eyeState(frame,id)+'-'+mouthState(scene,frame,id)+'.png':'generated/journal-poses/'+c.actor+'/'+pose+'/base.png';
 return <Img src={staticFile(path)} style={{...box(x,y+(pose==='normal'?0:(offsets[id][pose]||0)*w/448),w,h),objectFit:'contain',filter:'drop-shadow(2px 3px 0px #273d3028)'}}/>;
}
const KEI=CAPTION_FONTS.keifont.family;
function useKeifont(){const [handle]=useState(()=>delayRender('Load keifont'));useEffect(()=>{const f=new FontFace(KEI,'url('+staticFile(CAPTION_FONTS.keifont.src)+')',{weight:'400'});f.load().then(loaded=>{document.fonts.add(loaded);continueRender(handle)}).catch(cancelRender)},[handle]);}
const displayFont={fontFamily:KEI+', Noto Sans CJK JP, sans-serif',fontWeight:400};
function Background(){return <AbsoluteFill style={{background:'#fff3d9'}}>
 <svg width={W} height={H} style={{position:'absolute',inset:0}} aria-hidden="true">
 <rect width="1280" height="720" fill="#fff5df"/>
 <rect y="78" width="1280" height="502" fill="#f9f1de"/>
 {Array.from({length:9},(_,i)=><path key={i} d={'M'+(i*160)+' 78 V580'} stroke="#ece2cd" strokeWidth="2"/>)}
 <rect x="18" y="103" width="91" height="260" rx="6" fill="#c2e7f2" stroke="#fffdf5" strokeWidth="12"/>
 <path d="M64 103 V363 M18 231 H109" stroke="#fffdf5" strokeWidth="7"/>
 <path d="M25 177 L101 122 M25 218 L101 163" stroke="#e9f8ff" strokeWidth="11" opacity=".8"/>
 <rect x="1171" y="103" width="91" height="260" rx="6" fill="#c2e7f2" stroke="#fffdf5" strokeWidth="12"/>
 <path d="M1216 103 V363 M1171 231 H1262" stroke="#fffdf5" strokeWidth="7"/>
 <path d="M1178 177 L1254 122 M1178 218 L1254 163" stroke="#e9f8ff" strokeWidth="11" opacity=".8"/>
 <rect y="578" width="1280" height="142" fill="#e7c99c"/>
 <path d="M0 578 H1280" stroke="#c8a478" strokeWidth="5"/>
 <path d="M0 609 H1280 M0 662 H1280" stroke="#d5b58a" strokeWidth="2"/>
 </svg>
 </AbsoluteFill>}
function Board({p,frame,scene,index,scenes,lesson}){
 const [x,y,w,h]=T.board.intro.map((v,i)=>lerp(v,T.board.explain[i],p));
 const at=(i,f=0)=>cueFrame(scenes,i,f);
 const anim=(i,f=0)=>reveal(frame,at(i,f));
 const show=(i,f=0)=>anim(i,f).opacity;
 const g=anim(lesson.govern.cue);
 const focus=(cue)=>index===cue?1:focusOpacity(frame,scene?.start??0,(scene?.start??0)+(scene?.frames??0),index<lesson.govern.cue||index>=lesson.summaryCue);
 const cards=lesson.cards;
 return <div style={{...box(x,y,w,h),border:'12px solid #c49a65',borderRadius:9,background:'#28564a',boxShadow:'0 5px 0 #a98253, inset 0 0 0 2px #e7e1ba55',overflow:'hidden',color:'#fffdf1'}}>
 <div style={{...box(0,0,w-24,h-24),opacity:1-p,display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',textAlign:'center',padding:18}}>
 <div style={{...displayFont,fontSize:26,color:'#f8e2a0'}}>{lesson.episodeNumber}</div>
 <div style={{...displayFont,fontSize:49,margin:'13px 0',textShadow:'2px 3px 0 #123d32'}}>{lesson.topic}</div>
 <div style={{height:5,width:190,background:'#f4cf7a'}}/>
 <div style={{...displayFont,fontSize:29,marginTop:18}}>{lesson.subtitle}</div>
 </div>
 <div style={{...box(0,0,w-24,h-24),opacity:ease((p-.55)/.45),overflow:'hidden'}}>
 <div style={{...box(85,15,850,58),...displayFont,fontSize:38,textAlign:'center',textShadow:'1px 2px 0 #173c32'}}>{lesson.heading}</div>
 <div style={{...box(115,77,790*underline(frame,at(lesson.transitionScene)+12,20),3),background:'#f7d877',borderRadius:3}}/>
 {index<lesson.diagramScene?<div style={{...box(125,135,770,235),...displayFont,fontSize:40,textAlign:'center',lineHeight:1.8}}>{lesson.questions.map((q,i)=>{const m=anim(lesson.transitionScene,.12+i*.26);return <div key={q} style={{opacity:m.opacity,transform:'translateY('+m.y+'px) scale('+m.scale+')',color:i===2?'#f0d58b':'#fffdf1'}}>{q}</div>})}</div>:<>
 <div style={{...box(155,104,710,85),background:'#ffe5a1',borderRadius:10,boxShadow:'0 3px 0 #132e27',color:'#24392f',opacity:g.opacity*focus(lesson.govern.cue),transform:'translateY('+g.y+'px) scale('+g.scale+')',display:'flex',alignItems:'center',justifyContent:'center',gap:18}}>
 <b style={{fontSize:30}}>{lesson.govern.english}</b><span style={{fontSize:26,fontWeight:800}}>{lesson.govern.label}</span></div>
 <svg width="1020" height="528" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
 {cards.map(([eng,jp,desc,bg,cue,part,x,y])=>{const v=underline(frame,at(cue,part),16),cx=x+135;return <path key={eng} d={'M510 189 V210 H'+cx+' V'+(y-5)} pathLength="1" stroke="#c4d6b0" strokeWidth="2.5" strokeDasharray="1" strokeDashoffset={1-v} opacity={v>0?(.6+.4*focus(cue)):0} fill="none"/>})}
 </svg>
 {cards.map(([eng,jp,desc,bg,cue,part,x,y])=>{const m=anim(cue,part),active=index===cue&&frame>=at(cue,part),v=m.opacity*focus(cue);return <div key={eng} style={{...box(x,y,270,104),background:bg,color:'#23382f',borderRadius:9,boxShadow:'0 3px 0 #173b31',opacity:v,transform:'translateY('+m.y+'px) scale('+m.scale+')',border:active?'4px solid #f5c34c':'2px solid #f5f0df',padding:'8px 10px',textAlign:'center'}}><div style={{fontSize:25,fontWeight:900}}>{eng}・{jp}</div><div style={{fontSize:22,marginTop:5,fontWeight:700}}>{desc}</div></div>})}
 <div style={{...box(110,475,800,38),textAlign:'center',...displayFont,fontSize:25,color:'#ffe29b',opacity:show(lesson.summaryCue)}}>{lesson.summary}</div>
 </>}
 </div>
 </div>;
}
export function Classroom({timeline,lesson=DEMO_LESSON}){
 useKeifont();
 const frame=useCurrentFrame(),index=Math.max(0,timeline.scenes.findIndex(s=>frame>=s.start&&frame<s.start+s.frames)),scene=timeline.scenes[index];
 const transition=cueFrame(timeline.scenes,lesson.transitionScene),p=layoutProgress(frame,transition,T.transitionFrames);
 return <AbsoluteFill style={{fontFamily:'Noto Sans CJK JP, sans-serif',overflow:'hidden',color:'#23382f'}}>
 <Background/>
 <div style={{...box(0,0,W,59),background:'#fffdf5',borderBottom:'4px solid #9bc16c',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 27px'}}>
 <div style={{...displayFont,fontSize:29,color:'#294538',display:'flex',alignItems:'center',gap:8}}><span style={{color:'#679c37',fontSize:30}}>{T.titlePrefix}</span><span>{T.title}</span><span style={{display:'inline-block',width:10,height:10,borderRadius:'50%',background:'#ee9bbb',marginLeft:4}}/></div>
 <span style={{...displayFont,fontSize:21,color:'#526c42',background:'#e9f4cc',padding:'5px 15px',borderRadius:5}}>{lesson.episodeLabel}　{lesson.topic}</span></div>
 <Board p={p} frame={frame} scene={scene} index={index} scenes={timeline.scenes} lesson={lesson}/>
 <Actor id="a" scene={scene} frame={frame} p={p}/><Actor id="b" scene={scene} frame={frame} p={p}/>
 <div style={{...box(0,566,W,60),background:'#dfb982',borderTop:'6px solid #f2d2a1',opacity:1-p}}/>
 <div style={{...box(T.caption.x,T.caption.y,T.caption.w,T.caption.h),background:'#fffefa',border:'3px solid '+(scene?.speaker==='b'?'#d88ca9':'#8ab358'),borderRadius:12,boxShadow:'0 3px 0 #bfa47b',display:'flex',alignItems:'center',gap:16,padding:'0 17px'}}>
 <b style={{...displayFont,fontSize:23,background:C[scene?.speaker]?.color??'#e7e4da',color:'#344237',padding:'9px 13px',borderRadius:7,whiteSpace:'nowrap'}}>{C[scene?.speaker]?.name??''}</b>
 <span style={{...displayFont,fontSize:28,lineHeight:1.23,color:'#273c32',flex:1}}>{scene?.text??''}</span></div>
 {timeline.scenes.map((s,i)=><Sequence key={i} from={s.start} durationInFrames={s.audioFrames} layout="none"><Audio src={staticFile(s.audio)}/></Sequence>)}
 </AbsoluteFill>;
}
function Root(){return <Composition id="SecurityClassroomV03" component={Classroom} width={W} height={H} fps={FPS} durationInFrames={1} defaultProps={{timeline:{scenes:[],durationInFrames:1}}} calculateMetadata={({props})=>({durationInFrames:Math.max(1,props.timeline.durationInFrames)})}/>}
registerRoot(Root);
