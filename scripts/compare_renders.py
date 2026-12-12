"""Verify decoded synthetic output, not just stream metadata."""
import array
import json
import math
import re
import subprocess
from pathlib import Path

def ff(args):
    return subprocess.check_output(["ffmpeg", "-nostdin", "-v", "error", *args], timeout=180)

def pixel(path, frame, x, y):
    data=ff(["-i",path,"-vf",f"select=eq(n\\,{frame}),crop=2:2:{x}:{y},format=rgb24","-frames:v","1","-f","rawvideo","-"])
    assert len(data)==12, ("pixel read",path,frame,len(data))
    return tuple(sum(data[i::3])/4 for i in range(3))

def close_color(actual, expected, tolerance=35):
    assert max(abs(a-b) for a,b in zip(actual,expected))<=tolerance,(actual,expected)

def pcm(path):
    out=array.array("h")
    out.frombytes(ff(["-i",path,"-vn","-ac","1","-ar","8000","-f","s16le","-"]))
    return out

def correlation(a,b,lag):
    # Downsample search points only; compare same decoded time windows.
    lo=max(0,-lag); hi=min(len(a),len(b)-lag)
    x=y=xy=0
    for i in range(lo,hi,4):
        u,v=a[i],b[i+lag];x+=u*u;y+=v*v;xy+=u*v
    return xy/math.sqrt(x*y) if x and y else 0

def rms(a,start,end):
    part=a[round(start*8000):round(end*8000)]
    return math.sqrt(sum(x*x for x in part)/len(part))

def compare():
    ref="out/monolithic.mp4";seg="out/stage.mp4"
    subprocess.run(["ffmpeg","-nostdin","-v","error","-y","-i",ref,"-i",seg,"-lavfi","ssim=stats_file=out/ssim-frames.log","-f","null","-"],check=True,timeout=180)
    scores=[float(x) for x in re.findall(r"All:([0-9.]+)",Path("out/ssim-frames.log").read_text())]
    assert len(scores)==120 and min(scores)>=.98, ("SSIM",len(scores),min(scores,default=0))
    colors=[]
    for path in (ref,seg):
        a,b=pixel(path,59,130,130),pixel(path,60,130,130)
        close_color(a,(51,102,204));close_color(b,(221,68,68));colors.append([a,b])
    a,b=pcm(ref),pcm(seg)
    assert abs(len(a)-len(b))<=267,("audio sample count",len(a),len(b))
    zero=correlation(a,b,0)
    if zero>=.98: lag,score=0,zero
    else: lag,score=max(((i,correlation(a,b,i)) for i in range(-267,268)),key=lambda x:x[1])
    assert score>=.97 and abs(lag)<=267,("waveform",lag,score)
    for samples in (a,b):
        for offset in (0,2):
            assert rms(samples,offset+.35,offset+1.25)>200, "missing speech marker"
            assert rms(samples,offset+.02,offset+.12)<80, "unexpected signal before speech marker"
    # A separate media proof exercises loop phase and chroma-key pixels.
    media="out/media-stabilization.mp4"
    red=pixel(media,15,1420,785);background=pixel(media,15,1250,785)
    close_color(red,(255,0,0),50);close_color(background,(22,41,71),35)
    # Compare decoded opaque loop samples across a complete cycle, not the animated overlay.
    sample_a=pixel(media,10,300,330);sample_b=pixel(media,40,300,330)
    close_color(sample_a,sample_b,30)
    report={"frames":len(scores),"minSSIM":min(scores),"meanSSIM":sum(scores)/len(scores),"audioCorrelation":score,"audioLagSamples8k":lag,"boundaryPixels":colors,"chromaRed":red,"chromaBackground":background,"loopPixels":[sample_a,sample_b]}
    Path("out/decoded-render-proof.json").write_text(json.dumps(report,indent=2))
    print(json.dumps(report))

if __name__=="__main__":
    compare()
