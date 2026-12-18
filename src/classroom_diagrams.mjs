// Blackboard coordinates. All diagram geometry is independent of viewport scaling.
import {pathGeometry,partialPath} from './graph.mjs';
export const BOARD=Object.freeze({width:1020,height:528,headingBottom:76,content:{x:90,y:120,w:840,h:330},footerTop:464});
export const rect=(x,y,w,h)=>({x,y,w,h});
export function center(r){return {x:r.x+r.w/2,y:r.y+r.h/2};}
export function anchor(r,side,t=.5,m={scale:1,y:0}){
 const c=center(r),p={left:[r.x,r.y+r.h*t],right:[r.x+r.w,r.y+r.h*t],top:[r.x+r.w*t,r.y],bottom:[r.x+r.w*t,r.y+r.h]}[side];
 if(!p||t<0||t>1)throw Error('Invalid anchor');
 return {x:c.x+(p[0]-c.x)*m.scale,y:c.y+(p[1]-c.y)*m.scale+m.y};
}
export function verticalStack(items,{x,w,y,h,gap=18,nodeHeight=65}){
 if(!Array.isArray(items)||items.length<1||items.length>6)throw Error('Invalid stack count');
 const nh=Math.min(nodeHeight,(h-gap*(items.length-1))/items.length);
 if(nh<48)throw Error('Stack exceeds readable capacity');
 const height=items.length*nh+(items.length-1)*gap,start=y+(h-height)/2;
 return items.map((item,i)=>({...item,box:rect(x,start+i*(nh+gap),w,nh)}));
}
export function relationMap(left,right){
 const area=BOARD.content;
 const nodesL=verticalStack(left,{x:95,w:230,y:area.y,h:area.h});
 const nodesR=verticalStack(right,{x:695,w:230,y:area.y,h:area.h});
 const main=rect(365,area.y+(area.h-120)/2,290,120);
 return {main,left:nodesL,right:nodesR,labels:{left:{x:210,y:108},right:{x:810,y:108}}};
}
export function connect(a,b,{from='right',to='left',port=.5,targetPort=.5,am,bm,progress=1,orthogonal=false}={}){
 const p=anchor(a,from,port,am),q=anchor(b,to,targetPort,bm);
 const points=orthogonal?[p,{x:(p.x+q.x)/2,y:p.y},{x:(p.x+q.x)/2,y:q.y},q]:[p,q];
 return partialPath(pathGeometry(points),progress);
}
export function overlaps(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
export function inContent(r){const b=BOARD.content;return r.x>=b.x&&r.y>=b.y&&r.x+r.w<=b.x+b.w&&r.y+r.h<=b.y+b.h;}
export function tableLayout({x=95,y=105,widths=[220,300,300],rowHeight=85,rows,headerHeight=48,gap=5}){
 if(!Array.isArray(widths)||!widths.length||widths.some(w=>!Number.isFinite(w)||w<=gap)||!Number.isInteger(rows)||rows<1)throw Error('Invalid table geometry');
 const cells=(yy,hh)=>widths.map((w,i)=>rect(x+widths.slice(0,i).reduce((a,b)=>a+b,0),yy,w-gap,hh));
 const result={header:cells(y,headerHeight),rows:Array.from({length:rows},(_,i)=>cells(y+headerHeight+7+i*rowHeight,rowHeight-7))};
 for(const b of [...result.header,...result.rows.flat()])if(b.x<90||b.y<80||b.x+b.w>930||b.y+b.h>BOARD.footerTop-8)throw Error('Table exceeds board safe area');
 return result;
}

// Five peer functions form a mirror-symmetric ring around GOVERN.
// Board-specific bounds leave room for the header, card animation and footer.
export function csfFunctionLayout(){
 const w=250,h=86,cx=BOARD.width/2,box=(x,y)=>rect(x-w/2,y,w,h);
 return {GOVERN:box(cx,232),IDENTIFY:box(cx,90),PROTECT:box(cx+295,173),DETECT:box(cx+185,350),RESPOND:box(cx-185,350),RECOVER:box(cx-295,173)};
}
