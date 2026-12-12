import {createHash} from 'node:crypto';
const intersects=(x,r)=>x.from<r.to&&x.to>r.from;
export function cacheKey(v){return createHash('sha256').update(JSON.stringify(v)).digest('hex');}
export function segmentRanges(t){
 const scenes=t.layoutScenes??[];
 if(scenes.length&&scenes[0].from===0&&scenes.at(-1).to===t.durationInFrames&&scenes.every((s,i)=>s.to>s.from&&(!i||scenes[i-1].to===s.from)))return scenes.map(({from,to})=>({from,to}));
 const r=[];for(let from=0;from<t.durationInFrames;from+=300)r.push({from,to:Math.min(from+300,t.durationInFrames)});return r;
}
export function visualInputs(t,r){
 // Absolute frames retained because blinking and animation phase use global time.
 // Hold effects beginning before this scene may still apply. Keep their dependencies.
 const layers=t.layers.filter(l=>intersects(l,r));
 const ids=new Set(layers.map(l=>l.id));
 const effects=(t.effects??[]).filter(e=>intersects(e,r)||e.hold&&e.from<r.to&&ids.has(e.target));
 const speech=t.speech.filter(s=>intersects(s,r)).map(({audio,gain,text,...s})=>s);
 return {range:r,layers,effects,speech,visualEffects:(t.visualEffects??[]).filter(e=>intersects(e,r)),cameras:(t.cameras??[]).filter(c=>intersects(c,r)),motionTracks:(t.motionTracks??[]).filter(m=>intersects(m,r)&&(m.target==='@camera'||ids.has(m.target)))};
}
export function audioInputs(t){return {durationInFrames:t.durationInFrames,speech:t.speech.map(({mouth,text,...s})=>s),audioTracks:t.audioTracks??[],mediaAudio:(t.layers??[]).filter(l=>l.type==='media'&&l.mediaAudio).map(l=>({id:l.id,from:l.from,to:l.to,src:l.mediaAudio,gain:l.media.volume}))};}
