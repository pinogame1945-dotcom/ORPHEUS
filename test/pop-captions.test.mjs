import test from 'node:test';
import assert from 'node:assert/strict';
import {compileCaptions} from '../src/captions.mjs';
const registry={actors:new Map([['a',{}],['b',{}]])};
const styles={a:{presentation:'popBox',x:80,y:750,maxWidth:1200,maxStack:2,borderColor:'#72b74d'},b:{presentation:'popBox',x:80,y:750,maxWidth:1200,borderColor:'#e45c94'}};
const event=(at,actor,op,text)=>({at,actor,op,text});
test('popBox fits text width, stacks individual boxes, and changes speaker border',()=>{
 const events=[event(0,'a','REPLACE','完璧なのだ！'),event(10,'a','APPEND','全部止めるのだ！'),event(20,'a','CLEAR'),event(20,'b','REPLACE','話を聞きなさい！')];
 const [a,b,c]=compileCaptions({styles,events},[],x=>x,30,registry,new Set());
 assert.equal(a.fontPreset,'keifont');assert.equal(a.borderWidth,7);assert.equal(a.color,'#111111');
 assert.equal(a.x,b.x);assert.ok(b.width>a.width);assert.equal(b.y,a.y+a.height+a.gap);
 assert.equal(a.to,20);assert.equal(b.to,20);assert.equal(c.borderColor,'#e45c94');
 assert.equal(c.y,a.y);assert.equal(c.presentation,'popBox');
});
test('popBox rejects invalid border width and font preset',()=>{
 for(const override of [{borderWidth:99},{fontPreset:'unknown'}]){
  assert.throws(()=>compileCaptions({styles:{a:{...styles.a,...override}},events:[event(0,'a','REPLACE','テスト')]},[],x=>x,30,registry,new Set()));
 }
});

test('roundedBlack remains selectable; custom fonts participate in asset dependencies',async()=>{
 const {stageAssets}=await import('../src/stage.mjs');
 const layers=compileCaptions({styles:{a:{...styles.a,fontPreset:'roundedBlack'}},events:[event(0,'a','REPLACE','テスト')]},[],x=>x,30,registry,new Set());
 assert.equal(layers[0].fontPreset,'roundedBlack');
 assert.deepEqual(stageAssets({layers,speech:[],audioTracks:[]}),['generated/fonts/rounded-black.ttf']);
});

test('rasterized caption pixels are stage asset dependencies',async()=>{
 const {stageAssets}=await import('../src/stage.mjs');
 const [l]=compileCaptions({styles:{a:styles.a},events:[event(0,'a','REPLACE','テスト')]},[],x=>x,30,registry,new Set());
 l.captionRaster='generated/captions/test.png';
 assert.ok(stageAssets({layers:[l],speech:[],audioTracks:[]}).includes(l.captionRaster));
});

test('measured captions preserve explicit paragraphs and stack dependencies for final typography QA',()=>{
 const config={styles:{a:{...styles.a,maxWidth:180,maxLines:1,paddingLeft:8,paddingRight:12}},events:[event(0,'a','REPLACE','長い字幕を実測する'),event(10,'a','APPEND','次の台詞')]};
 const [a,b]=compileCaptions(config,[],x=>x,30,registry,new Set(),'measured-',{fontPreset:'keifont',defer:true});
 assert.equal(a.captionLines.length,1);assert.equal(a.captionMeasure.x,80);assert.equal(b.captionMeasure.previous,a.id);
 assert.equal(a.paddingLeft,8);assert.equal(a.paddingRight,12);
});
test('non-caption text and effects have font asset dependencies',async()=>{
 const {stageAssets}=await import('../src/stage.mjs');
 assert.deepEqual(stageAssets({layers:[{type:'text',fontPreset:'keifont',textRaster:'generated/captions/text.png'}],effects:[{type:'time_skip',fontPreset:'roundedBlack'}],speech:[],audioTracks:[]}),['generated/fonts/keifont.ttf','generated/fonts/rounded-black.ttf','generated/captions/text.png']);
});
