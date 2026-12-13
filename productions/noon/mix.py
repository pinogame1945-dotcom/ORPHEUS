from pathlib import Path
import wave,numpy as np,json,subprocess
t=json.load(open('out/stage-timeline.json'));vols=json.load(open('out/gain.json'))
n=t['durationInFrames']*800
def load(p):
 with wave.open('public/'+p) as w:
  assert (w.getframerate(),w.getnchannels(),w.getsampwidth())==(24000,1,2)
  return np.frombuffer(w.readframes(w.getnframes()),'<i2').astype('f')/32768
v=np.zeros(n,'f')
for c in t['speech']:
 v[c['from']*800:c['to']*800]=load(c['audio'])*c['gain']
music,se=[load(c['src'])*np.repeat(np.array(row,'f'),800) for c,row in zip(t['audioTracks'],vols)]
delta=.17*(np.roll(music,263)-np.roll(music,472));base=v+music+se
result=np.stack([base+delta,base-delta],axis=-1)
print('raw peak',abs(result).max())
assert (np.abs(result)<1).all()
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar','24000','-ac','2','-i','-','-ar','48000','-af','volume=1.6,alimiter=limit=0.79:attack=4:release=70:level=0:latency=1,apad=whole_len='+str(n)+',atrim=end_sample='+str(n),'-c:a','aac','-b:a','192k','out/mix.m4a'],input=result.astype('<f4').tobytes(),check=True)
