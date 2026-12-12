// Optional directing shorthand; no aesthetic gate and no required private assets.
export const PERFORMANCE=Object.freeze({
 IDEA:{emotion:'happy',pose:'point',shot:'BUST',asset:'fx-idea-01',anchor:'HEAD',offset:[.17,-.13],size:[.28,.24],se:'se-piko',overlay:'radial'},
 PANIC:{emotion:'panic',pose:'raise',shot:'CLOSE_UP',asset:'fx-sweat-01',anchor:'FACE',offset:[.19,-.08],size:[.19,.19],se:'se-dodon',overlay:'shake'},
 TSUKKOMI:{emotion:'angry',pose:'point',shot:'CLOSE_UP',asset:'fx-anger-01',anchor:'HEAD',offset:[.12,-.10],size:[.20,.18],se:'se-tsukkomi',overlay:'radial'},
 DESPAIR:{emotion:'confused',pose:'think',shot:'MEDIUM',asset:'fx-despair-01',anchor:'HEAD',offset:[-.28,-.10],size:[.56,.25],se:'se-chiin',overlay:'dim'},
 REVEAL:{se:'se-pa'},
 SHOCK:{emotion:'surprised',pose:'raise',shot:'CLOSE_UP',se:'se-dodon',overlay:'shake'},
 TIME_SKIP:{se:'se-cut'},
 AWKWARD:{emotion:'confused',pose:'think',gapFrames:24}
});
const at=(speech,edge='start')=>({speech,edge,offset:0});
export function expandPerformances(input,registry){
 const script=structuredClone(input);
 if(!script.scenes?.some(s=>s.dialogue?.some(l=>l.performance!==undefined)))return script;
 script.extraLayers??=[];script.extraEffects??=[];
 const total=script.scenes.reduce((n,s)=>n+s.dialogue.length,0);
 let i=0;
 for(const scene of script.scenes)for(let j=0;j<scene.dialogue.length;j++,i++){
  const l=scene.dialogue[j];if(l.performance===undefined)continue;
  const p=typeof l.performance==='string'?{id:l.performance}:l.performance;
  if(!p||!Object.hasOwn(PERFORMANCE,p.id)||Object.keys(p).some(k=>!['id','asset','se','camera','effects','text','offset','size','anchor'].includes(k)))throw Error('Invalid performance '+p?.id);
  const d=PERFORMANCE[p.id],prefix='performance-'+i;
  const slot=Object.entries(scene.actors??{}).find(([,a])=>(typeof a==='string'?a:a.actor)===l.actor)?.[0];
  const portrait=slot&&registry.actors.get(l.actor)?.kind==='portrait';
  const from=at(i),to=i+1===total?'end':at(i+1);
  if(portrait){if(d.emotion)l.emotion??=d.emotion;if(d.pose)l.pose??=d.pose;}
  if(d.gapFrames!==undefined)l.gapFrames??=d.gapFrames;
  if(slot&&d.shot&&p.camera!==false&&l.camera===undefined)l.camera={shot:d.shot,target:slot};
  const sound=p.se===false?null:p.se??d.se;
  if(l.se===undefined&&sound&&registry.assets.get(sound)?.kind==='sfx'){
   const duration=registry.assets.get(sound).duration;
   l.se={asset:sound,frames:Number.isFinite(duration)?Math.max(1,Math.min(9,Math.floor(duration*30))):6,gain:.24};
  }
  const asset=p.asset===false?null:p.asset??d.asset;
  if(slot&&asset&&['image','prop'].includes(registry.assets.get(asset)?.kind)){
   const [x,y]=p.offset??d.offset??[.15,-.1], [width,height]=p.size??d.size??[.25,.25];
   script.extraLayers.push({id:prefix+'-symbol',type:'image',asset,attachTo:'layout-'+scene.id+'-'+slot,anchor:p.anchor??d.anchor??'HEAD',x,y,width,height,from,to,z:5});
  }
  if(p.effects!==false&&d.overlay){
   const e={id:prefix+'-effect',from,to:at(i,'end'),type:d.overlay,z:1};
   if(d.overlay==='radial')Object.assign(e,{cx:960,cy:430,radius:430,opacity:.28,color:'#263449'});
   if(d.overlay==='shake')Object.assign(e,{amplitude:20,frequency:2});
   if(d.overlay==='dim')Object.assign(e,{opacity:.34,color:'#142137'});
   script.extraEffects.push(e);
  }
  if(p.id==='TIME_SKIP'||(p.id==='REVEAL'||p.id==='SHOCK')&&p.text){
   const text=p.text??'数分後';
   const layer={id:prefix+'-card',type:'text',text,x:330,y:90,width:1260,height:160,fontSize:76,color:'#ffffff',background:'#172940',radius:18,z:8,screenSpace:true,from,to};
   script.extraLayers.push(layer);
   if(p.id==='REVEAL'&&p.effects!==false)script.extraEffects.push({id:prefix+'-fade',type:'fade',target:layer.id,start:.15,end:1,from,to:at(i,'end'),hold:true});
  }
  delete l.performance;
 }
 return script;
}
