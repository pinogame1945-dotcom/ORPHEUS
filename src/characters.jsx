import React from 'react';
import {blinkAt,mouthAt} from './motion.mjs';
export const palette={a:'#83db91',b:'#f59cc7'};
const outline='#292b40',skin='#ffe8d5';
// Original layered vector puppets; designed for motion rather than static portraits.
export function Character({speaker,scene,frame}){
 const a=speaker==='a',active=scene.speaker===speaker,global=scene.start+frame;
 const mouth=mouthAt(scene.mouth||[],frame,active);
 const blink=blinkAt(global,a?22:57);
 const hair=a?'#78c75f':'#eaa1c9',shadow=a?'#3f8951':'#b16baf',cloth=a?'#478866':'#78538d',accent=palette[speaker];
 const bob=Math.sin(global/15+(a?0:2))*(active?4:2);
 const surprised=scene.visual==='limits'&&a;
 return <div style={{width:330,filter:active?'drop-shadow(0 0 22px '+accent+'55)':'saturate(.78)',opacity:active?1:.87,transform:'translateY('+bob+'px)'}}>
 <svg width="330" height="450" viewBox="0 0 330 450" role="img" aria-label={a?'緑の聞き手':'桃色の解説役'}>
  <defs>
   <linearGradient id={'hair-'+speaker} x1="0" y1="0" x2=".8" y2="1"><stop stopColor={hair}/><stop offset="1" stopColor={shadow}/></linearGradient>
   <linearGradient id={'cloth-'+speaker} x1="0" y1="0" x2="0" y2="1"><stop stopColor={cloth}/><stop offset="1" stopColor="#242f4b"/></linearGradient>
  </defs>
  <g stroke={outline} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
   <path d={a?'M77 210 Q20 148 53 95 Q76 34 165 42 Q270 34 291 126 Q310 175 249 242 L234 291 H91Z':'M67 191 Q19 136 56 72 Q99 29 166 41 Q241 27 281 85 Q309 138 267 192 L286 302 Q249 322 228 282 L93 289 Q58 319 34 291Z'} fill={'url(#hair-'+speaker+')'}/>
   <path d="M116 272 Q80 286 62 333 L47 407 Q102 440 165 430 Q227 440 283 407 L268 333 Q250 286 214 272Z" fill={'url(#cloth-'+speaker+')'}/>
   <path d="M130 256 L130 281 Q165 309 200 281 L200 256" fill={skin}/>
   <path d="M115 280 L165 311 L215 280 L232 302 L189 338 L165 324 L141 338 L98 302Z" fill="#f8f5ee"/>
   <path d="M165 314 L147 344 L165 358 L183 344Z" fill={accent}/>
   <path d="M77 342 Q95 360 99 405 M253 342 Q235 360 231 405" fill="none" strokeWidth="3"/>
   <path d="M76 173 Q48 161 51 193 Q56 218 83 217 M254 173 Q282 161 279 193 Q274 218 247 217" fill={skin}/>
   <path d="M70 145 Q72 100 165 94 Q258 100 260 145 L251 213 Q241 268 165 283 Q89 268 79 213Z" fill={skin}/>
   <path d={a?'M70 177 Q38 122 78 78 Q111 39 164 51 Q218 28 258 79 Q289 115 257 178 L237 125 Q205 121 180 90 Q165 126 120 141 L126 112 Q103 146 70 177Z':'M69 177 Q36 117 75 75 Q112 40 164 48 Q235 27 268 91 Q290 129 258 181 L237 126 Q200 146 169 104 Q136 142 97 132Z'} fill={'url(#hair-'+speaker+')'}/>
   <path d="M92 101 Q126 69 156 72 M195 69 Q232 78 249 105" fill="none" stroke="#fff" opacity=".33" strokeWidth="8"/>
   {a?<g><path d="M98 65 Q45 18 25 37 Q22 85 88 106Z" fill="#93df80"/><path d="M225 65 Q283 18 304 37 Q306 85 243 106Z" fill="#93df80"/><path d="M40 43 L83 85 M290 43 L247 85" fill="none" stroke={shadow} strokeWidth="3"/></g>:<g><path d="M213 60 L247 21 L258 64 L292 53 L279 91 L240 97Z" fill="#f5c3dc"/><circle cx="251" cy="72" r="12" fill="#f7df8a"/></g>}
   <path d={surprised?'M99 157 Q115 146 133 152 M197 152 Q215 146 231 157':'M99 157 Q115 150 132 157 M198 157 Q215 150 231 157'} fill="none" strokeWidth="3"/>
   {[113,217].map((x,i)=><g key={x} transform={'translate('+x+' 184) scale(1 '+blink+')'}>
    <ellipse rx="24" ry="28" fill="#fff" strokeWidth="3"/>
    <ellipse cy="3" rx="15" ry="20" fill={a?'#4b9b62':'#ad6fb0'} strokeWidth="2"/>
    <ellipse cy="5" rx="7" ry="12" fill={outline} stroke="none"/>
    <circle cx="-5" cy="-5" r="5" fill="#fff" stroke="none"/>
    <circle cx="6" cy="11" r="2.8" fill="#fff" stroke="none"/>
    <path d="M-24 -5 Q-24 -28 0 -28 Q18 -28 24 -9" fill="none" strokeWidth="4"/>
   </g>)}
   <ellipse cx="99" cy="217" rx="19" ry="8" fill="#ef9b9c" opacity=".45" stroke="none"/>
   <ellipse cx="231" cy="217" rx="19" ry="8" fill="#ef9b9c" opacity=".45" stroke="none"/>
   <path d="M165 203 L161 213 L167 213" fill="none" stroke="#d9a990" strokeWidth="2"/>
   {mouth>.08?<g><ellipse cx="165" cy="239" rx={9+mouth*10} ry={3+mouth*15} fill="#6f384c" strokeWidth="2.5"/>{mouth>.35&&<ellipse cx="165" cy={241+mouth*4} rx={5+mouth*5} ry={2+mouth*3} fill="#f49ba8" stroke="none"/>}</g>:<path d={surprised?'M159 239 Q165 232 171 239':'M152 236 Q165 247 178 236'} strokeWidth="3" fill="none"/>}
  </g>
 </svg>
 </div>;
}
