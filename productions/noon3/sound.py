import numpy as np,json,math,os
from scipy import signal as sig
from scipy.io import wavfile
from functools import lru_cache
sr,raw=wavfile.read('out/voice.wav');assert sr==24000
D=json.load(open('out/timed.json'));S=D['speech'];N=len(raw);assert N==800*D['durationInFrames']
rng=np.random.default_rng(316)
def at(i):return S[i]['from']*800 if i<len(S) else N
def rms(x):return np.sqrt(np.mean(np.square(x)))
voice=raw.astype('f')/32768
voice=sig.sosfilt(sig.butter(2,86,'highpass',fs=sr,output='sos'),voice).astype('f')
for i,s in enumerate(S):
 sl=slice(at(i),s['to']*800);a=voice[sl]
 a*=np.clip(.103/max(.001,rms(a)),1.32,2.75)
voice=np.tanh(voice*1.13)*.92
mix=np.zeros((N,2),'f');fx=np.zeros_like(mix)
def add(x,n,a,v=.1,pan=0):
 l=min(len(a),len(x)-n)
 if l<1:return
 x[n:n+l,0]+=a[:l]*v*(1-pan)**.5
 x[n:n+l,1]+=a[:l]*v*(1+pan)**.5
@lru_cache(500)
def sound(what,m=60,ms=500):
 t=np.arange(round(ms*.001*sr))/sr;d=ms/1000
 f=440*2**((m-69)/12);p=math.tau*t*f
 def noise(n,h='highpass'):return sig.sosfilt(sig.butter(2,n,h,fs=sr,output='sos'),rng.standard_normal(len(t)))
 a=.003
 if what=='key':
  x=(np.sin(p+1.2*np.exp(-12*t)*np.sin(2*p))+.37*np.sin(p*2.003)+.13*np.sin(p*3.998))*np.exp(-3.3*t)
 elif what=='mallet':
  x=(np.sin(p)+.39*np.sin(p*3.003)*np.exp(-15*t)+.29*np.sin(p*4.06)*np.exp(-17*t))*np.exp(-8*t)
 elif what=='air':
  a=.09;x=(np.sin(p)+np.sin(p*1.004)+.36*np.sin(p*2))*.4*np.sin(t/d*np.pi)**.6
 elif what=='bass':x=np.tanh(1.1*np.sin(p)+.29*np.sin(2*p)+.09*np.sin(3*p))*np.exp(-2.6*t)
 elif what=='plucked':x=np.arcsin(np.sin(p+.12*np.sin(2*p)))*np.exp(-11*t)
 elif what=='kick':x=np.sin(6.28*50*t-8*np.exp(-40*t))*np.exp(-15*t)
 elif what=='stick':x=(noise(1700)*.25+np.sin(p)+.21*np.sin(p*1.55))*np.exp(-48*t)
 elif what=='hat':x=noise(7400)*np.exp(-54*t)
 elif what=='snare':x=(noise(2100)*.67+np.sin(1180*t)*.51)*np.exp(-22*t)
 elif what=='sweep':x=noise(1450,'lowpass')*np.sin(np.pi*t/d)**2*2
 elif what=='thump':x=(np.sin(t*305-18*np.exp(-31*t))+.76*noise(450,'lowpass'))*np.exp(-6*t)
 elif what=='fall':x=np.sin(p*(1-.34*t/d))*np.exp(-2*t)
 elif what=='pop':x=np.sin(p*(1+.57*t/d))*np.exp(-14*t)
 elif what=='buzzer':x=(np.arctan(3*np.sin(p))+.55*np.sin(p*1.07))*np.exp(-6*t)
 elif what=='bell':x=(np.sin(p)+.4*np.sin(p*2.01)+.18*np.sin(p*3.13))*np.exp(-3.3*t)
 return (x*np.minimum(1,t/a)*np.minimum(1,(d-t)/min(.09,d/4))).astype('f')
# Bass, chord voicings and syncopated lead patterns. Original 4/4 cues.
sun=[(41,[57,60,64,67]),(43,[55,59,62,69]),(40,[55,59,62,67]),(45,[57,60,64,71]),(38,[53,57,60,64]),(43,[53,59,62,69]),(36,[55,60,64,71]),(36,[55,57,62,64])]
dark=[(38,[57,60,64,65]),(38,[55,57,60,64]),(34,[53,57,60,62]),(33,[52,55,58,61])]
blue=[(38,[53,57,60,64]),(43,[55,59,62,64]),(36,[52,55,59,62]),(45,[55,60,64,67])]
cues=[(0,13,128,0),(14,19,102,1),(20,24,138,1),(24,25,119,3),(25,48,112,2),(48,52,91,1),(52,64,136,3),(65,80,142,3),(86,91,153,0),(91,111,102,4),(111,120,104,1),(120,123,129,0),(124,139,115,2),(139,147,123,0),(149,158,118,4),(158,166,127,2),(167,173,101,4),(174,177,115,2),(177,183,109,0),(183,189,89,5),(189,193,128,0),(195,196,127,6)]
for lo,hi,bpm,mood in cues:
 a,b=at(lo),at(hi);x=mix[a:b];q=60/bpm;grid=[sun,dark,blue,sun,blue,sun,sun][mood];bar=0
 def play(k,v,n,l,g,p=0):add(x,round(k*q*sr),sound(v,n,int(q*l*1000)),g,p)
 while bar*4*q<len(x)/sr:
  root,ch=grid[bar%len(grid)];bt=bar*4
  if mood==6:root,ch=sun[6+bar%2]
  if mood not in [5,6]:
   for k in ([0,2,3.5] if mood in (0,3) else [0,2.5]):
    play(bt+k,'kick',42,.7,.51)
   for k in [1,3]:play(bt+k,'stick' if mood in [0,1,4] else 'snare',76,.4,.26,.2)
   for k in range(8):
    if mood==1 and k%2==0:continue
    play(bt+k/2+(k%2)*.042,'hat',82,.3,.068 if k%2==0 else .119,-.38)
  for k in ([0,1.5,2.5,3.5] if mood in (0,2,3) else [0,2.5]):
   play(bt+k,'bass',root+(12 if k==2.5 and bar%2 else 0),1.2 if k==0 else .63,.54)
  for n,c in enumerate(ch):
   if mood in (1,4,5):play(bt+n*.04,'air',c,3.9,.159,(n-1.5)*.35)
   for k in ([0,1.55,2.52] if mood in [0,3] else [0,2.52]):
    play(bt+k+n*.022,'plucked' if mood in [1,3] else 'key',c,1.85 if mood in (4,5,6) else .81,.16,(n-1.5)*.38)
  if mood==1:
   for k in [0,.5,1,1.5,2,2.5,3,3.5]:play(bt+k,'plucked',ch[int(k*2)%4],.52,.24,-.24)
  elif (bar%4)!=3 or mood==3:
   pattern=[(0,2),(.54,3),(1.51,1),(2,0),(3.04,2)] if bar%2==0 else [(.54,1),(1,2),(2.53,0),(3.55,1)]
   if mood in [4,5]:pattern=[(.58,1),(2,3),(3.5,2)]
   if mood==6:pattern=[(0,0),(.5,1),(1,2),(2,1)]
   for k,p in pattern:play(bt+k,'mallet' if mood in [0,3,6] else 'key',ch[p]+12,1.1,.23 if mood!=5 else .15,.24)
  bar+=1
 x[3001:,1]+=x[:-3001,0]*.17;x[6333:,0]+=x[:-6333,1]*.115
 x*=.031/max(.001,rms(x));l=min(len(x)//4,round(sr*(.19 if hi in [13,64,80,123,147,166,193] else .7)))
 x[-l:]*=np.linspace(1,0,l)[:,None];x[:720]*=np.linspace(0,1,720)[:,None]
mix*=np.repeat(np.array(json.load(open('out/duck.json')),dtype='f'),800)[:,None]
events=[]
def hit(i,v,m=70,ms=420,g=.12,off=0,pan=0):
 n=at(i)+round(sr*off);events.append([i,round(n/sr,3),v,m]);add(fx,n,sound(v,m,ms),g,pan)
for i in [0,4,9,38,44,54,74,88,102,108,125,143,154,175,177,188,193]:
 for k,c in enumerate([76,83]):hit(i,'bell',c,830,.066,k*.115,k*.46-.23)
for i in [2,6,12,24,31,42,52,65,73,87,91,96,111,120,131,139,152,162,177,189]:hit(i,'sweep',65,320,.14,-.079,.16)
for i in [7,10,13,22,25,36,41,56,62,67,70,75,82,84,93,99,110,116,122,130,140,147,159,164,170,179,189,191]:
 hit(i,'pop',74 if i not in (13,84,147,159) else 55,160,.108,.055)
for i in [16,18,21,24,28,48,52,59,80,85,86,107,113,124,148,166,174]:
 hit(i,'thump',53,840,.215);hit(i,'snare',66,410,.065,.025)
for i in [13,15,32,60,132,155,167]:
 for k in range(2):hit(i,'buzzer',50,210,.051,k*.23)
for i in [6,37,72]:
 for k in range(4):hit(i,'bell',[78,83][k%2],415,.052,k*.154,.36)
for i in [3,50,63,79,80,81,82,83,84,123,165,183,192]:
 for k in range(math.ceil(S[i]['frames']/17)):hit(i,'stick',83 if k%2 else 79,126,.113,k*.55,-.34)
for i in [20,66,78,101,123,149,166,174,194]:hit(i,'fall',73,511,.066,.119)
for i in [30,97,118,150,162,165,173]:
 for k in range(7 if i not in (162,165,173) else 3):
  off={162:k*1.08,165:.95+k*.42,173:2.2+k*.37}.get(i,.6+k*.172)
  hit(i,'stick',72+k,143,.11,off,.3);hit(i,'pop',63+k*3,155,.044,off,-.3)
for k,n in enumerate([67,72,76,79,84]):hit(87,'bell',n,732,.076,1.79+k*.103)
for k,n in enumerate([67,72,76,79,84,88]):hit(195,'bell',n,1350,.068,2.1+k*.16)
fx[-sr:]*=np.linspace(1,0,sr)[:,None]
json.dump({'cues':cues,'effects':events},open('out/score.json','w'))
def write(name,x):
 wavfile.write('out/'+name+'.wav',sr,(np.clip(x,-1,1)*32767).astype('int16'))
write('music',mix);write('foley',fx)
print('rms dB',20*np.log10([rms(voice),rms(mix),rms(fx)]),len(events))
mix+=fx;mix+=voice[:,None]
write('master',.895*np.tanh(mix*1.31))
