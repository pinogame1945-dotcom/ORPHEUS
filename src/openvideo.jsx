import React,{useLayoutEffect,useRef,useState} from 'react';
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame,delayRender,continueRender,cancelRender} from 'remotion';
import * as lib from '../vendor/openvideo/lib.js';
import registry from './openvideo_registry.json';
import * as scene0 from '../vendor/openvideo/styles/watercolor-pastoral/swatch.js';
import tokens0 from '../vendor/openvideo/styles/watercolor-pastoral/tokens.json';
import * as scene1 from '../vendor/openvideo/styles/blueprint/swatch.js';
import tokens1 from '../vendor/openvideo/styles/blueprint/tokens.json';
import * as scene2 from '../vendor/openvideo/styles/dark-math/swatch.js';
import tokens2 from '../vendor/openvideo/styles/dark-math/tokens.json';
import * as scene3 from '../vendor/openvideo/styles/cutout-jazz/swatch.js';
import tokens3 from '../vendor/openvideo/styles/cutout-jazz/tokens.json';
import * as scene4 from '../vendor/openvideo/styles/halftone-comic/swatch.js';
import tokens4 from '../vendor/openvideo/styles/halftone-comic/tokens.json';
import * as scene5 from '../vendor/openvideo/styles/ink-wash/swatch.js';
import tokens5 from '../vendor/openvideo/styles/ink-wash/tokens.json';
import * as scene6 from '../vendor/openvideo/styles/risograph/swatch.js';
import tokens6 from '../vendor/openvideo/styles/risograph/tokens.json';
const implementations={'watercolor-pastoral':{scene:scene0,tokens:tokens0},'blueprint':{scene:scene1,tokens:tokens1},'dark-math':{scene:scene2,tokens:tokens2},'cutout-jazz':{scene:scene3,tokens:tokens3},'halftone-comic':{scene:scene4,tokens:tokens4},'ink-wash':{scene:scene5,tokens:tokens5},'risograph':{scene:scene6,tokens:tokens6}};
function OpenVideoScene({slug}){
 const {scene,tokens}=implementations[slug];
 const frame=useCurrentFrame(),canvas=useRef(null),latest=useRef(frame),ready=useRef(false);
 const [handle]=useState(()=>delayRender('OpenVideo setup '+slug,{timeoutInMilliseconds:120000}));
 latest.current=frame;
 const draw=f=>{const ctx=canvas.current.getContext('2d',{alpha:false});ctx.reset();scene.renderAt(f/30,ctx,tokens,lib);};
 useLayoutEffect(()=>{
  let active=true;
  (async()=>{
   const families=new Set([...Object.values(tokens.fonts??{}).flat().filter(x=>typeof x==='string'),...(scene.fonts??[]),'Noto Sans CJK JP','Noto Serif CJK JP']);
   for(const family of families)await document.fonts.load('48px '+JSON.stringify(family));
   await document.fonts.ready;
   const ctx=canvas.current.getContext('2d',{alpha:false});
   if(scene.setup)await scene.setup(ctx,tokens,lib);
   if(!active)return;
   draw(latest.current);ready.current=true;continueRender(handle);
  })().catch(e=>{if(active)cancelRender(e);});
  return ()=>{active=false;ready.current=false;};
 },[handle,slug]);
 useLayoutEffect(()=>{if(ready.current){try{draw(frame);}catch(e){cancelRender(e);}}},[frame,slug]);
 return <AbsoluteFill><canvas ref={canvas} width={1920} height={1080} style={{width:1920,height:1080}}/></AbsoluteFill>;
}
function Root(){return <>{registry.styles.map(s=><Composition key={s.slug} id={s.composition} component={OpenVideoScene} durationInFrames={s.frames} fps={s.fps} width={s.width} height={s.height} defaultProps={{slug:s.slug}}/>)}</>;}
registerRoot(Root);
