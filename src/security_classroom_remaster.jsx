import React, {useEffect,useState} from 'react';
import {AbsoluteFill,Audio,Composition,Img,Sequence,staticFile,useCurrentFrame,registerRoot,delayRender,continueRender,cancelRender} from 'remotion';
import {eyeState,mouthState} from './journal_sprite.mjs';
import {roleFor} from './acting.mjs';
import {offsets} from './journal_poses.mjs';
import {CAPTION_FONTS} from './caption_fonts.mjs';
import {layoutProgress,reveal,underline,cueFrame,focusOpacity} from './classroom_motion.mjs';
import {CLASSROOM_THEME} from './classroom_presets.mjs';
import {LessonBoard,lessonSection} from './csf01_remaster_board.jsx';
import {trackVolume} from './audio.mjs';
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
function Board({p,frame,scene,scenes,titleGap}){
 const [x,y,w,h]=T.board.intro.map((v,i)=>lerp(v,T.board.explain[i],p));
 const id=scene?.id??'';
 const intro=id<'L01-07';
 return <div style={{...box(x,y,w,h),border:'12px solid #c49a65',borderRadius:9,background:'#28564a',boxShadow:'0 5px 0 #a98253, inset 0 0 0 2px #e7e1ba55',overflow:'hidden',color:'#fffdf1'}}>
 {intro&&p===0?<div style={{...box(0,0,w-24,h-24),display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',textAlign:'center',padding:18,gap:12}}>
 {id>='L01-02'?<><div style={{...displayFont,fontSize:42,color:'#ffe5a1'}}>NIST</div><div style={{fontSize:18,fontWeight:700}}>National Institute of<br/>Standards and Technology</div>{id>='L01-03'&&<><div style={{...displayFont,fontSize:35,color:'#d7eafa'}}>CSF</div><div style={{fontSize:19,fontWeight:700}}>Cybersecurity Framework</div></>}</>:<><div style={{...displayFont,fontSize:37}}>情報セキュリティ教室</div><div style={{height:4,width:190,background:'#f4cf7a'}}/><div style={{...displayFont,fontSize:25,color:'#ffe5a1'}}>NIST CSF 2.0 実践編</div></>}
 </div>:<div style={{...box(0,0,w-24,h-24),opacity:ease((p-.55)/.45)}}><LessonBoard id={id} frame={frame} scenes={scenes}/></div>}
 </div>;
}
function TitleCard({frame,start}){
 const m=reveal(frame,start,20);
 return <AbsoluteFill style={{background:'#f9f1de',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:18,color:'#28564a',...displayFont,opacity:m.opacity}}>
 <div style={{fontSize:43}}>ずんだもんの情報セキュリティ教室</div>
 <div style={{fontSize:30,color:'#547a3b'}}>― NIST CSF 2.0 実践編 ―</div>
 <div style={{height:5,width:700,background:'#dfbb59'}}/>
 <div style={{fontSize:72}}>第1回 GOVERN</div><div style={{fontSize:49}}>統治</div>
 </AbsoluteFill>
}
export function CSF01({timeline}){
 useKeifont();
 const frame=useCurrentFrame();
 const scenes=timeline.scenes;
 const scene=scenes.find(s=>frame>=s.start&&frame<s.start+s.frames);
 const prev=scenes.filter(s=>s.start<=frame).at(-1);
 const visible=scene??prev??scenes[0];
 const first=scenes.find(s=>s.id==='L01-01'),lastIntro=scenes.find(s=>s.id==='L00-15');
 const titleStart=lastIntro?lastIntro.start+lastIntro.frames:0;
 const titleGap=first&&frame>=titleStart&&frame<first.start;
 const transition=scenes.find(s=>s.id==='L01-07')?.start??1e9,p=layoutProgress(frame,transition,T.transitionFrames);
 const speech=scenes.map(s=>({from:s.start,to:s.start+s.audioFrames}));
 const id=visible?.id??'',long=Array.from(scene?.text??'').length>46;
 return <AbsoluteFill style={{fontFamily:'Noto Sans CJK JP, sans-serif',overflow:'hidden',color:'#23382f'}}>
 <Background/>
 <div style={{...box(0,0,W,59),background:'#fffdf5',borderBottom:'4px solid #9bc16c',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 27px'}}>
 <div style={{...displayFont,fontSize:29,color:'#294538',display:'flex',alignItems:'center',gap:8}}><span style={{color:'#679c37',fontSize:30}}>ずんだもんの</span><span>情報セキュリティ教室</span><span style={{width:10,height:10,borderRadius:'50%',background:'#ee9bbb',marginLeft:4}}/></div>
 <span style={{...displayFont,fontSize:21,color:'#526c42',background:'#e9f4cc',padding:'5px 15px',borderRadius:5}}>#01　GOVERN ― 統治</span></div>
 <Board p={p} frame={frame} scene={visible} scenes={scenes}/>
 <Actor id="a" scene={scene} frame={frame} p={p}/><Actor id="b" scene={scene} frame={frame} p={p}/>
 <div style={{...box(0,566,W,60),background:'#dfb982',borderTop:'6px solid #f2d2a1',opacity:1-p}}/>
 {id==='L00-04'&&<div style={{...box(440,260,400,185),background:'#18201e',border:'4px solid #64716a',borderRadius:9,color:'#bce79d',padding:18,fontFamily:'monospace',fontSize:22,boxShadow:'0 8px 0 #0003'}}><div style={{color:'#fff',fontSize:16}}>TERMINAL</div><div style={{marginTop:20}}>▸ SYSTEM READY</div><div>▸ ...</div><span style={{opacity:Math.floor(frame/10)%2}}>▌</span></div>}
 {scene&&<div style={{...box(T.caption.x,T.caption.y,T.caption.w,T.caption.h),background:'#fffefa',border:'3px solid '+(scene.speaker==='b'?'#d88ca9':'#8ab358'),borderRadius:12,boxShadow:'0 3px 0 #bfa47b',display:'flex',alignItems:'center',gap:16,padding:'0 17px'}}>
 <b style={{...displayFont,fontSize:23,background:C[scene.speaker]?.color,padding:'9px 13px',borderRadius:7,whiteSpace:'nowrap'}}>{C[scene.speaker]?.name}</b>
 <span style={{...displayFont,fontSize:long?25:28,lineHeight:1.15,color:'#273c32',flex:1,overflowWrap:'anywhere'}}>{scene.text}</span></div>}
 {titleGap&&<TitleCard frame={frame} start={titleStart}/>}
 {scenes.map((s,i)=><Sequence key={i} from={s.start} durationInFrames={s.audioFrames} layout="none"><Audio src={staticFile(s.audio)}/></Sequence>)}
 {timeline.chimeFrames&&<Sequence from={0} durationInFrames={timeline.chimeFrames} layout="none"><Audio src={staticFile('generated/classroom-chime.wav')} volume={.55}/></Sequence>}
 {(timeline.audioTracks??[]).map(t=><Sequence key={t.id} from={t.from} durationInFrames={t.to-t.from} layout="none"><Audio src={staticFile(t.renderSrc)} volume={f=>trackVolume(t,f,speech)}/></Sequence>)}
 </AbsoluteFill>;
}
function Root(){return <Composition id="CSF01Remaster" component={CSF01} width={W} height={H} fps={FPS} durationInFrames={1} defaultProps={{timeline:{scenes:[],durationInFrames:1}}} calculateMetadata={({props})=>({durationInFrames:Math.max(1,props.timeline.durationInFrames)})}/>}
registerRoot(Root);
