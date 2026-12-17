import React from 'react';
import {reveal,underline} from './classroom_motion.mjs';
import {rect,connect,relationMap,tableLayout,BOARD} from './classroom_diagrams.mjs';
import {CAPTION_FONTS} from './caption_fonts.mjs';
const C={yellow:'#ffe5a1',green:'#d9efbc',blue:'#d7eafa',pink:'#f5cfda',orange:'#f8d9b3',purple:'#e6def2',white:'#fffdf2',ink:'#294538',chalk:'#fdf9e8',red:'#ffad91'};
const titleFont=CAPTION_FONTS.keifont.family+', Noto Sans CJK JP, sans-serif';
const ranges=[[1,10,'GV.RM-01　リスク管理の目標'],[10,19,'GV.RM-02　リスク選好・許容度'],[19,26,'GV.RM-03　全社的リスク管理'],[26,39,'GV.RM-04　リスクへの対処方法'],[39,46,'GV.RM-05　リスク情報の共有'],[46,55,'GV.RM-06　共通の評価方法'],[55,63,'GV.RM-07　事業にとっての機会'],[63,70,'リスク管理戦略 ― まとめ']];
export function RiskBoard({scene,frame,scenes}){
 const n=Number(scene?.id?.slice(-2)??1),by=new Map(scenes.map(s=>[Number(s.id.slice(-2)),s]));
 const at=(k,f=0)=>{const s=by.get(k);return s?s.start+Math.floor(s.audioFrames*f):1e9};
 const on=(k,f=0)=>frame>=at(k,f);
 const m=(k,f=0)=>k?reveal(frame,at(k,f)):({opacity:1,scale:1,y:0});
 const txt=(x,y,value,{size=28,fill=C.ink,kei=false,weight=700,anchor='middle'}={})=><text x={x} y={y} fill={fill} fontSize={size} fontWeight={weight} textAnchor={anchor} fontFamily={kei?titleFont:'Noto Sans CJK JP, sans-serif'}>{(Array.isArray(value)?value:[value]).map((s,i)=><tspan key={i} x={x} dy={i?size*1.28:0}>{s}</tspan>)}</text>;
 const card=(b,value,{cue,part=0,fill=C.white,active=false,dim=false,size=28}={})=>{
  const v=m(cue,part);if(!v.opacity)return null;
  const lines=Array.isArray(value)?value:[value];
  const units=s=>Array.from(s).reduce((a,c)=>a+(/[\x00-\x7F]/.test(c)?.64:1),0);
  const fs=Math.min(size,(b.w-22)/Math.max(1,...lines.map(units)),(b.h-12)/(lines.length*1.28));
  const x=b.x+b.w/2,y=b.y+b.h/2;
  return <g opacity={v.opacity*(dim?.48:1)} transform={'translate('+x+' '+(y+v.y)+') scale('+v.scale+') translate('+(-x)+' '+(-y)+')'}>
   <rect x={b.x} y={b.y+4} width={b.w} height={b.h} rx="9" fill="#173b31"/>
   <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="9" fill={fill} stroke={active?'#f9c947':'#fff9e7'} strokeWidth={active?4:1.5}/>
   {txt(x,y-(lines.length-1)*fs*.64+fs*.34,lines,{size:fs})}
  </g>;
 };
 const edge=(a,b,cue,{part=0,from='right',to='left',arrow=false,active=false,am,bm,port=.5,targetPort=.5,orthogonal=false}={})=>{
  const p=underline(frame,at(cue,part),20);if(p<=0)return null;
  const pts=connect(a,b,{from,to,am,bm,progress:p,port,targetPort,orthogonal});
  return <polyline points={pts.map(v=>v.x+','+v.y).join(' ')} fill="none" stroke={active?'#f9d97c':'#c4d6b0'} strokeWidth={active?4:3} strokeLinejoin="round" strokeLinecap="round" markerEnd={arrow&&p>.98?'url(#arrow)':undefined}/>;
 };
 const route=(d,cue,part=0)=>{const p=underline(frame,at(cue,part),20);return p>0?<path d={d} fill="none" stroke="#f9d97c" strokeWidth="3" strokeDasharray="1" pathLength="1" strokeDashoffset={1-p} markerEnd={p>.98?'url(#feedback)':undefined}/>:null;};
 const footer=(value,cue)=>{const v=m(cue);return <g opacity={v.opacity}><rect x="90" y="464" width="840" height="56" rx="6" fill="#183e35"/>{txt(510,Array.isArray(value)?484:499,value,{size:Array.isArray(value)?20:24,fill:'#ffe29b',kei:true})}</g>};
 const table=(headers,rows,{widths,rh=72,y=104,cues=[],active=-1}={})=>{
  const t=tableLayout({widths,rows:rows.length,rowHeight:rh,y});
  return <>{headers.map((h,j)=><g key={j}>{card(t.header[j],h,{fill:C.yellow,size:23})}</g>)}{rows.map((row,i)=><g key={i}>{row.map((s,j)=><g key={j}>{card(t.rows[i][j],s,{cue:cues[i],fill:j===0?C.green:C.white,size:25,active:active===i})}</g>)}</g>)}</>;
 };
 const R=rect;
 const range=ranges.find(v=>n>=v[0]&&n<v[1])??ranges[0];
 let content;
 if(n<10){
  if(n<6)content=card(R(155,160,710,190),['リスク管理戦略','会社として何を目指すのか'],{fill:C.yellow,size:40});
  else content=<>{card(R(115,135,790,112),'顧客情報の漏えいを防ぐ',{cue:6,fill:C.green,size:33,active:n===6})}{card(R(115,270,790,112),['注文システムの停止による','被害を抑える'],{cue:6,part:.48,fill:C.blue,size:32,active:n===6})}{footer('リスク管理の目標を定め、関係者の合意を得る',8)}</>;
 }else if(n<19){
  if(n<14)content=card(R(160,170,700,180),['注文システムの停止','どこまでなら許容できるのか'],{fill:C.yellow,size:35});
  else content=<>{card(R(100,115,820,140),['システム停止による損失を極力避ける',...(on(16)?['リスク選好：どの程度のリスクを取る方針か']:[])],{cue:14,fill:C.green,size:30,active:n===16})}
   {card(R(100,280,820,140),['停止時間は最大2時間まで',...(on(16,.45)?['リスク許容度：どこまでなら許容できるか']:[])],{cue:15,fill:C.blue,size:34,active:n===16})}{footer('リスク選好とリスク許容度を定め、共有し、維持する',18)}</>;
 }else if(n<26){
  if(n<21)content=card(R(150,170,720,170),['会社が抱えるリスク','サイバー攻撃だけではない'],{fill:C.yellow,size:35});
  else {const map=relationMap([{name:'財務リスク'},{name:'災害リスク'}],[{name:'事業上のリスク'},{name:['サイバー','セキュリティリスク']}]);
   content=<>{[...map.left,...map.right].map((v,i)=><g key={i}>{edge(map.main,v.box,21,{part:i*.15,from:i<2?'left':'right',to:i<2?'right':'left',bm:m(21,i*.15),active:i===3&&n>=24,port:i%2?.72:.28})}</g>)}
   {card(map.main,on(22)?['ERM','全社的なリスク管理']:['全社的な','リスク管理'],{fill:C.yellow,size:31})}
   {[...map.left,...map.right].map((v,i)=><g key={i}>{card(v.box,v.name,{cue:21,part:i*.15,fill:i===3?C.orange:C.blue,size:24,active:i===3&&n>=24,dim:i!==3&&n>=24})}</g>)}
   {footer(['サイバーセキュリティリスクを','全社的なリスク管理に組み込む'],25)}</>;
  }
 }else if(n<39){
  if(n<28)content=card(R(150,170,720,170),['リスクを見つけたら','どう対処するのか'],{fill:C.yellow,size:38});
  else {const items=[['回避','リスクの原因となる活動をやめる'],['低減','対策によってリスクを減らす'],['移転','リスクの一部を他者に移す'],['受容','リスクを承知した上で受け入れる']];
   content=<>{items.map(([name,desc],i)=><g key={i}>{card(R(100+(i%2)*420,112+Math.floor(i/2)*168,400,148),[name,desc],{cue:28,part:i*.18,size:28,fill:[C.blue,C.green,C.purple,C.orange][i],active:n===29+i||i===3&&n>=32&&n<=37,dim:n>=29&&n<38&&!(n===29+i||i===3&&n>=32)})}</g>)}{footer(n>=38?'リスクへの対処方法と、その選択方針を定める':'受容 ≠ 知らずに放置すること',n>=38?38:34)}</>;
  }
 }else if(n<46){
  if(n<43)content=<>{card(R(100,140,360,160),['クラウド事業者','セキュリティ上の問題'],{fill:C.orange,size:30})}{edge(R(100,140,360,160),R(560,140,360,160),39,{arrow:true})}{card(R(560,140,360,160),['契約・サービス','管理担当'],{cue:39,part:.55,fill:C.blue,size:30})}{footer('受け取ったリスク情報を誰に伝えるのか',41)}</>;
  else {
   const a=R(95,225,195,84),b=R(330,225,200,84),c=R(570,225,160,84),d=R(770,134,155,75),e=R(770,342,155,75);
   content=<>{edge(a,b,43,{arrow:true,bm:m(43,.12)})}{edge(b,c,43,{part:.24,arrow:true,am:m(43,.12),bm:m(43,.24)})}
   {edge(c,d,43,{part:.42,arrow:true,am:m(43,.24),bm:m(43,.42),port:.25})}{edge(c,e,43,{part:.52,arrow:true,am:m(43,.24),bm:m(43,.52),port:.75})}
   {route('M847 134 V112 H650 V225',44)}{route('M650 309 V385 H770',44,.35)}
   {card(a,['クラウド','事業者'],{fill:C.orange,size:25,active:n===45})}{card(b,['契約・サービス','管理担当'],{cue:43,part:.12,fill:C.blue,size:23})}{card(c,['セキュリティ','部門'],{cue:43,part:.24,fill:C.yellow,size:24})}
   {card(d,'経営層',{cue:43,part:.42,fill:C.green,size:25})}{card(e,'関係部門',{cue:43,part:.52,fill:C.green,size:25})}
   {on(44)&&txt(730,103,'判断・指示',{size:20,fill:C.chalk})}{on(44,.35)&&txt(684,369,'対応方針',{size:20,fill:C.chalk})}
   {footer(['第三者由来の情報も含め、','組織全体でリスク情報を共有する連絡経路を確立する'],45)}</>;
  }
 }else if(n<54){
  const grid=tableLayout({x:95,y:218,widths:[245,200,200,185],rows:2,rowHeight:90,headerHeight:52});
  const headers=['リスク',['発生','しやすさ'],['影響の','大きさ'],'リスク値'];
  const values=[['システム停止','3','2','6'],['情報漏えい','3','3','9']];
  content=<>{card(R(95,105,830,52),'リスク値 ＝ 発生しやすさ × 影響の大きさ',{cue:48,part:.15,fill:C.yellow,size:32})}
   {card(R(95,168,830,38),'1＝低　2＝中　3＝高',{cue:48,fill:C.green,size:25})}
   {headers.map((v,j)=><g key={j}>{card(grid.header[j],v,{cue:j===0?46:48,part:j===0?0:.2,fill:C.blue,size:24})}</g>)}
   {values.map((row,i)=><g key={i}>{row.map((v,j)=><g key={j}>{card(grid.rows[i][j],v,{cue:j===0?46:48,part:j===0?0:j===3?.52+i*.17:.27+i*.11+j*.05,fill:j===0?C.green:j===3?(i===1?C.orange:C.yellow):C.white,size:j===0?27:42,active:i===1&&j===3&&n>=49})}</g>)}</g>)}
   {footer('部門によって点数の付け方が違うと比較できない',50)}</>;
 }else if(n===54){
  content=<>{[['算定','リスクの大きさをどう評価するか'],['記録','どんな情報を残すか'],['分類','どの種類のリスクか'],['優先順位','どのリスクから対処するか']].map(([k,v],i)=><g key={i}>{card(R(95,104+i*85,180,72),k,{cue:54,part:i*.16,fill:C.green,size:28})}{card(R(290,104+i*85,635,72),v,{cue:54,part:i*.16,size:28})}</g>)}{footer('組織共通のリスク評価・管理方法を確立する',54)}</>;
 }else if(n<63){
  if(n<59)content=<>{card(R(110,165,340,155),['セキュリティ','管理の強化'],{fill:C.green,size:33})}{edge(R(110,165,340,155),R(570,165,340,155),57,{arrow:true,bm:m(57,.45)})}{card(R(570,165,340,155),['大手小売店との','新たな取引'],{cue:57,part:.45,fill:C.yellow,size:33})}</>;
  else content=<>{table(['負のリスク','正のリスク（機会）'],[['情報漏えいによる信用低下','新たな取引先の獲得'],['システム停止による売上減少','事業拡大の可能性']],{widths:[415,415],rh:96,cues:[59,59]})}{card(R(95,365,830,80),'費用・利益・実現可能性',{cue:60,fill:C.yellow,size:30,active:n===60})}{footer('組織にとっての機会も、リスク管理の議論に含める',61)}</>;
 }else{
  const sum=['リスク管理の目標','リスク選好・許容度','全社的リスク管理','リスクへの対処方針','リスク情報の共有','共通の評価方法','事業にとっての機会'];
  content=<>{sum.map((v,i)=><g key={i}>{card(R(95,89+i*51,160,46),'GV.RM-0'+(i+1),{cue:63,part:i*.1,fill:C.green,size:22})}{card(R(270,89+i*51,655,46),v,{cue:63,part:i*.1,size:25})}</g>)}{footer(n>=69?'次章：GV.RR　役割・責任・権限':'誰がリスクを判断するのか',n>=69?69:65)}</>;
 }
 return <svg width="100%" height="100%" viewBox="0 0 1020 528"><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#c4d6b0"/></marker><marker id="feedback" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#f9d97c"/></marker></defs>{txt(510,49,range[2],{size:34,fill:C.chalk,kei:true})}<rect x="125" y="68" width={770*underline(frame,at(range[0]),16)} height="3" fill="#f7d877"/>{content}</svg>;
}
