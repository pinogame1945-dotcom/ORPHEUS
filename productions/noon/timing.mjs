import fs from 'node:fs';
import {stagePortraitKey} from '../../src/stage.mjs';
import {graphAt,partialPath} from '../../src/graph.mjs';
import {trackVolume} from '../../src/audio.mjs';
import {inspectStage} from '../../src/quality.mjs';
const T=JSON.parse(fs.readFileSync('out/stage-timeline.json'));
const breaks={15:'夜。',17:'入り込んで、',23:'する、',32:'直っても、',33:'困らせる。',35:'二〇二五年、',38:'出たか、',45:'何社か、',46:'分かるのは、',47:'起きるのか。',49:'各社で、',51:'会社の発表では、',52:'あるのに、',53:'つないでるのは、',62:'ときって、',63:'開かせたり、',64:'盗まれて、',68:'操作できる、',70:'アンケートに',71:'六十一件。',73:'弱点を、',74:'パスワードが、',76:'調べて、',77:'開いたか、',81:'有効に。',82:'更新するか、',83:'別々に。',85:'パスワードに、',86:'ないのに、',87:'しないで。',88:'メール。',89:'リンクから',90:'電話するのだ。',91:'連絡先に、',92:'切り札。',94:'予備の予備、',95:'なら、',97:'保存して、',98:'しない。',100:'状態まで、',101:'残るか、',105:'成功しても、',109:'パソコン。',112:'線！　',113:'ワイファイも切って、',115:'落とすと、',116:'再起動したり、',117:'連絡先に、',120:'出たので、',122:'分かるまで、',123:'警察署や、',125:'応じないで。',126:'かどうかも、',127:'ツールを',128:'つないで、',129:'パソコン、',131:'調べる。',132:'環境で、',133:'合わないよ。',134:'任せて、',136:'昨日の夜、',139:'場所に、',142:'電話して、',144:'残して。',145:'見られないときの',146:'あるから、',147:'出発なのだ。'};
const caps=T.layers.filter(x=>x.captionLines);
for(const l of caps){
 const k=breaks[l.speechRef],g=l.captionLines.flat(),j=k?l.text.indexOf(k)+k.length:g.length;
 if(k&&!l.text.includes(k))throw Error(l.speechRef+' missing '+k);
 l.captionLines=k?[g.slice(0,j),g.slice(j)]:[g];
 if(l.captionLines.some(a=>a.length>26||!a.length))throw Error(l.speechRef+' '+l.text);
 l.height=l.captionLines.length*79+48;l.y=927-Math.floor(l.height/2);
 l.width=Math.max(...l.captionLines.map(a=>a.length))*61+82;l.x=960-l.width/2;
}
const q=inspectStage(T);console.log('After caption edit',q.issues);if(q.errors)throw Error('Caption error');
fs.writeFileSync('out/stage-timeline.json',JSON.stringify(T));
const vols=T.audioTracks.map(t=>Array.from({length:t.to-t.from},(_,f)=>trackVolume(t,f,T.speech)));
fs.writeFileSync('out/gain.json',JSON.stringify(vols));
const table=[];
for(const [i,s] of T.speech.entries()){
 const end=T.speech[i+1]?.from??T.durationInFrames;
 const layers=T.layers.filter(l=>l.from<end&&l.to>s.from&&!l.captionLines);
 const motion=T.motionTracks.filter(l=>l.from<end&&l.to>s.from);
 const shots=[];
 for(let f=s.from;f<end;f++){
  const graph=graphAt(layers,[],motion,f),row=[];
  for(const l of layers){
   if(l.from>f||l.to<=f)continue;
   if(l.type==='path'){
    const g=graph.path(l.id);row.push(['path',partialPath(g,g.visible).map(p=>[Math.round(p.x),Math.round(p.y)])]);continue
   }
   const {matrix:[sx,_,__,sy,dx,dy],opacity}=graph.state(l.id);
   row.push([l.type,l.type==='portrait'?stagePortraitKey(l,[s],f):l.src??l.color??l.shape.fill,Math.round(l.x*sx+dx),Math.round(l.y*sy+dy),Math.round(l.width*sx),Math.round(l.height*sy),Math.round(opacity*255),l.flip??false,l.shape?.kind]);
  }
  shots.push(row);
 }
 table.push(shots);
}
fs.writeFileSync('out/exposure.json',JSON.stringify(table));
console.log(table.length,table.flat().length);
