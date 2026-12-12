// Small deterministic chart prototype. For elaborate visual design, use image assets.
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const text=(v,max)=>typeof v==='string'&&v.trim().length>0&&Array.from(v).length<=max&&!/[\u0000-\u001f]/.test(v);
export function compileChart(c){
 check(c&&typeof c==='object'&&!Array.isArray(c)&&Object.keys(c).every(k=>['type','title','unit','source','values','color'].includes(k)),'Invalid chart');
 check(['bar','line'].includes(c.type)&&text(c.title,28)&&text(c.unit,12)&&text(c.source,55),'Invalid chart type/title/unit/source');
 check(Array.isArray(c.values)&&c.values.length>=2&&c.values.length<=8,'Chart requires 2–8 points');
 const labels=new Set();
 const values=c.values.map(v=>{
  check(v&&Object.keys(v).every(k=>['label','value'].includes(k))&&text(v.label,8)&&!labels.has(v.label)&&Number.isFinite(v.value)&&v.value>=0&&v.value<=1e12,'Invalid chart point');
  labels.add(v.label);return {label:v.label,value:v.value};
 });
 const color=c.color??'#287451';check(/^#[0-9a-f]{6}$/i.test(color),'Invalid chart color');
 return {type:c.type,title:c.title,unit:c.unit,source:c.source,values,color};
}
export function chartGeometry(c){
 // Fixed SVG viewport, zero baseline, 4 evenly spaced grid lines.
 const left=150,right=920,top=100,bottom=490,span=right-left;
 const max=Math.max(...c.values.map(v=>v.value));
 const step=max===0?1:10**Math.floor(Math.log10(max/4));
 const ceiling=max===0?4:Math.ceil(max/(4*step))*4*step;
 const points=c.values.map((v,i)=>({...v,x:left+span*(i+.5)/c.values.length,y:bottom-(bottom-top)*v.value/ceiling}));
 return {left,right,top,bottom,ceiling,barWidth:span/c.values.length*.58,points,ticks:Array.from({length:5},(_,i)=>({value:ceiling*i/4,y:bottom-(bottom-top)*i/4}))};
}
export function chartNumber(n){
 return new Intl.NumberFormat('ja-JP',{maximumSignificantDigits:5}).format(n);
}
