// Deterministic media layer settings; materialize before rendering.
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const num=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b;
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
export const MEDIA_KINDS=['video','gif'];
export function compileMedia(layer,registry){
 const a=registry.assets.get(layer.asset);
 check(a&&MEDIA_KINDS.includes(a.kind)&&!layer.src&&!layer.attachTo,'Media requires registered video/GIF: '+layer.id);
 check(num(a.duration,.001,3600),'Missing media duration '+layer.id);
 const m=layer.media??{};
 check(obj(m)&&Object.keys(m).every(k=>['start','end','speed','loop','reverse','volume','alpha','key','mask'].includes(k)),'Invalid media settings '+layer.id);
 const start=m.start??0,end=m.end??a.duration,speed=m.speed??1,loop=m.loop??false,reverse=m.reverse??false,volume=m.volume??0,alpha=m.alpha??false;
 check(num(start,0,a.duration)&&num(end,0,a.duration+.001)&&end>start&&num(speed,.5,2),'Invalid media trim or speed '+layer.id);
 check([loop,reverse,alpha].every(v=>typeof v==='boolean')&&num(volume,0,1),'Invalid media flags '+layer.id);
 const cycleFrames=Math.max(1,Math.round((end-start)/speed*30));
 check(cycleFrames<=1800&&(loop||layer.to-layer.from<=3600),'Media exceeds 60s cycle / 120s nonloop layer; split source');
 check(!reverse||end-start<=10,'Reverse limited to 10 seconds of source');
 check(!volume||a.kind==='video'&&a.hasAudio===true,'Media audio requested but source has no audio');
 const key=m.key;
 if(key!==undefined)check(obj(key)&&Object.keys(key).every(k=>['color','similarity','blend'].includes(k))&&/^#[0-9a-f]{6}$/i.test(key.color)&&num(key.similarity??.12,.01,1)&&num(key.blend??.08,0,1),'Invalid chroma key');
 const mask=m.mask;
 if(mask!==undefined)check(obj(mask)&&Object.keys(mask).every(k=>['top','right','bottom','left'].includes(k))&&['top','right','bottom','left'].every(k=>num(mask[k]??0,0,99))&&(mask.left??0)+(mask.right??0)<100&&(mask.top??0)+(mask.bottom??0)<100,'Invalid percentage mask');
 check(['contain','cover','fill'].includes(layer.fit??'contain')&&(layer.flip===undefined||typeof layer.flip==='boolean'),'Invalid media fit or flip');
 const transparent=alpha||key!==undefined||a.kind==='gif';
 check(!transparent||cycleFrames<=600,'Transparent clip cycle limited to 600 frames');
 // Discard any caller-supplied derived paths.
 const {renderSrc,frameSources,mediaAudio,...safe}=layer;
 return {...safe,type:'media',src:a.path,media:{start,end,speed,loop,reverse,volume,alpha:transparent,key,mask,cycleFrames}};
}
export function mediaFrame(layer,frame){
 const local=Math.max(0,frame-layer.from),n=layer.media.cycleFrames;
 return layer.media.loop?local%n:Math.min(local,n-1);
}
