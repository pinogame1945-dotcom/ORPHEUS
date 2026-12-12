"""Original light pizzicato-like 8-bar loop, no imported audio."""
import math, wave, struct
from pathlib import Path
rate=24000
beat=.48
bars=[(60,64,67),(57,60,64),(53,57,60),(55,59,62),(60,64,67),(57,60,64),(53,57,60),(55,59,62)]
length=len(bars)*4*beat
buf=[0.0]*round(length*rate)
def note(t,midi,dur,amp):
    f=440*2**((midi-69)/12)
    start=round(t*rate)
    for i in range(min(round(dur*rate),len(buf)-start)):
        s=i/rate
        e=min(1,s/.009,max(0,(dur-s)/.045))*math.exp(-4*s)
        buf[start+i]+=amp*e*(math.sin(2*math.pi*f*s)+.25*math.sin(4*math.pi*f*s)+.09*math.sin(6*math.pi*f*s))
for b,ch in enumerate(bars):
    t=b*4*beat
    for j in range(4):
        note(t+j*beat,ch[0]-12,.34,.22)
        note(t+j*beat+beat/2,ch[(j+1)%3]+12,.21,.11)
        if j in (1,3):
            for n in ch:note(t+j*beat,n,.20,.055)
    for j,k in enumerate((0,1,2,1)):
        note(t+j*beat,ch[k]+12,.36,.13)
p=Path("public/generated/firewall-audio/bgm.wav")
p.parent.mkdir(parents=True,exist_ok=True)
with wave.open(str(p),"wb") as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate)
    w.writeframes(b"".join(struct.pack("<h",round(max(-.95,min(.95,x))*32767)) for x in buf))
