import {mkdir,writeFile} from 'node:fs/promises';
import {prepareAudio} from './prepare_audio.mjs';
import {compileStage} from '../src/stage.mjs';
await mkdir('public/generated',{recursive:true});await mkdir('out',{recursive:true});
// Distinct gated chirps make A/V timing and cross-correlation measurable.
for(const [index,frequency] of [220,440].entries()){
 const rate=24000,samples=rate*2,buf=Buffer.alloc(44+samples*2);
 buf.write('RIFF',0);buf.writeUInt32LE(buf.length-8,4);buf.write('WAVEfmt ',8);buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(1,22);buf.writeUInt32LE(rate,24);buf.writeUInt32LE(rate*2,28);buf.writeUInt16LE(2,32);buf.writeUInt16LE(16,34);buf.write('data',36);buf.writeUInt32LE(samples*2,40);
 for(let i=0;i<samples;i++){const t=i/rate,g=Math.max(0,Math.min(1,(t-.2)/.02,(1.6-t)/.02));buf.writeInt16LE(Math.round(2400*g*Math.sin(2*Math.PI*(frequency*t+35*t*t))),44+2*i);}
 await writeFile('public/generated/production-tone-'+index+'.wav',buf);
}
const legacy={scenes:[{speaker:'a',text:'Phase seven',audio:'generated/production-tone-0.wav',audioFrames:60,mouth:Array(60).fill(0)},{speaker:'a',text:'Phase eight',audio:'generated/production-tone-1.wav',audioFrames:60,mouth:Array(60).fill(0)}]};
const plan={version:1,speech:[{line:0},{line:1}],layers:[{id:'bg',type:'solid',color:'#14253c',z:0},{id:'first',type:'text',text:'PRODUCTION',x:100,y:200,width:1720,height:500,fontSize:100,color:'#ffffff',from:0,to:60,z:2},{id:'second',type:'text',text:'ACCELERATION',x:100,y:200,width:1720,height:500,fontSize:100,color:'#ffffff',from:60,to:120,z:2}]};
plan.layers.push({id:'marker-1',type:'solid',color:'#3366cc',x:100,y:100,width:80,height:80,from:0,to:60,z:3},{id:'marker-2',type:'solid',color:'#dd4444',x:100,y:100,width:80,height:80,from:60,to:120,z:3});
const t=compileStage(plan,legacy);
// Exercise BGM/SE preparation reuse without changing the speech comparison fixture.
const prepStage={audioTracks:[{id:'test-bed',src:'generated/production-tone-0.wav',from:0,to:120,loop:true}]};
const cold=await prepareAudio(prepStage),warm=await prepareAudio(prepStage);
if(cold.generated+cold.hits!==1||warm.hits!==1||warm.generated!==0)throw Error('Audio prep cache failed');
await writeFile('out/audio-prep-proof.json',JSON.stringify({cold,warm},null,2));
t.layoutScenes=[{from:0,to:60},{from:60,to:120}];
await writeFile('out/stage-timeline.json',JSON.stringify(t,null,2));
