// 12 kHz mono PCM, exactly 400 samples per 30 fps video frame.
export function mouthEnvelope(pcm, sampleRate=12000, fps=30){
 const n=sampleRate/fps;
 if(!Number.isInteger(n)||n<=0||pcm.length===0) throw Error('Invalid PCM');
 const rms=[];
 for(let i=0;i<pcm.length;i+=n){
  let sum=0,count=Math.min(n,pcm.length-i);
  for(let j=0;j<count;j++) sum+=(pcm[i+j]/32768)**2;
  rms.push(Math.sqrt(sum/count));
 }
 const peak=Math.max(...rms);
 if(peak<0.0005) return rms.map(()=>0);
 return rms.map((r,i)=>{
  const v=Math.max(r,rms[i-1]*0.4||0);
  return Math.round(Math.max(0,Math.min(1,(v/peak-0.035)*1.5))*100)/100;
 });
}
export function mouthAt(envelope,frame,active){
 if(!active||frame<0||frame>=envelope.length) return 0;
 return envelope[frame]||0;
}
export function blinkAt(frame,offset=0){
 const f=((frame+offset)%113+113)%113;
 return f>=105&&f<=110 ? [0.75,0.35,0.08,0.08,0.35,0.75][f-105]:1;
}
