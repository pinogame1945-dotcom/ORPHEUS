import {createHash} from 'node:crypto';
const intersects=(x,r)=>x.from<r.to&&x.to>r.from;
export function cacheKey(v){return createHash('sha256').update(JSON.stringify(v)).digest('hex');}
export function segmentRanges(t,maxFrames){
 if(maxFrames!==undefined&&(!Number.isSafeInteger(maxFrames)||maxFrames<1||maxFrames>3600))throw Error('Invalid segment size');
 const scenes=t.layoutScenes??[];
 const valid=scenes.length&&scenes[0].from===0&&scenes.at(-1).to===t.durationInFrames&&scenes.every((s,i)=>Number.isSafeInteger(s.from)&&Number.isSafeInteger(s.to)&&s.to>s.from&&(!i||scenes[i-1].to===s.from));
 const ranges=valid?scenes:[{from:0,to:t.durationInFrames}];
 const result=[];
 for(const s of ranges){const step=maxFrames??(valid?s.to-s.from:300);for(let from=s.from;from<s.to;from+=step)result.push({from,to:Math.min(from+step,s.to)});}
 return result;
}
import {graphMode} from './graph.mjs';
export function visualInputs(t,r){
 // Absolute frames retained because blinking and animation phase use global time.
 // Hold effects beginning before this scene may still apply. Keep their dependencies.
 const layers=t.layers.filter(l=>intersects(l,r));
 const ids=new Set(layers.map(l=>l.id));
 const effects=(t.effects??[]).filter(e=>intersects(e,r)||e.hold&&e.from<r.to&&ids.has(e.target));
 const speech=t.speech.filter(s=>intersects(s,r)).map(({audio,gain,text,...s})=>s);
 // Only relative draw order within this segment matters. Preserve array order
 // for effect evaluation and assign one rank across layers + overlays.
 const rank=new Map([...layers,...effects].sort((a,b)=>(a.z??0)-(b.z??0)||(a.order??0)-(b.order??0)).map((x,i)=>[x,i]));
 const normalize=x=>{const {order,...rest}=x;return order===undefined?rest:{...rest,order:rank.get(x)};};
 return {range:r,graphMode:graphMode(t.layers),layers:layers.map(normalize),effects:effects.map(normalize),speech,visualEffects:(t.visualEffects??[]).filter(e=>intersects(e,r)),cameras:(t.cameras??[]).filter(c=>intersects(c,r)),motionTracks:(t.motionTracks??[]).filter(m=>intersects(m,r)&&(m.target==='@camera'||ids.has(m.target)))};
}
export function audioInputs(t){return {durationInFrames:t.durationInFrames,speech:t.speech.map(({mouth,text,...s})=>s),audioTracks:t.audioTracks??[],mediaAudio:(t.layers??[]).filter(l=>l.type==='media'&&l.mediaAudio).map(l=>({id:l.id,from:l.from,to:l.to,src:l.mediaAudio,gain:l.media.volume,loop:l.media.loop,cycleFrames:l.media.cycleFrames}))};}
