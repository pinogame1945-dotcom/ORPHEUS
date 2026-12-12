// Deterministic structural QA. Creative choices are warnings, not render blockers.
import {badBreak} from './captions.mjs';
import {irasutoyaUsage} from './external_usage.mjs';
import {FPS,WIDTH,HEIGHT,VOICES} from './model.mjs';
const int=Number.isSafeInteger,finite=Number.isFinite;
const intersects=(a,b)=>a.from<b.to&&b.from<a.to;
const rectOverlap=(a,b)=>a.x<b.x+b.width&&b.x<a.x+a.width&&a.y<b.y+b.height&&b.y<a.y+a.height;
const seconds=f=>Math.round(f/FPS*1000)/1000;
export const DEFAULT_QA=Object.freeze({minCaptionSeconds:.7,maxCaptionCharsPerSecond:12,maxGapSeconds:2,minCaptionFont:32});
export function inspectStage(t,policy={}){
 const p={...DEFAULT_QA,...policy},issues=[];
 const add=(severity,code,subject,detail)=>issues.push({severity,code,subject,detail});
 const n=t.durationInFrames;
 const layers=t.layers??[],speech=t.speech??[],tracks=t.audioTracks??[],effects=t.effects??[];
 const caps=layers.filter(l=>l.captionLines||l.type==='text'&&l.speech!==undefined);
 const validInterval=x=>int(x.from)&&int(x.to)&&x.from>=0&&x.to>x.from&&x.to<=n;
 if(!int(n)||n<=0)add('error','DURATION','stage','Invalid duration');
 if(!speech.length)add('error','NO_SPEECH','stage','No speech clips');
 let prev=0;
 for(const [i,s] of speech.entries()){
  const subject='speech-'+i;
  if(!validInterval(s)||s.from<prev)add('error','SPEECH_INTERVAL',subject,'Speech overlaps or exceeds stage');
  if(s.from-prev>p.maxGapSeconds*FPS)add('warning','LONG_GAP',subject,seconds(s.from-prev)+' s before speech');
  prev=s.to;
  if(!Array.isArray(s.mouth)||s.mouth.length!==s.to-s.from||s.mouth.some(v=>!finite(v)||v<0||v>1))add('error','MOUTH_ENVELOPE',subject,'Mouth envelope does not match speech frames');
  if(s.gain===0)add('warning','MUTED_SPEECH',subject,'Speech gain is zero');
  const matching=caps.filter(l=>l.speechRef===i||l.speech===i||(l.speechRef===undefined&&l.speech===undefined&&l.actorId===s.actor&&l.text===s.text));
  if(!matching.some(l=>l.from<=s.from&&l.to>=s.to)){
   const any=caps.some(l=>intersects(l,s)&&(!l.actorId||l.actorId===s.actor));
   add('warning',any?'CAPTION_SYNC_UNCONFIRMED':'CAPTION_MISSING',subject,any?'No full-interval matching caption; shortened or retained captions may be intentional':'No matching visible caption during speech');
  }
 }
 if(n-prev>p.maxGapSeconds*FPS)add('warning','LONG_GAP','end',seconds(n-prev)+' s after speech');
 const ids=new Set();
 for(const x of [...layers,...tracks,...effects]){
  if(!x.id||ids.has(x.id))add('error','DUPLICATE_ID',x.id??'?','Duplicate/missing timeline ID');
  ids.add(x.id);
  if(!validInterval(x))add('error','INTERVAL',x.id,'Invalid timeline interval');
 }
 for(const l of layers){
  const g=[l.x,l.y,l.width,l.height];
  if(!g.every(finite)||l.width<=0||l.height<=0){add('error','GEOMETRY',l.id,'Invalid layer dimensions');continue;}
  if(l.x>=WIDTH||l.y>=HEIGHT||l.x+l.width<=0||l.y+l.height<=0)add('warning','LAYER_OFFSCREEN',l.id,'Entire layer is outside the base viewport');
  // Partial crop of a portrait or prop is intentional in many layouts.
 }
 for(const c of caps){
  const d=seconds(c.to-c.from),chars=Array.from(c.text??'').filter(v=>v!=='\n').length;
  if(c.x<0||c.y<0||c.x+c.width>WIDTH||c.y+c.height>HEIGHT)add('error','CAPTION_BOUNDS',c.id,'Caption box exceeds canvas');
  if(d<p.minCaptionSeconds)add('warning','CAPTION_SHORT',c.id,d+' s');
  if(d>0&&chars/d>p.maxCaptionCharsPerSecond)add('warning','CAPTION_FAST',c.id,Math.round(chars/d*10)/10+' chars/s');
  if((c.fontSize??48)<p.minCaptionFont)add('warning','CAPTION_SMALL',c.id,'Font below '+p.minCaptionFont+' px');
  if(c.captionLines?.some((line,i)=>i>0&&badBreak(c.captionLines[i-1].at(-1)?.text,line[0]?.text)))add('warning','CAPTION_LINE_BREAK',c.id,'Forbidden Japanese line boundary');
  if(effects.some(e=>e.type==='dim'&&e.z>c.z&&intersects(e,c)))add('warning','CAPTION_DIMMED',c.id,'Higher-z dim effect overlaps caption');
 }
 for(let i=0;i<caps.length;i++)for(let j=i+1;j<caps.length;j++)if(intersects(caps[i],caps[j])&&rectOverlap(caps[i],caps[j]))add('error','CAPTION_OVERLAP',caps[i].id,caps[j].id);
 const credits=new Map((t.assetCredits??[]).map(c=>[c.id,c]));
 const used=new Set([...layers.map(l=>l.asset),...tracks.map(x=>x.asset)].filter(Boolean));
 for(const id of used){const c=credits.get(id);if(!c||!['source','license','credit'].every(k=>typeof c[k]==='string'&&c[k].trim()))add('error','CREDIT_MISSING',id,'Registered asset provenance incomplete');}
 for(const l of layers.filter(l=>l.type==='image'&&!l.asset))if(![...credits.values()].some(c=>c.path===l.src))add('warning','UNREGISTERED_IMAGE',l.id,l.src+' has no registered attribution');
 const externalUsage=irasutoyaUsage([...credits.values()]);
 if(externalUsage.overLimit)add('warning','IRASUTOYA_LIMIT','stage','More than 20 unique images before thumbnail; verify commercial permission');
 if(externalUsage.uncertain.length)add('warning','IRASUTOYA_IDENTITY','stage','Original identity requires review');
 const voiceCredits=[...new Set(speech.map(s=>VOICES[s.speaker]?.credit).filter(Boolean))];
 const portraitCredits=[...new Set(layers.filter(l=>l.type==='portrait').map(l=>l.portraitCredit??'立ち絵：坂本アヒル'))];
 const previewFrames=[...new Set([...speech.map(s=>s.from+Math.floor((s.to-s.from)/2)),...(t.layoutScenes??[]).map(s=>s.from+Math.floor((s.to-s.from)/2))])].filter(f=>int(f)&&f>=0&&f<n).sort((a,b)=>a-b);
 return {status:issues.some(x=>x.severity==='error')?'fail':issues.length?'warning':'pass',errors:issues.filter(x=>x.severity==='error').length,warnings:issues.filter(x=>x.severity==='warning').length,policy:p,issues,externalUsage,credits:{voices:voiceCredits,portraits:portraitCredits,assets:[...credits.values()]},previewFrames};
}
export function parseVolume(log){
 const value=name=>{const m=log.match(new RegExp(name+':\\s*(-?(?:[0-9.]+|inf)) dB'));return !m?null:m[1]==='-inf'?null:Number(m[1]);};
 return {meanDb:value('mean_volume'),maxDb:value('max_volume')};
}
export function parseSilence(log,duration){
 const out=[];let start=null;
 for(const line of log.split('\n')){
  let m=line.match(/silence_start:\s*(-?[\d.]+)/);
  if(m)start=Math.max(0,Number(m[1]));
  m=line.match(/silence_end:\s*([\d.]+)/);
  if(m&&start!==null){const end=Math.min(duration,Number(m[1]));if(end>start)out.push({from:start,to:end,seconds:end-start});start=null;}
 }
 if(start!==null&&duration>start)out.push({from:start,to:duration,seconds:duration-start});
 return out;
}
export function inspectMedia(meta,expectedFrames){
 const issues=[],v=meta.streams?.find(s=>s.codec_type==='video'),a=meta.streams?.find(s=>s.codec_type==='audio'),expected=expectedFrames/FPS;
 const add=(severity,code,detail)=>issues.push({severity,code,subject:'output',detail});
 if(!v||!a){add('error','MEDIA_STREAM','Missing video or audio stream');return issues;}
 if(v.width!==WIDTH||v.height!==HEIGHT||v.r_frame_rate!==FPS+'/1')add('error','MEDIA_FORMAT','Unexpected resolution or frame rate');
 const d=Number(meta.format?.duration);
 if(!finite(d)||Math.abs(d-expected)>.25)add('error','MEDIA_DURATION','Container duration mismatch');
 if(v.nb_frames!==undefined&&v.nb_frames!=='N/A'&&Number(v.nb_frames)!==expectedFrames)add('error','FRAME_COUNT','Video frame count mismatch');
 const vd=Number(v.duration),ad=Number(a.duration),vs=Number(v.start_time??0),as=Number(a.start_time??0);
 if(finite(vd)&&finite(ad)&&finite(vs)&&finite(as)){
  if(Math.abs(vs-as)>.1||Math.abs(vs+vd-as-ad)>.15)add('error','AV_STREAM_ALIGNMENT','Audio/video stream start or end mismatch');
 }else add('warning','AV_STREAM_UNCONFIRMED','Stream timing metadata unavailable');
 return issues;
}
