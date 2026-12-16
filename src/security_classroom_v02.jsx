import React, {useEffect,useState} from 'react';
import {AbsoluteFill,Audio,Composition,Img,Sequence,staticFile,useCurrentFrame,registerRoot,delayRender,continueRender,cancelRender} from 'remotion';
import {eyeState,mouthState} from './journal_sprite.mjs';
import {roleFor} from './acting.mjs';
import {offsets} from './journal_poses.mjs';
import {CAPTION_FONTS} from './caption_fonts.mjs';
const W=1280,H=720,FPS=30;
const C={a:{actor:'zundamon',name:'ずんだもん',color:'#d2eaa0'},b:{actor:'metan',name:'四国めたん',color:'#f4c0d7'}};
const cl=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=cl(x);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;
const box=(x,y,w,h)=>({position:'absolute',left:x,top:y,width:w,height:h,boxSizing:'border-box'});
const functions=[['IDENTIFY','識別','リスクの把握','#d8e7f4'],['PROTECT','防御','対策の実施','#e4d9ef'],['DETECT','検知','異常の発見','#f4dfb8'],['RESPOND','対応','被害の抑制','#f4c8bd'],['RECOVER','復旧','業務の回復','#d5e6c8']];
function poseFor(scene,id){if(!scene)return 'normal';const r=roleFor(scene,id);if(['happy','confused','surprised','angry'].includes(r.emotion))return r.emotion;if(r.emotion==='panic')return 'surprised';if(r.pose==='think')return 'confused';if(['point','raise','whisper'].includes(r.pose))return 'explain';return 'normal'}
function Actor({id,scene,frame,p}){
 const c=C[id],pose=poseFor(scene,id),w=lerp(376,190,p),h=w*1402/1122;
 const x=id==='a'?lerp(65,8,p):lerp(839,1082,p),y=lerp(566,624,p)-h;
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
function Board({p,frame,scene,index}){
 const x=lerp(405,118,p),y=lerp(132,68,p),w=lerp(470,1044,p),h=lerp(328,552,p);
 const local=scene?frame-scene.start:0;
 const entered=cl((frame-(scene?.start||0))/12);
 const show=(at)=>index>at?1:index===at?ease(entered):0;
 return <div style={{...box(x,y,w,h),border:'12px solid #c49a65',borderRadius:9,background:'#28564a',boxShadow:'0 5px 0 #a98253, inset 0 0 0 2px #e7e1ba55',overflow:'hidden',color:'#fffdf1'}}>
 <div style={{...box(0,0,w-24,h-24),opacity:1-p,display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',textAlign:'center',padding:18}}>
 <div style={{...displayFont,fontSize:26,color:'#f8e2a0'}}>第１回</div>
 <div style={{...displayFont,fontSize:49,margin:'13px 0',textShadow:'2px 3px 0 #123d32'}}>NIST CSF 2.0</div>
 <div style={{height:5,width:190,background:'#f4cf7a'}}/>
 <div style={{...displayFont,fontSize:29,marginTop:18}}>全体像をつかむ</div>
 </div>
 <div style={{...box(0,0,w-24,h-24),opacity:ease((p-.55)/.45),overflow:'hidden'}}>
 <div style={{...box(85,15,850,58),...displayFont,fontSize:38,textAlign:'center',textShadow:'1px 2px 0 #173c32'}}>セキュリティを６つの機能で整理</div>
 <div style={{...box(115,77,790,3),background:'#f7d877',borderRadius:3}}/>
 {index<3?<div style={{...box(125,165,770,190),...displayFont,fontSize:40,textAlign:'center',lineHeight:1.8}}>何を守る？<br/>どう守る？<br/><span style={{color:'#f0d58b'}}>誰が責任を持つ？</span></div>:<>
 <div style={{...box(155,104,710,85),background:'#ffe5a1',borderRadius:10,boxShadow:'0 3px 0 #132e27',color:'#24392f',opacity:show(4),transform:'translateY('+((1-show(4))*12)+'px)',display:'flex',alignItems:'center',justifyContent:'center',gap:18}}>
 <b style={{fontSize:30}}>GOVERN</b><span style={{fontSize:26,fontWeight:800}}>統治・方針と責任</span></div>
 <svg width="1020" height="528" style={{position:'absolute',inset:0,pointerEvents:'none'}}><path d="M510 189 V210 M225 210 H795 M225 210 V230 M510 210 V230 M795 210 V230 M510 210 V343 M365 343 H655 M365 343 V360 M655 343 V360" stroke="#b8c7a5" strokeWidth="3" fill="none" opacity={show(5)}/></svg>
 {functions.map(([eng,jp,desc,bg],i)=>{let at=[5,5,6,6,7][i],v=show(at),xx=i<3?90+i*285:230+(i-3)*290,yy=i<3?230:360;return <div key={eng} style={{...box(xx,yy,270,104),background:bg,color:'#23382f',borderRadius:9,boxShadow:'0 3px 0 #173b31',opacity:v,transform:'translateY('+((1-v)*14)+'px)',border:index===at?'4px solid #f5c34c':'2px solid #f5f0df',padding:'8px 10px',textAlign:'center'}}><div style={{fontSize:25,fontWeight:900}}>{eng}・{jp}</div><div style={{fontSize:22,marginTop:5,fontWeight:700}}>{desc}</div></div>})}
 <div style={{...box(110,475,800,38),textAlign:'center',...displayFont,fontSize:25,color:'#ffe29b',opacity:show(8)}}>６つの機能は相互に関係し、並行して取り組む</div>
 </>}
 </div>
 </div>;
}
function Classroom({timeline}){
 useKeifont();
 const frame=useCurrentFrame(),index=Math.max(0,timeline.scenes.findIndex(s=>frame>=s.start&&frame<s.start+s.frames)),scene=timeline.scenes[index];
 const transition=timeline.scenes[2]?.start??99999,p=ease((frame-transition)/22);
 return <AbsoluteFill style={{fontFamily:'Noto Sans CJK JP, sans-serif',overflow:'hidden',color:'#23382f'}}>
 <Background/>
 <div style={{...box(0,0,W,59),background:'#fffdf5',borderBottom:'4px solid #9bc16c',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 27px'}}>
 <div style={{...displayFont,fontSize:29,color:'#294538',display:'flex',alignItems:'center',gap:8}}><span style={{color:'#679c37',fontSize:30}}>ずんだもんの</span><span>情報セキュリティ教室</span><span style={{display:'inline-block',width:10,height:10,borderRadius:'50%',background:'#ee9bbb',marginLeft:4}}/></div>
 <span style={{...displayFont,fontSize:21,color:'#526c42',background:'#e9f4cc',padding:'5px 15px',borderRadius:5}}>#01　NIST CSF 2.0</span></div>
 <Board p={p} frame={frame} scene={scene} index={index}/>
 <Actor id="a" scene={scene} frame={frame} p={p}/><Actor id="b" scene={scene} frame={frame} p={p}/>
 <div style={{...box(0,566,W,60),background:'#dfb982',borderTop:'6px solid #f2d2a1',opacity:1-p}}/>
 <div style={{...box(24,630,1232,76),background:'#fffefa',border:'3px solid '+(scene?.speaker==='b'?'#d88ca9':'#8ab358'),borderRadius:12,boxShadow:'0 3px 0 #bfa47b',display:'flex',alignItems:'center',gap:16,padding:'0 17px'}}>
 <b style={{...displayFont,fontSize:23,background:C[scene?.speaker]?.color??'#e7e4da',color:'#344237',padding:'9px 13px',borderRadius:7,whiteSpace:'nowrap'}}>{C[scene?.speaker]?.name??''}</b>
 <span style={{...displayFont,fontSize:28,lineHeight:1.23,color:'#273c32',flex:1}}>{scene?.text??''}</span></div>
 <div style={{...box(225,604,820,20),fontSize:12,textAlign:'center',color:'#314d3f',background:'#fff7e4',borderRadius:3,opacity:index>=3?1:0}}>出典：NIST Cybersecurity Framework 2.0 (2024) ／ 図は独自に簡略化</div>
 {timeline.scenes.map((s,i)=><Sequence key={i} from={s.start} durationInFrames={s.audioFrames} layout="none"><Audio src={staticFile(s.audio)}/></Sequence>)}
 </AbsoluteFill>;
}
function Root(){return <Composition id="SecurityClassroomV02" component={Classroom} width={W} height={H} fps={FPS} durationInFrames={1} defaultProps={{timeline:{scenes:[],durationInFrames:1}}} calculateMetadata={({props})=>({durationInFrames:Math.max(1,props.timeline.durationInFrames)})}/>}
registerRoot(Root);
