"""Noon • original plucked instrumental score and synchronous cues (24kHz)."""
import numpy as np,json,subprocess,wave
from pathlib import Path
S=24000
def wav(p,v):
 with wave.open(p,'wb') as w:
  w.setparams((1,2,S,0,'NONE','NONE'));w.writeframes((np.clip(v,-.998,.998)*32767).astype('<i2').tobytes())
def rms(x):return np.mean(x*x)**.5
data=json.load(open('out/timeline.json'))['scenes']
pcm=np.fromfile('out/dialogue.pcm',dtype='<i2').astype('f')/32768
A=[];off=0
for i,l in enumerate(data):
 A.append(off);end=off+800*l['audioFrames'];v=pcm[off:end]
 v*=min(1.85,.092/rms(v),.827/max(abs(v)))
 wav('public/'+l['audio'],v)
 off=end+l['gap']*800
A.append(off);assert len(pcm)==off
rng=np.random.default_rng(274)
def tone(dst,p,n,d,vol,kind=0):
 i=int(p*S);length=min(len(dst)-i,int(S*d))
 if length<=0:return
 t=np.arange(length)/S;f=440*2**((n-69)/12);a=2*np.pi*f*t;env=np.minimum(1,t*170)*np.minimum(1,(d-t)*28)
 if kind==0:q=(np.sin(a)+.37*np.sin(2*a)+.17*np.sin(3.001*a)+.14*np.sin(4*a)*np.exp(-18*t))*np.exp(-5*t/d)
 if kind==1:q=(np.sin(a)+.15*np.sin(2*a))*np.exp(-3*t/d)
 if kind==2:q=(np.sin(a)+np.sin(1.005*a))*.43*np.sin(np.pi*t/d)**2
 if kind==3:q=np.sin(330*t-10*np.exp(-35*t))*np.exp(-19*t)
 if kind==4:q=np.diff(rng.normal(0,.35,length+1))*np.exp(-50*t)
 if kind==5:q=np.sin(a+5*np.sin(2*a)*np.exp(-24*t))*np.exp(-3*t/d)
 if kind==6:q=np.sin(a*.38+16*(1-np.exp(-32*t)))*np.exp(-5*t/d)
 dst[i:i+length]+=vol*env*q
music=np.zeros_like(pcm);fx=np.zeros_like(pcm)
# recurring pentatonic pickup resolves on the last high tonic
cues=[(0,5,124,0),(6,8,92,1),(10,14,116,0),(15,28,94,2),(29,39,88,1),(39,47,104,2),(47,54,77,3),(54,61,128,0),(62,79,106,2),(79,96,117,0),(97,107,102,4),(107,109,88,1),(112,123,98,2),(123,129,76,3),(130,133,91,2),(133,137,84,3),(138,147,103,4),(147,150,126,0)]
for idx,(lo,hi,bpm,style) in enumerate(cues):
 v=music[A[lo]:A[hi]];beat=60/bpm;dur=len(v)/S
 minor=style in [1,3]
 roots=([45,41,38,40] if minor else [48,43,45,41,48,40,41,43])
 for bar in range(int(dur/beat/4)+1):
  root=roots[bar%len(roots)]
  tri=[0,3 if root in [45,38,40] else 4,7,12,14]
  s=bar*4*beat
  for n in tri[:3]:tone(v,s,root+n+12,beat*4,.105,2)
  for k in range(4):
   p=s+k*beat
   if k%2==0 or style==1:tone(v,p,root-12+(7 if k==2 and style==0 else 0),beat*1.6,.41,1)
   if style!=3:
    tone(v,p,42,.24,.24 if k%2==0 else .08,3)
    tone(v,p+beat*.53,42,.12,.1,4)
    if k%2:tone(v,p,44,.14,.16,4)
  if style in [0,2,4]:
   for j in [1,3,5,7]:
    for n in tri[1:3]:tone(v,s+beat*j/2,root+n+12,beat*.65,.11,0)
  notes=[[0,1,2,None,4,3,None,2],[2,None,1,None,0,None,None,None],[0,None,2,1,None,2,None,3],[3,None,None,None,2,None,None,None],[2,None,3,4,None,3,2,None]][style]
  for j,n in enumerate(notes):
   if n==None or (bar%4==3 and j>3):continue
   t=s+(j/2+(.06 if j%2 and style==0 else 0))*beat
   if bar%2:n=[1,2,0,2,3][n]
   tone(v,t,root+tri[n]+(24 if style in [0,4] else 12),beat*(1.4 if style!=3 else 3),.22,5 if style==1 else 0)
 v*=.015/max(rms(v),1e-6)
 fade=min(int(S*.38),len(v)//2);v[:fade]*=np.linspace(0,1,fade);v[-fade:]*=np.linspace(1,0,fade)
events={0:'bell',2:'pop',3:'tap',5:'stop',6:'lock',8:'drop',10:'bell',14:'time',17:'lock',21:'drop',26:'tap',29:'lock',31:'lock',36:'tap',42:'tap',49:'stop',56:'bell',58:'pop',61:'drop',65:'tap',70:'tap',79:'pop',80:'drop',84:'bell',87:'stop',90:'bell',94:'triple',95:'lock',96:'drop',98:'tap',104:'drop',107:'time',108:'lock',109:'bell',110:'tick',112:'good',117:'tap',119:'tap',120:'tap',129:'stop',133:'time',137:'bell',140:'pop',143:'good',147:'bell',151:'drop',153:'final'}
for idx,ev in events.items():
 pos=A[idx]/S
 for j,n in enumerate(dict(bell=[79,84],pop=[72,79],tap=[80],stop=[54,43],lock=[42,38,33],drop=[57,49,41],time=[81,76,72,69,65,60],triple=[64,69,76],tick=[89,89,89],good=[72,76,79,84],final=[72,76,79,84,88,91])[ev]):
  t=pos+j*dict(tick=.4,triple=.57,final=.12,good=.115).get(ev,.083)
  if ev=='tick':t=A[idx+1]/S-1.20+j*.4
  if ev=='final':t=A[-1]/S-1.5+j*.12
  tone(fx,t,n,.77 if ev in ['bell','final','good'] else .25,.088 if ev!='tick' else .055,6 if ev in ['lock','drop','stop'] else 0)
  if ev in ['lock','tap','stop']:tone(fx,t,n,.15,.14,4)
for k,v in [('music',music),('cues',fx)]:wav('public/noon/'+k+'.wav',v)
json.dump([cues,events],open('out/score.json','w'))
print('Voice music FX peak / rms',[(max(abs(v)),rms(v))for v in [pcm,music,fx]])
