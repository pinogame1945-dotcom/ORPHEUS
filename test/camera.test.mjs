import test from 'node:test';
import assert from 'node:assert/strict';
import {anchorBox,fittedActorBox,compileCameras,cameraAt} from '../src/camera.mjs';
import {compileScript} from '../src/script_compiler.mjs';
import {compileStage} from '../src/stage.mjs';
import {buildTimeline} from '../src/model.mjs';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
test('anchors use actual contained portrait dimensions and mirror',()=>{
 const a={x:100,y:20,width:800,height:600,portraitSize:[300,600],anchors:{HEAD:{x:.5,y:.2}}};
 assert.deepEqual(fittedActorBox(a),{x:350,y:20,width:300,height:600});
 const p={anchor:'HEAD',x:.1,y:-.1,width:.2,height:.2};
 assert.deepEqual(anchorBox(a,p),{x:530,y:80,width:60,height:120,flip:false});
 assert.ok(Math.abs(anchorBox({...a,flip:true},p).x-410)<1e-8);
});
test('shot camera cuts without changing timing; outside interval returns wide',()=>{
 const c=compileCameras([{shot:'CLOSE_UP',target:'a',from:3,to:20}], [{id:'a',type:'portrait',x:300,y:0,width:700,height:900,from:0,to:30}],x=>x,30);
 assert.ok(cameraAt(c,3).scale>1);
 assert.equal(cameraAt(c,20).scale,1);
});
test('dialogue shot compiles end anchor, props follow defined head and speech unchanged',()=>{
 const manifest=read('../assets/manifest.json');
 const script=read('../episodes/script-proof.json');
 const first=script.scenes[0];first.actors.right.anchors={HEAD:{x:.48,y:.2}};
 first.props[0].anchor='HEAD';first.props[0].x=.1;first.props[0].y=-.1;
 first.dialogue[0].camera={shot:'BUST',target:'right'};
 script.scenes.at(-1).dialogue.at(-1).camera={shot:'WIDE'};
 const {episode,plan}=compileScript(script,manifest);
 const legacy=buildTimeline(episode,episode.scenes.map(()=>2));
 for(const l of legacy.scenes)l.mouth=Array(l.audioFrames).fill(.5);
 const stage=compileStage(plan,legacy,manifest,{a:[450,900]});
 assert.equal(stage.cameras.length,2);assert.equal(stage.cameras.at(-1).to,stage.durationInFrames);
 assert.ok(stage.cameras[0].scale>1);
 assert.equal(stage.speech.length,episode.scenes.length);
});
