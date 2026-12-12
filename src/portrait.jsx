import React from 'react';
import {Img,staticFile} from 'remotion';
import {VOICES} from './model.mjs';
import {portraitState,characterMotion} from './acting.mjs';
export const palette={a:'#83db91',b:'#f59cc7'};
export function Character({speaker,scene,frame}){
 const active=scene.speaker===speaker,c=palette[speaker];
 const state=portraitState(scene,speaker,frame);
 const m=characterMotion(scene,speaker,frame);
 return <div style={{width:330,height:450,display:'flex',alignItems:'flex-end',justifyContent:'center',transform:'translate('+m.x+'px,'+m.y+'px) scale('+m.scale+')',filter:active?'drop-shadow(0 0 18px '+c+'55)':'saturate(.88)',opacity:active?1:.94}}>
  <Img src={staticFile('generated/cast/'+state.key+'.png')} alt={VOICES[speaker].name} style={{width:'100%',height:'100%',objectFit:'contain',objectPosition:'center bottom'}}/>
 </div>;
}
