from pathlib import Path
import json,subprocess,numpy as np
from scipy.io import wavfile
def get(src):
 t=json.load(open(src+'/timeline.json'))
 a=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',src+'/noon-dialogue.flac','-ac','1','-ar','24000','-f','s16le','-']),dtype='<i2').copy()
 return t,a
T,a=get('original');R,b=get('pickup');c=np.cumsum([0]+[s['audioFrames']+s['gap'] for s in T['scenes']])
assert len(a)==c[-1]*800
f=0
for t in R['scenes']:
 i=t['original'];v=T['scenes'][i];assert v['text']==t['text']
 cap=v['audioFrames'];n=t['audioFrames'];clip=b[f*800:(f+n)*800];f+=n+t['gap']
 rate=n/cap if n>cap else 1
 if n>cap:
  data=subprocess.check_output(['ffmpeg','-v','error','-f','s16le','-ar','24000','-ac','1','-i','-','-af','atempo=%.6f,apad=pad_dur=0.15'%rate,'-f','s16le','-'],input=clip.tobytes())
  clip=np.frombuffer(data,dtype='<i2')[:cap*800]
 print(i,n,cap,rate,round(max(abs(clip[-320:]))))
 # Lock the editorial cut; refit the mouth envelope to the conformed audio in take.mjs.
 a[c[i]*800:(c[i]+cap)*800]=0
 a[c[i]*800:c[i]*800+len(clip)]=clip;v.update(reading=t['reading'],prosody=t['prosody'],conformRate=rate)
wavfile.write('out/voice.wav',24000,a)
json.dump(T,open('out/timeline.json','w'),ensure_ascii=False)
