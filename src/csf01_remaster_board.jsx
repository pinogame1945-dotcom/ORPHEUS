import React from 'react';
import {reveal,underline,focusOpacity} from './classroom_motion.mjs';
import {relationMap,connect,tableLayout,rect} from './classroom_diagrams.mjs';
const colors={yellow:'#ffe5a1',green:'#d9efbc',blue:'#d7eafa',pink:'#f5cfda',orange:'#f8d9b3',purple:'#e6def2',white:'#fffdf2',ink:'#294538',chalk:'#fdf9e8',red:'#ffad91'};
import {CAPTION_FONTS} from './caption_fonts.mjs';
const face=CAPTION_FONTS.keifont.family+', Noto Sans CJK JP, sans-serif';
export const sections=[
 ['L01-02','L01-07','機関とフレームワーク'],['L01-07','L01-12','銀行と飲食店を比べる'],['L01-12','L01-17','CSFは何を示すのか'],['L01-17','L01-30','６つの機能'],['L01-30','L01-37','GOVERN ― 統治'],['L01-37','L02-01','GOVERNの６カテゴリー'],['L02-01','L02-14','GV.OC-01　組織の使命'],['L02-14','L02-33','GV.OC-02　関係者の期待'],['L02-33','L02-51','GV.OC-03　守るべき約束'],['L02-51','L02-63','GV.OC-04　自社を必要とする人たち'],['L02-63','L02-77','GV.OC-05　自社が必要とするもの'],['L02-77','Z','組織の状況 ― まとめ']
];
export const lessonSection=id=>sections.find(s=>id>=s[0]&&id<s[1])?.[2]??'';
export function LessonBoard({id='',frame,scenes}){
 const byId=new Map(scenes.map(s=>[s.id,s]));
 const at=(key,part=0)=>{const s=byId.get(key);return s?s.start+Math.floor(s.audioFrames*part):1e9};
 const on=(key,part=0)=>frame>=at(key,part);
 const between=(a,b)=>id>=a&&id<b;
 const motion=(key,part=0)=>key?reveal(frame,at(key,part)): {opacity:1,scale:1,y:0};
 const focus=(active)=>active?1:.58;
 const txt=(x,y,words,{size=26,fill=colors.ink,weight=700,anchor='middle',line=1.32,kei=false}={})=><text x={x} y={y} fill={fill} fontSize={size} fontWeight={weight} textAnchor={anchor} fontFamily={kei?face:'Noto Sans CJK JP, sans-serif'}>{(Array.isArray(words)?words:[words]).map((s,i)=><tspan key={i} x={x} dy={i?size*line:0}>{s}</tspan>)}</text>;
 const card=(x,y,w,h,words,{cue,part=0,fill=colors.white,active=false,dim=false,size=27,sub,subSize=21}={})=>{
  const m=motion(cue,part);if(m.opacity===0)return null;
  const lines=Array.isArray(words)?words:[words],count=Math.max(1,lines.length+(sub?1:0));
  const units=s=>Array.from(s).reduce((a,c)=>a+(/[\x00-\x7F]/.test(c)?.7:1),0);
  size=Math.min(size,(w-22)/Math.max(1,...lines.map(units)),(h-12)/(count*1.32));
  if(sub)subSize=Math.min(subSize,(w-22)/Math.max(1,units(sub)),size);
  const first=y+h/2-(count-1)*size*.64+size*.34;
  return <g opacity={m.opacity*(dim?focus(false):1)} transform={'translate('+(x+w/2)+' '+(y+h/2+m.y)+') scale('+m.scale+') translate('+(-x-w/2)+' '+(-y-h/2)+')'}>
   <rect x={x} y={y+4} width={w} height={h} rx="9" fill="#173b31"/>
   <rect x={x} y={y} width={w} height={h} rx="9" fill={fill} stroke={active?'#f9c947':'#fff9e7'} strokeWidth={active?4:1.5}/>
   {txt(x+w/2,first,lines,{size})}{sub?txt(x+w/2,first+size*1.3*lines.length,sub,{size:subSize}):null}
  </g>
 };
 const line=(d,cue,{part=0,arrow=false,active=false,red=false}={})=>{const v=cue?underline(frame,at(cue,part),20):1;return v<=0?null:<path d={d} fill="none" stroke={red?colors.red:active?'#f9d97c':'#c4d6b0'} strokeWidth={active?5:3} strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-v} markerEnd={arrow&&v>.98?'url(#arrow)':undefined}/>};
 const edge=(a,b,cue,{part=0,from='right',to='left',arrow=false,active=false,red=false,am,bm,port=.5,targetPort=.5,orthogonal=false}={})=>{const p=underline(frame,at(cue,part),20);if(p<=0)return null;const pts=connect(a,b,{from,to,am,bm,progress:p,port,targetPort,orthogonal});return <polyline points={pts.map(v=>v.x+','+v.y).join(' ')} fill="none" stroke={red?colors.red:active?'#f9d97c':'#c4d6b0'} strokeWidth={active?4:3} strokeLinejoin="round" strokeLinecap="round" markerEnd={arrow&&p>.98?'url(#arrow)':undefined}/>;};
 const autoEdge=(a,b,cue,opts={})=>{const dx=b.x+b.w/2-a.x-a.w/2,dy=b.y+b.h/2-a.y-a.h/2;const horizontal=Math.abs(dx)/(a.w+b.w)>Math.abs(dy)/(a.h+b.h);return edge(a,b,cue,{from:horizontal?(dx>0?'right':'left'):(dy>0?'bottom':'top'),to:horizontal?(dx>0?'left':'right'):(dy>0?'top':'bottom'),...opts});};
 const footer=(words,cue)=>{const m=motion(cue);return <g opacity={m.opacity}><rect x="90" y="464" width="840" height="56" rx="6" fill="#183e35"/>{txt(510,Array.isArray(words)?484:498,words,{size:Array.isArray(words)?20:25,fill:'#ffe29b',kei:true})}</g>};
 const title=lessonSection(id);
 const header=<>{txt(510,50,title,{size:34,fill:colors.chalk,kei:true})}<rect x="125" y="68" width={770*underline(frame,at(sections.find(s=>s[2]===title)?.[0]),16)} height="3" rx="2" fill="#f7d877"/></>;
 const grid=(headers,rows,starts,{x=95,y=105,widths=[220,300,300],rh=85,activeRow=-1}={})=>{
  const layout=tableLayout({x,y,widths,rowHeight:rh,rows:rows.length});
  const cell=(b,v,opts)=>card(b.x,b.y,b.w,b.h,v,opts);
  return <g>{headers.map((h,j)=>cell(layout.header[j],h,{fill:colors.yellow,size:23}))}{rows.map((row,i)=>{const m=motion(starts[i]);return <g key={i} opacity={m.opacity} transform={'translate(0 '+m.y+')'}>{row.map((value,j)=>cell(layout.rows[i][j],value,{fill:j===0?colors.green:colors.white,size:23,active:activeRow===i}))}</g>})}</g>
 };
 let content=null;
 if(between('L01-02','L01-07')){
  content=<>{card(100,110,820,128,'NIST',{cue:'L01-02',fill:colors.green,size:45,sub:'National Institute of Standards and Technology',subSize:27})}{card(100,270,820,128,'CSF',{cue:'L01-03',fill:colors.blue,size:45,sub:'Cybersecurity Framework',subSize:28})}</>;
 }else if(between('L01-07','L01-12')){
  content=grid(['項目','銀行','飲食店'],[['守る情報','預金・取引情報','予約・顧客情報'],['システム',['勘定系・','決済システム'],['POSレジ・','予約システム']],['停止時の影響',['振込や出金','への支障'],['会計や注文','への支障']]],['L01-08','L01-08','L01-09'],{activeRow:id==='L01-09'?2:-1});
 }else if(between('L01-12','L01-17')){
  content=<>{card(110,135,800,100,'CSFは対策の手順書ではない。',{cue:'L01-12',size:35,fill:colors.white})}{card(110,270,800,126,['目指すべき状態を整理した','枠組み。'],{cue:'L01-12',size:34,fill:colors.yellow,active:on('L01-15')})}<rect x="245" y="353" width={530*underline(frame,at('L01-15'),24)} height="4" fill="#bc7c31"/></>;
 }else if(between('L01-17','L01-37')){
  const nodes=[['GOVERN','統治','L01-20',385,224,colors.yellow],['IDENTIFY','識別','L01-21',385,88,colors.blue],['PROTECT','防御','L01-22',690,150,colors.purple],['DETECT','検知','L01-23',690,342,colors.orange],['RESPOND','対応','L01-24',385,365,colors.pink],['RECOVER','復旧','L01-25',80,250,colors.green]];
  const outer=nodes.slice(1);
  content=<>{outer.map(([eng,jp,cue,x,y])=>autoEdge(rect(385,224,250,86),rect(x,y,250,86),'L01-29'))}
   {outer.map((n,i)=>{const q=outer[(i+1)%outer.length];return autoEdge(rect(n[3],n[4],250,86),rect(q[3],q[4],250,86),'L01-29',{part:.2})})}
   {nodes.map(([eng,jp,cue,x,y,fill],i)=>card(x,y,250,86,[eng,jp],{cue,fill,size:27,active:id===cue||i===0&&on('L01-30'),dim:on('L01-30')&&i!==0}))}
   {on('L01-29')&&footer('６つの機能は互いに関係しながら取り組む','L01-29')}
  </>;
 }else if(between('L01-37','L02-01')){
  const names=[['GV.OC','組織の状況'],['GV.RM','リスク管理戦略'],['GV.RR','役割・責任・権限'],['GV.PO','方針'],['GV.OV','監督'],['GV.SC','サプライチェーン','リスク管理']];
  content=<>{names.map((n,i)=>card(95+(i%3)*280,108+Math.floor(i/3)*150,265,132,n,{cue:'L01-38',part:i*.15,fill:i===0?colors.yellow:colors.white,size:25,active:i===0&&on('L01-42'),dim:i!==0&&on('L01-42')}))}{footer('企業にとってなぜ必要か・具体的な取り組み','L01-40')}</>;
 }else if(between('L02-01','L02-14')){
  content=<>{!on('L02-05')?card(230,180,560,165,['ずんだ餅通販会社','会社の目的は？'],{size:37,fill:colors.green}):<>
   {edge(rect(120,105,780,87),rect(110,240,350,80),'L02-06',{from:'bottom',to:'top',port:165/780,bm:motion('L02-06'),arrow:true,red:on('L02-10')})}{edge(rect(120,105,780,87),rect(560,240,350,80),'L02-08',{from:'bottom',to:'top',port:615/780,bm:motion('L02-08'),arrow:true,red:on('L02-10')})}
   {edge(rect(110,240,350,80),rect(110,353,350,80),'L02-06',{from:'bottom',to:'top',am:motion('L02-06'),bm:motion('L02-06'),arrow:true})}{edge(rect(560,240,350,80),rect(560,353,350,80),'L02-08',{from:'bottom',to:'top',am:motion('L02-08'),bm:motion('L02-08'),arrow:true})}
   {card(120,105,780,87,'おいしいずんだ餅を全国のお客様に届ける',{cue:'L02-05',fill:colors.yellow,size:29,active:on('L02-10')})}
   {card(110,240,350,80,'注文を受け付ける',{cue:'L02-06',fill:colors.green,active:on('L02-07')})}{card(560,240,350,80,'商品を発送する',{cue:'L02-08',fill:colors.green,active:on('L02-09')})}
   {card(110,353,350,80,'注文システム',{cue:'L02-06',fill:on('L02-07')?colors.orange:colors.blue})}{card(560,353,350,80,'配送情報',{cue:'L02-08',fill:on('L02-09')?colors.orange:colors.blue})}
   {on('L02-10')&&id<'L02-13'?footer('業務の停止 → 使命を果たせなくなる','L02-10'):footer(['組織の使命を理解し、','セキュリティリスク管理に反映する。'],'L02-13')}
  </>}</>;
 }else if(between('L02-14','L02-33')){
  if(on('L02-30'))content=<>{['関係者を把握する','ニーズや期待を理解する','リスク管理に反映する'].map((v,i)=><g key={i}>{i?line('M510 '+(105+i*110-26)+' V'+(105+i*110),'L02-30',{part:i*.2,arrow:true}):null}{card(175,105+i*110,670,84,v,{cue:'L02-30',part:i*.23,fill:i===2?colors.yellow:colors.green,size:33})}</g>)}</>;
  else if(on('L02-21'))content=<>{grid(['関係者','セキュリティに関する期待の例'],[['顧客','個人情報を安全に管理してほしい'],['従業員','安全かつ円滑に仕事をしたい'],['経営者','損失を抑え、事業を継続したい'],['取引先','安全に情報をやり取りしたい']],['L02-22','L02-23','L02-24','L02-24'],{widths:[190,630],rh:65,activeRow:between('L02-27','L02-30')?0:-1})}{between('L02-27','L02-30')&&footer('期待を考慮しなければ、必要な安全性を実現できない','L02-27')}</>;
  else {
   const map=relationMap(
    [{name:'経営者',cue:'L02-15'},{name:'従業員',cue:'L02-16'}],
    [{name:'顧客',cue:'L02-15'},{name:'仕入先',cue:'L02-18'},{name:'配送業者',cue:'L02-18'},{name:'決済事業者',cue:'L02-20'}]
   );
   const edges=(nodes,side)=>nodes.map((n,i)=>{
    const m=motion(n.cue);if(!m.opacity)return null;
    const p=connect(map.main,n.box,{from:side,to:side==='left'?'right':'left',port:(i+1)/(nodes.length+1),bm:m,progress:underline(frame,at(n.cue),20)});
    return <polyline key={n.name} points={p.map(q=>q.x+','+q.y).join(' ')} fill="none" stroke="#c4d6b0" strokeWidth="3" strokeLinecap="round" opacity={m.opacity}/>;
   });
   const node=(n,fill)=>card(n.box.x,n.box.y,n.box.w,n.box.h,n.name,{cue:n.cue,fill});
   content=<>{txt(map.labels.left.x,map.labels.left.y,'内部',{fill:colors.chalk,size:25})}{txt(map.labels.right.x,map.labels.right.y,'外部',{fill:colors.chalk,size:25})}
    {edges(map.left,'left')}{edges(map.right,'right')}
    {card(map.main.x,map.main.y,map.main.w,map.main.h,['ずんだ餅','通販会社'],{fill:colors.yellow,size:32})}
    {map.left.map(n=>node(n,colors.green))}{map.right.map(n=>node(n,colors.blue))}</>;

  }
 }else if(between('L02-33','L02-51')){
  if(on('L02-48'))content=<>{grid(['要求事項','管理担当','対応内容'],[[['個人情報の','適切な管理'],['法務・','情報システム部門'],['取り扱いルール','の整備']],['秘密保持契約','法務部門','契約条件の確認'],[['契約に基づく','事故報告'],'セキュリティ担当','報告手順の整備']],['L02-48','L02-48','L02-48'],{widths:[270,275,275],rh:87})}{footer(['適用される法令・規制・契約上の','要求事項を把握し、管理する。'],'L02-49')}</>;
  else if(on('L02-38'))content=<>{grid(['種類','具体例'],[['法令','個人情報保護法など'],['規制','業種に応じた規制など'],['契約',['秘密保持契約、','セキュリティに関する契約条項など']]],['L02-38','L02-38','L02-40'],{widths:[200,620],rh:88})}{footer('プライバシー・個人の権利に関する義務','L02-46')}</>;
  else content=card(150,160,720,165,['会社が守らなければ','ならない約束'],{fill:colors.yellow,size:37});
 }else if(between('L02-51','L02-77')){
  const left=on('L02-63'),fail=between('L02-59','L02-63'),lf=between('L02-75','L02-76'),rf=id==='L02-76';
  const move=left?underline(frame,at('L02-63'),22):0,lerp=(a,b)=>a+(b-a)*move;
  const cx=lerp(100,370),cw=lerp(360,280),rx=lerp(590,700),rw=lerp(330,220),ch=lerp(150,190);
  const company=rect(cx,175,cw,ch),customer=rect(rx,125,rw,190),retail=rect(rx,335,rw,90);
  const provider=[['配送業者','L02-65',108],['クラウドサービス','L02-66',198],['決済サービス','L02-66',288]];
  content=<>{left&&txt(200,96,'GV.OC-05',{size:23,fill:colors.yellow})}{txt(rx+rw/2,96,'GV.OC-04',{size:23,fill:colors.yellow})}
   {edge(company,customer,'L02-56',{port:.3,bm:motion('L02-56'),arrow:true,red:fail,active:rf})}{edge(company,retail,'L02-57',{port:.76,bm:motion('L02-57'),arrow:true,red:fail,active:rf,orthogonal:true})}
   {left&&provider.map(([name,cue,y])=>edge(rect(90,y,220,74),company,cue,{am:motion(cue),arrow:true,active:lf,orthogonal:true,red:name==='クラウドサービス'&&between('L02-69','L02-71')||name==='決済サービス'&&between('L02-67','L02-69')}))}
   {card(cx,175,cw,ch,left?[]:['ずんだ餅','通販会社'],{fill:fail?colors.orange:colors.yellow,size:31,active:fail})}{left&&txt(cx+cw/2,222,['ずんだ餅','通販会社'],{size:30})}
   {left&&card(cx+15,303,cw-30,53,'社内の注文処理機能',{cue:'L02-73',fill:colors.green,size:19,active:lf})}
   {card(rx,125,rw,190,['顧客','注文受付','正確な決済','商品の配送'],{cue:'L02-56',fill:colors.blue,size:left?23:28,dim:lf,active:rf})}
   {card(rx,335,rw,90,['小売店','商品供給'],{cue:'L02-57',fill:fail?colors.orange:colors.blue,size:24,dim:lf,active:fail||rf})}
   {left&&provider.map(([name,cue,y])=>card(90,y,220,74,name,{cue,fill:colors.green,size:23,active:lf||name==='決済サービス'&&between('L02-67','L02-69')||name==='クラウドサービス'&&between('L02-69','L02-71'),dim:rf}))}
   {fail&&id<'L02-61'?footer('自社停止 → 小売店も商品を販売できない','L02-59'):left?(between('L02-67','L02-69')?footer('決済停止 → 代金を受け取れない','L02-67'):between('L02-69','L02-71')?footer('クラウド停止 → 通販サイトが使えない','L02-69'):footer(['自社が依存しているサービスや機能を','把握し、共有する。'],'L02-74')):footer(['外部の関係者が自社に依存している','重要なサービスや機能を把握し、共有する。'],'L02-61')}
  </>;
 }else if(id>='L02-77'){
  const sum=['組織の使命をリスク管理に反映','関係者とニーズ・期待を把握し考慮','法令・規制・契約上の要求事項を管理','外部から自社への期待・依存を把握し共有','自社の依存先・依存機能を把握し共有'];
  content=<>{sum.map((s,i)=><g key={i}>{card(95,90+i*72,145,62,'GV.OC-0'+(i+1),{cue:'L02-79',part:i*.17,fill:colors.green,size:22})}{card(245,90+i*72,675,62,s,{cue:'L02-79',part:i*.17,size:24})}</g>)}{footer('次章：GV.RM　リスク管理戦略','L02-81')}</>;
 }
 return <svg width="100%" height="100%" viewBox="0 0 1020 528" preserveAspectRatio="xMidYMid meet"><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#c4d6b0"/></marker></defs>{header}{content}</svg>;
}
