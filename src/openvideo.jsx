import React,{useLayoutEffect,useRef,useState} from 'react';
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame,delayRender,continueRender,cancelRender} from 'remotion';
import * as lib from '../vendor/openvideo/lib.js';
import * as watercolor from '../vendor/openvideo/styles/watercolor-pastoral/swatch.js';
import tokens from '../vendor/openvideo/styles/watercolor-pastoral/tokens.json';

// Isolated Canvas renderer. Original scene and helpers remain unmodified.
function Watercolor(){
 const frame=useCurrentFrame(),canvas=useRef(null),latest=useRef(frame),ready=useRef(false);
 const [handle]=useState(()=>delayRender('OpenVideo watercolor setup',{timeoutInMilliseconds:120000}));
 latest.current=frame;
 const draw=f=>{const ctx=canvas.current.getContext('2d',{alpha:false});ctx.reset();watercolor.renderAt(f/30,ctx,tokens,lib);};
 useLayoutEffect(()=>{
  let active=true;
  (async()=>{
   for(const family of ['Palatino','Georgia','Songti SC','Kaiti SC','Noto Sans CJK JP','Noto Serif CJK JP'])await document.fonts.load('48px "'+family+'"');
   await document.fonts.ready;
   const ctx=canvas.current.getContext('2d',{alpha:false});
   await watercolor.setup(ctx,tokens,lib);
   if(!active)return;
   draw(latest.current);ready.current=true;continueRender(handle);
  })().catch(e=>{if(active)cancelRender(e);});
  return ()=>{active=false;ready.current=false;};
 },[handle]);
 useLayoutEffect(()=>{if(ready.current){try{draw(frame);}catch(e){cancelRender(e);}}},[frame]);
 return <AbsoluteFill><canvas ref={canvas} width={1920} height={1080} style={{width:1920,height:1080}}/></AbsoluteFill>;
}
function Root(){return <Composition id="OpenVideoWatercolor" component={Watercolor} durationInFrames={150} fps={30} width={1920} height={1080}/>;}
registerRoot(Root);
