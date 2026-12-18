import test from 'node:test';import assert from 'node:assert/strict';import {relationMap,connect,anchor,inContent,overlaps,tableLayout,BOARD,csfFunctionLayout,center} from '../src/classroom_diagrams.mjs';
const items=n=>Array.from({length:n},(_,i)=>({name:'node'+i}));
test('unequal columns use same vertical center and no overlapping nodes',()=>{for(let l=1;l<=4;l++)for(let r=1;r<=4;r++){const m=relationMap(items(l),items(r));const nodes=[m.main,...m.left.map(n=>n.box),...m.right.map(n=>n.box)];for(const [i,a] of nodes.entries()){assert.ok(inContent(a));for(const b of nodes.slice(i+1))assert.ok(!overlaps(a,b));}for(const col of [m.left,m.right])assert.equal((col[0].box.y+col.at(-1).box.y+col.at(-1).box.h)/2,285);assert.ok(m.labels.left.y-25>BOARD.headingBottom);assert.equal(m.labels.left.y,m.labels.right.y);}});
test('connection attaches to transformed visible card edge',()=>{const m=relationMap(items(2),items(4));const b=m.right[0].box,motion={scale:.94,y:15};const p=connect(m.main,b,{bm:motion,port:.2});assert.deepEqual(p[0],anchor(m.main,'right',.2));assert.deepEqual(p.at(-1),anchor(b,'left',.5,motion));assert.deepEqual(connect(m.main,b,{progress:0}),[]);});
test('all current classroom tables fit before footer',()=>{for(const [widths,rows,rowHeight] of [[[220,300,300],3,85],[[190,630],4,65],[[270,275,275],3,87],[[200,620],3,88]]){const t=tableLayout({widths,rows,rowHeight});assert.equal(t.rows.length,rows);assert.ok(t.rows.at(-1).every(b=>b.y+b.h<BOARD.footerTop));}assert.throws(()=>tableLayout({widths:[900],rows:5,rowHeight:100}));});

test('CSF function wheel has symmetric peer positions and safe margins',()=>{
 const n=csfFunctionLayout(),nodes=Object.values(n);
 assert.equal(center(n.GOVERN).x,BOARD.width/2);
 assert.equal(center(n.IDENTIFY).x,BOARD.width/2);
 for(const [a,b] of [[n.RECOVER,n.PROTECT],[n.RESPOND,n.DETECT]]){
  assert.equal(a.y,b.y);assert.equal(a.x+b.x+a.w,BOARD.width);
 }
 for(const [i,a] of nodes.entries()){
  assert.ok(a.x>=90&&a.x+a.w<=930);
  assert.ok(a.y>=BOARD.headingBottom+8&&a.y+a.h+19<BOARD.footerTop);
  for(const b of nodes.slice(i+1))assert.ok(!overlaps(a,b));
 }
 const wheel=['IDENTIFY','PROTECT','DETECT','RESPOND','RECOVER'];
 function noCross(a,b){
  const p=center(a),q=center(b),dx=q.x-p.x,dy=q.y-p.y;
  const horizontal=Math.abs(dx)/(a.w+b.w)>Math.abs(dy)/(a.h+b.h);
  const points=connect(a,b,{from:horizontal?(dx>0?'right':'left'):(dy>0?'bottom':'top'),to:horizontal?(dx>0?'left':'right'):(dy>0?'top':'bottom')});
  for(const r of nodes.filter(r=>r!==a&&r!==b)){
   // Exact segment/rectangle intersection through slab clipping.
   let lo=0,hi=1;const [u,v]=points;
   for(const [start,delta,min,max] of [[u.x,v.x-u.x,r.x-2,r.x+r.w+2],[u.y,v.y-u.y,r.y-2,r.y+r.h+6]]){
    if(!delta){if(start<min||start>max){lo=1;hi=0;}continue;}
    const f=(min-start)/delta,g=(max-start)/delta;
    lo=Math.max(lo,Math.min(f,g));hi=Math.min(hi,Math.max(f,g));
   }
   assert.ok(lo>hi,'connector intersects unrelated node');
  }
 }
 for(const [i,key] of wheel.entries()){noCross(n.GOVERN,n[key]);noCross(n[key],n[wheel[(i+1)%wheel.length]]);}
});
