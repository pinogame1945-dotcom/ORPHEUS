import {WIDTH,HEIGHT} from './model.mjs';
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const integer=Number.isSafeInteger;
const finite=Number.isFinite;
// Keep punctuation, closing marks and small kana with the preceding glyph.
// Prefer a nearby phrase boundary only if it does not create another line.
// Character classes expressed separately to keep brackets literal.
const END_MARKS=new Set(Array.from('「『【（([{｛〔〈《〖〘〚'));
const START_MARKS=new Set(Array.from('、。，．・：；！？!?％%）)]｝}〕〉》」』】〗〙〛ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶー…‥々ヽヾゝゞ'));
export function badBreak(left,right){return END_MARKS.has(left)||START_MARKS.has(right);}
const preferred=(left,right)=>/[、。！？!?、，．；：\s]/u.test(left)?3:/[はがをにでとのもへや]/u.test(left)?1:/[A-Za-z0-9]/.test(left)&&/[A-Za-z0-9]/.test(right)?-2:0;
export function wrapCaptionGlyphs(glyphs,maxChars){
 const out=[];let i=0;
 while(i<glyphs.length){
  if(glyphs.length-i<=maxChars){out.push(glyphs.slice(i));break;}
  const limit=i+maxChars,valid=[];
  for(let j=i+1;j<=limit;j++)if(!badBreak(glyphs[j-1].text,glyphs[j].text))valid.push(j);
  let j=valid.at(-1)??limit;
  if(glyphs.length-j===1&&valid.length>1)j=valid.at(-2);
  const min=Math.max(i+1,limit-Math.floor(maxChars*.2));
  const choices=valid.filter(k=>k>=min&&glyphs.length-k<=maxChars&&glyphs.length-k>1);
  for(const k of choices)if(preferred(glyphs[k-1].text,glyphs[k].text)>preferred(glyphs[j-1].text,glyphs[j].text))j=k;
  out.push(glyphs.slice(i,j));i=j;
 }
 return out;
}

function layout(text,style,highlight,defer=false){
 const glyphs=Array.from(text);
 const edge=2*(style.borderWidth??4);
 const px=(style.paddingLeft??style.padding)+(style.paddingRight??style.padding),py=(style.paddingTop??style.padding)+(style.paddingBottom??style.padding);
 const maxChars=Math.floor((style.maxWidth-px-edge)/(style.fontSize*1.08));
 check(maxChars>=1,'Caption width too small');
 const colored=new Map();
 if(highlight!==undefined){
  check(Array.isArray(highlight),'Invalid caption highlights');
  for(const h of highlight){
   check(h&&integer(h.start)&&integer(h.end)&&h.start>=0&&h.end>h.start&&h.end<=glyphs.length&&typeof h.color==='string'&&/^#[0-9a-f]{6}$/i.test(h.color),'Invalid highlight range');
   for(let i=h.start;i<h.end;i++)colored.set(i,h.color);
  }
 }
 const paragraphs=[[]];
 for(const [i,c] of glyphs.entries()){
  if(c==='\n'){paragraphs.push([]);continue;}
  paragraphs.at(-1).push({text:c,color:colored.get(i)??style.color});
 }
 const lines=defer?paragraphs:paragraphs.flatMap(p=>p.length?wrapCaptionGlyphs(p,maxChars):[[]]);
 check((defer||lines.length<=style.maxLines)&&lines.every(l=>l.length>0),'Caption exceeds line limit or has empty line: '+text);
 const width=style.fitWidth==='fixed'?style.maxWidth:Math.min(style.maxWidth,Math.ceil(Math.max(...lines.map(l=>l.length))*style.fontSize*1.08+px+edge));
 const height=lines.length*style.lineHeight+py+edge;
 return {captionLines:lines,width,height};
}
export function compileCaptions(config,speech,anchor,duration,registry,ids,prefix='caption-event-',typography={}){
 if(config===undefined)return [];
 check(config&&Array.isArray(config.events)&&config.styles&&typeof config.styles==='object'&&!Array.isArray(config.styles),'Invalid captions');
 const styles=new Map(),active=new Map(),out=[];
 for(const [actor,input] of Object.entries(config.styles)){
  check(registry.actors.has(actor)&&input&&typeof input==='object','Unknown caption actor '+actor);
  const s={fontSize:44,padding:14,gap:10,maxLines:2,maxStack:3,color:'#111111',background:'#ffffff',borderColor:'#39864c',radius:22,z:10,align:'center',anchorX:'left',...(input.presentation==='popBox'?{fontSize:52,padding:16,gap:12,radius:22,borderWidth:7,fontPreset:'keifont',color:'#111111',background:'#ffffff',align:'left'}:{}),...input};
  if(input.fontPreset===undefined&&typography.fontPreset!==undefined)s.fontPreset=typography.fontPreset;
  s.lineHeight=s.lineHeight??Math.ceil(s.fontSize*1.35);
  check(s.presentation===undefined||['box','outline','popBox'].includes(s.presentation),'Invalid caption presentation');
  check([s.x,s.y,s.maxWidth,s.fontSize,s.padding,s.gap,s.lineHeight,s.radius].every(finite)&&s.x>=0&&s.y>=0&&s.fontSize>0&&s.padding>=0&&s.gap>=0&&s.lineHeight>=s.fontSize&&s.radius>=0&&s.maxWidth>0,'Invalid caption style '+actor);
  check(integer(s.maxLines)&&s.maxLines>=1&&s.maxLines<=4&&integer(s.maxStack)&&s.maxStack>=1&&s.maxStack<=6&&integer(s.z)&&['left','right','center'].includes(s.anchorX),'Invalid caption limits '+actor);
  check(s.fontPreset===undefined||['sans','roundedBlack','keifont'].includes(s.fontPreset),'Invalid caption font preset');
  check(s.borderWidth===undefined||integer(s.borderWidth)&&s.borderWidth>=1&&s.borderWidth<=20,'Invalid caption border width');
  check(s.fitWidth===undefined||['auto','fixed'].includes(s.fitWidth),'Invalid caption fitWidth');
  for(const k of ['paddingLeft','paddingRight','paddingTop','paddingBottom'])check(s[k]===undefined||finite(s[k])&&s[k]>=0&&s[k]<=500,'Invalid caption padding '+k);
  check(['left','center','right'].includes(s.align),'Invalid caption alignment');
  const left=s.anchorX==='right'?s.x-s.maxWidth:s.anchorX==='center'?s.x-s.maxWidth/2:s.x;
  check(left>=0&&left+s.maxWidth<=WIDTH&&s.y<HEIGHT,'Caption region outside screen '+actor);
  styles.set(actor,s);active.set(actor,[]);
 }
 const ordered=config.events.map((e,i)=>{
  check(e&&['REPLACE','APPEND','KEEP','CLEAR','CLEAR_ALL'].includes(e.op),'Invalid caption operation');
  const from=anchor(e.at);
  check(integer(from)&&from>=0&&from<duration,'Invalid caption time');
  return {...e,from,i};
 }).sort((a,b)=>a.from-b.from||a.i-b.i);
 function clear(actor,at){
  for(const l of active.get(actor)){
   l.to=at;
  }
  active.set(actor,[]);
 }
 for(const e of ordered){
  if(e.op==='CLEAR_ALL'){for(const actor of active.keys())clear(actor,e.from);continue;}
  const s=styles.get(e.actor);check(s,'Unknown caption style '+e.actor);
  if(e.op==='KEEP')continue;
  if(e.op==='CLEAR'){clear(e.actor,e.from);continue;}
  if(e.op==='REPLACE')clear(e.actor,e.from);
  let text=e.text;
  if(e.speech!==undefined){
   check(integer(e.speech)&&speech[e.speech]?.actor===e.actor&&text===undefined,'Caption speech actor mismatch');
   text=speech[e.speech].text;
  }
  check(typeof text==='string'&&text.trim()&&!/[\r\t]/.test(text),'Missing caption text');
  const stack=active.get(e.actor);
  check(stack.length<s.maxStack,'Caption stack limit '+e.actor);
  const defer=typography.defer===true&&['keifont','roundedBlack'].includes(s.fontPreset);
  const box=layout(text,s,e.highlight,defer);
  const y=stack.length?stack.at(-1).y+stack.at(-1).height+s.gap:s.y;
  const x=s.anchorX==='right'?s.x-box.width:s.anchorX==='center'?s.x-box.width/2:s.x;
  check(defer||y+box.height<=HEIGHT&&x>=0&&x+box.width<=WIDTH,'Caption overflow '+e.actor);
  const id=prefix+e.i;check(!ids.has(id),'Duplicate caption layer '+id);ids.add(id);
  const l={...s,...box,id,type:'text',actorId:e.actor,speechRef:e.speech,text,x,y,from:e.from,to:duration,order:100000+e.i,...(defer?{captionMeasure:{x:s.x,y:s.y,previous:stack.at(-1)?.id??null}}:{})};
  stack.push(l);out.push(l);
 }
 const visible=out.filter(l=>l.to>l.from);
 for(let i=0;i<visible.length;i++)for(let j=i+1;j<visible.length;j++){
  const a=visible[i],b=visible[j];
  if(a.captionMeasure||b.captionMeasure)continue;
  check(!(a.from<b.to&&b.from<a.to&&a.x<b.x+b.width&&b.x<a.x+a.width&&a.y<b.y+b.height&&b.y<a.y+a.height),'Overlapping captions '+a.id+' / '+b.id);
 }
 return visible;
}
