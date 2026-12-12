import test from 'node:test';
import assert from 'node:assert/strict';
import {compileEffects,layerFx} from '../src/effects.mjs';
test('independent prop moves continuously without portrait',()=>{
 const e=compileEffects([{id:'slide',type:'move',target:'packet',from:0,to:21,start:{x:0,y:0},end:{x:200,y:60},hold:true,ease:'linear'}],[{id:'packet',type:'image',from:0,to:30}],x=>x,30,new Set());
 assert.deepEqual(layerFx(e,'packet',10),{opacity:1,scale:1,x:100,y:30});
 assert.equal(layerFx(e,'packet',25).x,200);
});
