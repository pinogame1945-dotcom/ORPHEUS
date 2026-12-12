import test from 'node:test';import assert from 'node:assert/strict';import {irasutoyaUsage} from '../src/external_usage.mjs';
const a=(id,key)=>({id,provider:'irasutoya',sourceAssetKey:key,source:'https://www.irasutoya.com/2021/09/a.html'});
test('count unique originals including thumbnail',()=>{
 const r=irasutoyaUsage([a('x','a'.repeat(64)),a('alias','a'.repeat(64)),a('y','b'.repeat(64))],[a('thumb','c'.repeat(64))]);
 assert.equal(r.count,3);assert.equal(r.overLimit,false);
});
test('limit and missing provenance',()=>{
 assert.equal(irasutoyaUsage(Array.from({length:21},(_,i)=>a('i'+i,i.toString(16).padStart(64,'0')))).overLimit,true);
 assert.deepEqual(irasutoyaUsage([a('old',undefined)]).uncertain,['old']);
});
