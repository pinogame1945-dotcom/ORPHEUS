// Speech-timed plain-text subtitles, independent of decorative on-screen captions.
const stamp=(frame,fps,sep)=>{
 const ms=Math.round(frame*1000/fps),pad=(n,w=2)=>String(n).padStart(w,'0');
 return pad(Math.floor(ms/3600000))+':'+pad(Math.floor(ms/60000)%60)+':'+pad(Math.floor(ms/1000)%60)+sep+pad(ms%1000,3);
};
export function exportSubtitles(t,format='srt',fps=30){
 if(!['srt','vtt'].includes(format)||!Number.isFinite(fps)||fps<=0||!Array.isArray(t.speech))throw Error('Invalid subtitle settings');
 let last=0;
 const entries=t.speech.map((s,i)=>{
  if(!Number.isSafeInteger(s.from)||!Number.isSafeInteger(s.to)||s.from<last||s.to<=s.from||s.to>t.durationInFrames||typeof s.text!=='string')throw Error('Invalid subtitle interval '+i);
  last=s.to;
  const plain=s.text.replace(/[\r\n\t]+/g,' ');
  const text=format==='vtt'?plain.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'):plain;
  const sep=format==='srt'?',':'.';
  return (format==='srt'?(i+1)+'\n':'')+stamp(s.from,fps,sep)+' --> '+stamp(s.to,fps,sep)+'\n'+text;
 });
 return (format==='vtt'?'WEBVTT\n\n':'')+entries.join('\n\n')+'\n';
}
