import numpy as np, subprocess,json,re,hashlib,sys
from pathlib import Path
from scipy.io import wavfile
from PIL import Image
load=lambda n:json.load(open('out/'+n+'.json'))
v=load('video');T=load('timed');S=T['speech'];N=T['durationInFrames'];m='delivery/NOON-3.mp4'
assert all(abs(float(st['duration'])-N/30)<.021 for st in v['streams'])
a,b=v['streams']
assert int(a['nb_frames'])==N and (a['width'],a['height'],a['r_frame_rate'])==(1920,1080,'30/1')
assert b['sample_rate']=='48000' and b['channels']==2
sub=Path('delivery/NOON-3.srt').read_text().strip().split('\n\n')
script=[q.split('：',1) for q in Path('delivery/NOON-3.md').read_text().splitlines() if '：' in q]
assert len(script)==len(sub)==len(S)==196
sr,x=wavfile.read('out/test.wav');sr0,mix=wavfile.read('out/master.wav');sr1,d=wavfile.read('out/voice.wav');assert sr==sr0==sr1==24000
def corr(x,y):
 return np.mean(x*y)/np.sqrt(np.mean(x*x)*np.mean(y*y))
corrs=[];source=[];fr={};mouth=[];checks=[]
for i,s in enumerate(S):
 assert script[i]==['ずんだもん' if s['speaker']=='a' else 'めたん',s['text']]
 assert sub[i].splitlines()[2]==s['text']
 f,t=s['from'],s['to'];mask=slice(f*800,t*800)
 def wav(a):return a[mask].astype('f')
 corrs.append(float(corr(wav(x),wav(mix).mean(axis=1))))
 source.append(float(corr(wav(x),wav(d))))
 assert max(s['mouth'])>.12
 fr[f+(t-f)*2//3]=i
print(min(corrs),min(source),sorted((round(x,3),round(y,3),i) for i,(x,y) in enumerate(zip(corrs,source)))[:6],sorted((round(y,3),i) for i,y in enumerate(source))[:10])
assert min(corrs)>.95 and min(source)>.68
out=Path('out/review');out.mkdir(exist_ok=True)
w,h=320,180
cmd=['ffmpeg','-v','error','-xerror','-threads','5','-i',m,'-an','-vf','scale=320:180:flags=fast_bilinear','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo','-']
proc=subprocess.Popen(cmd,stdout=subprocess.PIPE)
run=0;most=0;prev=None;black=[];i=0
extras={S[i]['from']+k for i,k in [(17,1),(24,25),(65,35),(84,22),(85,23),(87,21),(87,74),(97,65),(113,19),(131,39),(162,35),(173,113),(193,20),(195,89)]}
while True:
 z=proc.stdout.read(w*h*3)
 if not z:break
 assert len(z)==w*h*3
 if i in fr or i in extras:
  im=Image.frombytes('RGB',(w,h),z)
  if i in fr:im.save(out/('%03d.jpg'%fr[i]),quality=92)
  if i in extras:im.save(out/('x%05d.jpg'%i),quality=95)
 run=run+1 if z==prev else 1;most=max(most,run);prev=z
 if max(z[::2501])<10:black.append(i)
 i+=1
assert proc.wait()==0 and i==N and not [a for a in black if a<N-25]
checks=dict(frames=i,stillReview=len(fr),extra=len(extras),black=black,identical_frames_longest=most,clips=len(S),min_corr_to_mix=min(corrs),min_corr_to_speech=min(source),min_corr_line=int(np.argmin(source))+1,sha256=hashlib.sha256(Path(m).read_bytes()).hexdigest())
json.dump(checks,open('out/audit.json','w'),indent=2);print(checks)
for n in range(2):
 grid=Image.new('RGB',(7*234,14*133))
 for k in range(98):grid.paste(Image.open(out/('%03d.jpg'%(k+n*98))).resize((232,131)),(k%7*234,k//7*133))
 grid.save('out/page%d.jpg'%n,quality=91)
