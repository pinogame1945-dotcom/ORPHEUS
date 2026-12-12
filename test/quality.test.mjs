import test from 'node:test';
import assert from 'node:assert/strict';
import {inspectStage,inspectMedia,parseVolume,parseSilence} from '../src/quality.mjs';
const fixture=()=>({durationInFrames:60,speech:[{from:0,to:60,speaker:'a',actor:'z',text:'テスト',mouth:Array(60).fill(.5)}],layers:[{id:'cap',type:'text',speechRef:0,actorId:'z',captionLines:[[{text:'テスト'}]],text:'テスト',from:0,to:60,x:20,y:800,width:500,height:100,fontSize:44,z:10}],assetCredits:[],audioTracks:[],effects:[]});
test('valid stage and intentional crop',()=>{
 const t=fixture();t.layers.push({id:'portrait',type:'portrait',from:0,to:60,x:1200,y:40,width:720,height:1200});
 const q=inspectStage(t);assert.equal(q.status,'pass');assert.equal(q.credits.portraits[0],'立ち絵：坂本アヒル');assert.deepEqual(q.previewFrames,[30]);
});
test('structural errors block, editorial warnings do not',()=>{
 const t=fixture();t.layers[0].width=2000;t.layers.push({...t.layers[0],id:'cap2'});t.speech[0].mouth=[];
 t.audioTracks.push({id:'music',asset:'unknown',from:0,to:60});
 const q=inspectStage(t);for(const code of ['CAPTION_BOUNDS','CAPTION_OVERLAP','MOUTH_ENVELOPE','CREDIT_MISSING'])assert.ok(q.issues.some(i=>i.code===code&&i.severity==='error'));assert.equal(q.status,'fail');
 const u=fixture();u.layers[0].to=10;u.effects.push({id:'dim',type:'dim',z:15,from:0,to:60});
 const w=inspectStage(u);assert.equal(w.status,'warning');assert.ok(w.issues.some(i=>i.code==='CAPTION_SHORT'));assert.ok(w.issues.some(i=>i.code==='CAPTION_DIMMED'));
});
test('media metadata and audio diagnostic parsers',()=>{
 const meta={format:{duration:'2'},streams:[{codec_type:'video',width:1920,height:1080,r_frame_rate:'30/1',duration:'2',nb_frames:'60',start_time:'0'},{codec_type:'audio',duration:'2.02',start_time:'0'}]};
 assert.deepEqual(inspectMedia(meta,60),[]);meta.streams[1].duration='1';assert.ok(inspectMedia(meta,60).some(i=>i.code==='AV_STREAM_ALIGNMENT'));
 assert.deepEqual(parseVolume('mean_volume: -22.1 dB\nmax_volume: -3.2 dB'),{meanDb:-22.1,maxDb:-3.2});
 assert.deepEqual(parseSilence('silence_start: 0.2\nsilence_end: 2.2\nsilence_start: 3',5),[{from:.2,to:2.2,seconds:2},{from:3,to:5,seconds:2}]);
});
