"""Replace the five pickups at their exact cue points, preserving the locked edit."""
import json,numpy as np,subprocess,wave
from pathlib import Path
original=json.load(open('out/timeline.json'))
pickup=json.load(open('pickup/timeline.json'))
raw=np.fromfile('out/dialogue.pcm','<i2')
take=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i','pickup/noon-dialogue.flac','-f','s16le','-']),'<i2')
scenes=original['scenes'];pos=0
for s in pickup['scenes']:
 i=s['original'];l=scenes[i];assert s['text']==l['text']
 n=s['audioFrames']*800;m=l['audioFrames']*800
 v=take[pos:pos+n];pos+=n+s['gap']*800
 print(i,n/24000,m/24000)
 # Only change tempo if necessary. Keep the leading and trailing consonants intact.
 if n>m or n<m-4000:
  v=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-f','s16le','-ar','24000','-ac','1','-i','-','-af','atempo=%.7f'%(n/(m-240)),'-f','s16le','-'],input=v.tobytes()),'<i2')
  if len(v)>m:assert np.abs(v[m:]).max()<100
 v=np.pad(v[:m],(0,max(0,m-len(v))))
 j=sum((w['audioFrames']+w['gap'])*800 for w in scenes[:i])
 raw[j:j+m]=v;l['reading']=s['reading']
 with wave.open('public/'+l['audio'],'wb') as w:
  w.setparams((1,2,24000,0,'NONE','NONE'))
  x=v.astype('f')/32768;x*=min(1.85,.092/np.mean(x*x)**.5,.827/max(abs(x)))
  w.writeframes((x*32767).astype('<i2').tobytes())
raw.tofile('out/dialogue.pcm')
json.dump(original,open('out/timeline.json','w'),ensure_ascii=False)
