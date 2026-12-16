"""Insert scripted non-dialogue beats and generate simple original bell tones."""
import json, math, wave, struct
from pathlib import Path
p=Path('out/timeline.json')
t=json.loads(p.read_text())
assert len(t['scenes'])==138
chime=45
title=105
shift=chime
for s in t['scenes']:
    if s['id']=='L01-01':
        shift+=title
    s['start']+=shift
t['durationInFrames']+=shift
t['chimeFrames']=chime
t['titleFrames']=title
p.write_text(json.dumps(t,ensure_ascii=False,indent=2))
def tone(path,frames,notes):
    sr=24000
    samples=[]
    for i in range(frames*sr//30):
        time=i/sr
        v=0.
        for start,freq,duration in notes:
            x=time-start
            if 0<=x<duration:
                env=min(1,x/.02)*math.exp(-4*x/duration)*min(1,(duration-x)/.05)
                v+=env*(math.sin(2*math.pi*freq*x)+.18*math.sin(4*math.pi*freq*x))
        samples.append(struct.pack('<h',round(max(-1,min(1,v*.24))*32767)))
    with wave.open(path,'wb') as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes(b''.join(samples))
tone('public/generated/classroom-chime.wav',chime,[(0,659.25,.6),(.36,523.25,.8)])
tone('public/generated/classroom-jingle.wav',title,[(0,523.25,.65),(.25,659.25,.65),(.5,783.99,.65),(.9,1046.5,1.35)])
