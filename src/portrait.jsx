import React from 'react';
import {Img,staticFile} from 'remotion';
import {VOICES} from './model.mjs';
export const palette={a:'#83db91',b:'#f59cc7'};
// v0.3 proof: genuine author portrait, no fabricated mouth or eye layers.
export function Character({speaker,scene,frame}){
 const active=scene.speaker===speaker,global=scene.start+frame,c=palette[speaker];
 const bob=Math.sin(global/15+(speaker==='a'?0:2))*(active?4:2);
 return <div style={{width:330,height:450,display:'flex',alignItems:'flex-end',justifyContent:'center',transform:'translateY('+bob+'px)',filter:active?'drop-shadow(0 0 18px '+c+'55)':'saturate(.82)',opacity:active?1:.87}}>
   <Img src={staticFile('generated/cast/'+speaker+'.png')} alt={VOICES[speaker].name} style={{width:'100%',height:'100%',objectFit:'contain',objectPosition:'center bottom'}}/>
 </div>;
}
