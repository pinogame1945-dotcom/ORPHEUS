import {requiredCaptionFonts,validateFontPreset} from './caption_fonts.mjs';
import {FPS, WIDTH, HEIGHT, CAST} from './model.mjs';
import {roleFor} from './acting.mjs';
import {mouthAt, blinkAt} from './motion.mjs';
import {assetPath,compileRegistry} from './asset_registry.mjs';
import {compileCaptions} from './captions.mjs';
import {expandLayouts} from './layouts.mjs';
import {compileChart} from './charts.mjs';
import {compileAudio} from './audio.mjs';
import {compileEffects} from './effects.mjs';
import {compileMotionTracks} from './keyframes.mjs';
import {compileMedia,MEDIA_KINDS} from './media.mjs';
import {compileGraphGeometry,compileGraphLinks,compileShape} from './graph.mjs';
import {compileFlows} from './flow.mjs';
import {compileVisualEffects} from './visual_effects.mjs';
import {compilePortraitActing,actingAt,actingRoles} from './portrait_acting.mjs';
import {anchorBox,validateAnchors,compileCameras} from './camera.mjs';
export {assetPath} from './asset_registry.mjs';

const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const int=(n)=>Number.isSafeInteger(n);
export function compileStage(plan,legacy,manifest,castSizes={},options={}){
 const registry=compileRegistry(manifest);
 const typography=plan.typography??{};
 check(typography&&typeof typography==='object'&&!Array.isArray(typography)&&Object.keys(typography).every(k=>k==='fontPreset'),'Invalid typography');
 validateFontPreset(typography.fontPreset);
 const captionTypography={...typography,defer:options.deferTypography===true};
 check(plan?.version===1 && Array.isArray(plan.speech) && plan.speech.length && Array.isArray(plan.layers),'Invalid stage plan');
 check(Array.isArray(legacy?.scenes),'Missing prepared dialogue');
 let cursor=0;
 const speech=plan.speech.map((s,i)=>{
  const source=legacy.scenes[s.line],gap=s.gapAfterFrames??0;
  check(int(s.line)&&source&&int(gap)&&gap>=0,'Invalid speech '+i);
  check(int(source.audioFrames)&&source.audioFrames>0&&Array.isArray(source.mouth),'Invalid prepared speech '+i);
  if(s.actor!==undefined)check(registry.actors.get(s.actor)?.speaker===source.speaker,'Speech actor/voice mismatch '+i);
  const gain=s.gain??1;
  check(Number.isFinite(gain)&&gain>=0&&gain<=1,'Invalid speech gain '+i);
  const out={gain,actor:s.actor,line:s.line,speaker:source.speaker,text:source.text,audio:assetPath(source.audio),mouth:source.mouth,from:cursor,to:cursor+source.audioFrames};
  cursor=out.to+gap;return out;
 });
 const durationInFrames=cursor;
 check(durationInFrames>0&&durationInFrames<=FPS*3600,'Invalid stage duration');
 function anchor(a){
  if(a==='end')return durationInFrames;
  if(int(a))return a;
  check(a&&int(a.speech)&&speech[a.speech]&&['start','end'].includes(a.edge)&&int(a.offset??0),'Invalid anchor');
  return speech[a.speech][a.edge==='start'?'from':'to']+(a.offset??0);
 }
 const layout=expandLayouts(plan.layoutScenes,speech,anchor,durationInFrames,registry,castSizes);
 check(!layout.scenes.length||plan.captions===undefined,'Use scene caption events with layouts');
 plan={...plan,layers:[...plan.layers,...layout.layers],effects:[...(plan.effects??[]),...layout.effects]};
 const ids=new Set();
 const layers=plan.layers.map((l,i)=>{
  check(l&&typeof l.id==='string'&&l.id&&!ids.has(l.id),'Duplicate/missing layer id');ids.add(l.id);
  const from=anchor(l.from??0),to=anchor(l.to??'end'),z=l.z??0;
  check(int(from)&&int(to)&&from>=0&&to>from&&to<=durationInFrames&&int(z),'Invalid interval '+l.id);
  check(['solid','image','text','portrait','actor','chart','media','group','shape','path'].includes(l.type),'Unknown layer type '+l.id);
  const x=l.x??0,y=l.y??0,width=l.width??(l.attachTo?1:WIDTH),height=l.height??(l.attachTo?1:HEIGHT);
  check([x,y,width,height].every(Number.isFinite)&&width>0&&height>0,'Invalid geometry '+l.id);
  check(l.opacity===undefined||(Number.isFinite(l.opacity)&&l.opacity>=0&&l.opacity<=1),'Invalid opacity');
  const out={...l,from,to,z,x,y,width,height,order:i};
  if(l.type==='actor'){
   const a=registry.actors.get(l.actor);
   check(a,'Unknown actor '+l.actor);
   out.actorId=a.id;
   if(a.kind==='static'){out.type='image';out.asset=a.asset;out.src=registry.assets.get(a.asset).path;}
   else {out.type='portrait';out.actor=a.portrait;out.blinkOffset=a.blinkOffset??(a.portrait==='a'?22:57);out.portraitCredit=a.portraitCredit??'立ち絵：坂本アヒル';}
  }
  if(out.type==='image'){
   if(l.asset!==undefined){
    check(l.type==='image'&&!l.src&&registry.assets.has(l.asset),'Unknown or ambiguous asset '+l.id);
    out.src=registry.assets.get(l.asset).path;
   }
   assetPath(out.src);
   if(out.asset)check(!['music','sfx',...MEDIA_KINDS].includes(registry.assets.get(out.asset)?.kind),'Audio asset cannot be image');
   check(out.flip===undefined||typeof out.flip==='boolean','Invalid image flip');
  }
  if(l.type==='media')return compileMedia(out,registry);
  if(l.type==='shape')out.shape=compileShape(l.shape);
  if(l.type==='chart')out.chart=compileChart(l.chart);
  if(['text','chart'].includes(l.type)){const preset=validateFontPreset(l.fontPreset??typography.fontPreset);if(preset!==undefined)out.fontPreset=preset;}
  if(l.type==='solid')check(typeof l.color==='string'&&l.color.length>0,'Missing color');
  if(l.type==='text'){
   if(l.speech!==undefined){check(int(l.speech)&&speech[l.speech],'Invalid text speech');out.text=speech[l.speech].text;}
   check(typeof out.text==='string'&&out.text.length>0,'Missing text '+l.id);
   check(l.fontSize===undefined||(Number.isFinite(l.fontSize)&&l.fontSize>0),'Invalid font size');
  }
  if(out.type==='portrait'){
   check(CAST.includes(out.actor)&&int(l.roleLine)&&legacy.scenes[l.roleLine],'Invalid portrait '+l.id);
   if(castSizes[out.actor])out.portraitSize=castSizes[out.actor];
   if(out.anchors!==undefined)validateAnchors(out.anchors);
   out.role=roleFor(legacy.scenes[l.roleLine],out.actor);
   out.actingState=compilePortraitActing(out,legacy,anchor);
   for(const k of ['flip','blink','lipSync'])check(l[k]===undefined||typeof l[k]==='boolean','Invalid portrait '+k);
  }
  return out;
 });
 compileGraphGeometry(layers);
 const byId=new Map(layers.map(l=>[l.id,l]));
 for(const l of layers){
  if(l.attachTo===undefined)continue;
  const target=byId.get(l.attachTo),input=plan.layers[l.order];
  check(l.type==='image'&&(registry.assets.get(l.asset)?.kind==='prop'||l.anchor!==undefined&&registry.assets.get(l.asset)?.kind==='image')&&target&&target!==l&&target.attachTo===undefined&&(target.type==='portrait'||target.actorId),'Invalid prop attachment '+l.id);
  check(l.width<=3&&l.height<=3&&Math.abs(l.x)<=3&&Math.abs(l.y)<=3,'Invalid relative prop geometry '+l.id);
  if(input.from===undefined)l.from=target.from;
  if(input.to===undefined)l.to=target.to;
  if(input.z===undefined)l.z=target.z+1;
  check(l.from>=target.from&&l.to<=target.to&&l.from<l.to&&l.z>target.z,'Prop outside actor interval or behind actor '+l.id);
  check(l.mirrorWithActor===undefined||typeof l.mirrorWithActor==='boolean','Invalid prop mirror flag');
  if(l.anchor!==undefined){Object.assign(l,anchorBox(target,l));continue;}
  const mirror=target.flip===true&&l.mirrorWithActor!==false;
  l.x=target.x+(mirror?1-l.x-l.width:l.x)*target.width;
  l.y=target.y+l.y*target.height;
  l.width*=target.width;l.height*=target.height;
  l.flip=Boolean(l.flip)!==mirror;
 }
 layers.push(...compileCaptions(plan.captions,speech,anchor,durationInFrames,registry,ids,'caption-event-',captionTypography));
 for(const group of layout.captions)layers.push(...compileCaptions(group.config,speech,anchor,group.to,registry,ids,group.prefix,captionTypography));
 layers.sort((a,b)=>a.z-b.z||a.order-b.order);
 const flow=compileFlows(plan.flows,plan.flowTemplates,anchor,durationInFrames);
 const rawEffects=[...(plan.effects??[]),...flow.effects];
 const effects=compileEffects(rawEffects,layers,anchor,durationInFrames,ids).map((e,i)=>{if(!['comments','time_skip'].includes(e.type))return e;const fontPreset=validateFontPreset(rawEffects[i].fontPreset??typography.fontPreset);return fontPreset===undefined?e:{...e,fontPreset};});
 const visualEffects=compileVisualEffects([...(plan.visualEffects??[]),...flow.visualEffects],layers,anchor,durationInFrames,ids);
 const audioTracks=compileAudio([...(plan.audio??[]),...flow.audio],registry,anchor,durationInFrames);
 const used=new Set([...layers.filter(l=>l.asset).map(l=>l.asset),...audioTracks.map(t=>t.asset)]);
 for(const l of layers.filter(l=>l.type==='image'&&!l.asset))for(const a of registry.assets.values())if(a.path===l.src)used.add(a.id);
 const cameras=compileCameras(plan.cameras,layers,anchor,durationInFrames);
 const motionTracks=compileMotionTracks([...(plan.motionTracks??[]),...flow.motionTracks],layers,anchor,durationInFrames);
 compileGraphLinks(layers,anchor,effects,motionTracks);
 return {durationInFrames,speech,layers,audioTracks,effects,...(visualEffects.length?{visualEffects}:{}),...(cameras.length?{cameras}:{}),...(motionTracks.length?{motionTracks}:{}),layoutScenes:layout.scenes,assetCredits:[...used].map(id=>registry.assets.get(id)).filter(Boolean).map(({id,source,license,credit,path,provider,sourceAssetKey})=>({id,source,license,credit,path,provider,sourceAssetKey}))};
}
export function visibleLayers(stage,frame){
 return stage.layers.filter(l=>frame>=l.from&&frame<l.to);
}
export function stagePortraitKey(layer,speech,frame){
 const line=speech.find(s=>(layer.actorId?s.actor===layer.actorId:s.speaker===layer.actor)&&frame>=s.from&&frame<s.to);
 const state=actingAt(layer,frame);
 const level=layer.lipSync===false||!line?0:mouthAt(line.mouth,frame-line.from,true);
 const mouth=state.mouth==='auto'?(level<0.12?'closed':level<0.55?'mid':'open'):state.mouth;
 const eyes=state.eyes==='closed'?'blink':state.eyes==='open'?'eyes':layer.blink!==false&&blinkAt(frame,layer.blinkOffset??(layer.actor==='a'?22:57))<0.5?'blink':'eyes';
 return [layer.actor,state.role.emotion,state.role.pose,eyes,mouth].join('-');
}
export function stageAssets(stage){
 const assets=new Set([...stage.speech.map(s=>s.audio),...(stage.audioTracks??[]).map(t=>t.src)]);
 for(const l of stage.layers){
  if(l.type==='image')assets.add(l.src);
  if(l.type==='media'){assets.add(l.src);if(l.renderSrc)assets.add(l.renderSrc);for(const p of l.frameSources??[])assets.add(p);}
  if(l.type==='portrait')for(const role of actingRoles(l))for(const eyes of ['eyes','blink'])for(const mouth of ['closed','mid','open'])
   assets.add('generated/cast/'+[l.actor,role.emotion,role.pose,eyes,mouth].join('-')+'.png');
 }
 for(const f of requiredCaptionFonts([...stage.layers,...(stage.effects??[])]))assets.add(f.src);
 for(const l of stage.layers)if(l.captionRaster)assets.add(assetPath(l.captionRaster));
 for(const l of stage.layers)if(l.textRaster)assets.add(assetPath(l.textRaster));
 return [...assets];
}
