"""Assemble completed ORPHEUS chapters without re-rendering video."""
import argparse
from fractions import Fraction
import json
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

FPS = 30
RATE = 48000
SAMPLES_PER_FRAME = RATE // FPS

def ff(*args):
    subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-xerror", "-y", *map(str,args)], check=True)

def probe(path):
    return json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-show_chapters","-show_data_hash","sha256","-of","json",str(path)]))

def inspect(path):
    p = probe(path)
    v = [x for x in p["streams"] if x["codec_type"] == "video"]
    a = [x for x in p["streams"] if x["codec_type"] == "audio"]
    if len(v)!=1 or len(a)!=1:
        raise ValueError(f"Expected one video and one audio stream: {path}")
    v,a=v[0],a[0]
    if v["codec_name"]!="h264" or Fraction(v["r_frame_rate"])!=FPS or Fraction(v["avg_frame_rate"])!=FPS:
        raise ValueError(f"Expected H.264 CFR 30 fps: {path}")
    frames=int(v.get("nb_frames","0"))
    if frames<=0 or abs(float(v["duration"])-frames/FPS)>.001 or abs(float(v.get("start_time",0)))>.001:
        raise ValueError(f"Invalid frame timing: {path}")
    if abs(float(a.get("start_time",0)))>.05 or abs(float(a.get("duration",0))-frames/FPS)>.15:
        raise ValueError(f"Audio timing mismatch: {path}")
    signature=tuple(v.get(k) for k in ("codec_name","profile","level","width","height","pix_fmt","sample_aspect_ratio","field_order","color_range","color_space","color_transfer","color_primaries","extradata_hash"))
    return frames,signature

def stamp(ms,sep=","):
    h,r=divmod(ms,3600000); m,r=divmod(r,60000); s,f=divmod(r,1000)
    return f"{h:02d}:{m:02d}:{s:02d}{sep}{f:03d}"

def parse_stamp(value):
    match=re.fullmatch(r"(\d{2,}):([0-5]\d):([0-5]\d),(\d{3})",value)
    if not match: raise ValueError("Invalid SRT timestamp: "+value)
    h,m,s,ms=map(int,match.groups())
    return ((h*60+m)*60+s)*1000+ms

def read_srt(path,duration_ms,offset_ms):
    raw=path.read_text(encoding="utf-8-sig").strip()
    result=[]; last=0
    for block in re.split(r"\n\s*\n",raw) if raw else []:
        lines=block.splitlines()
        if len(lines)<3 or not lines[0].isdigit() or " --> " not in lines[1]:
            raise ValueError(f"Invalid ORPHEUS SRT cue: {path}")
        a,b=map(parse_stamp,lines[1].split(" --> "))
        if a<last or b<=a or b>duration_ms+1: raise ValueError(f"Subtitle outside chapter: {path}")
        result.append((a+offset_ms,min(b,duration_ms)+offset_ms,"\n".join(lines[2:])))
        last=b
    return result

def metadata_escape(s):
    return "".join("\\"+c if c in "\\=;#" else c for c in s)

def ms(frames):
    return (frames*1000+FPS//2)//FPS

def assemble(manifest,out):
    manifest=Path(manifest).resolve(); out=Path(out).resolve()
    chapters=json.loads(manifest.read_text(encoding="utf-8"))["chapters"]
    if not isinstance(chapters,list) or not 1<=len(chapters)<=100:
        raise ValueError("Expected 1-100 chapters")
    if out.exists(): raise ValueError("Output directory already exists: "+str(out))
    specs=[]; cues=[]; total=0; ids=set(); signature=None
    for c in chapters:
        cid,title=c["id"],c["title"]
        if not isinstance(cid,str) or not re.fullmatch(r"[A-Za-z0-9_-]+",cid) or cid in ids:
            raise ValueError("Invalid or duplicate chapter ID")
        if not isinstance(title,str) or not title.strip() or re.search(r"[\r\n\x00-\x1f]",title):
            raise ValueError("Invalid chapter title")
        ids.add(cid)
        video=(manifest.parent/c["video"]).resolve(strict=True)
        sub=(manifest.parent/c["srt"]).resolve(strict=True)
        if not video.is_file() or video.suffix.lower()!=".mp4" or not sub.is_file(): raise ValueError("Invalid local input")
        frames,sig=inspect(video)
        if signature is not None and signature!=sig: raise ValueError(f"Incompatible video encoding: {cid}; export chapters with identical settings")
        signature=sig
        cues.extend(read_srt(sub,ms(frames),ms(total)))
        specs.append({"id":cid,"title":title,"video":video,"startFrame":total,"endFrame":total+frames,"frames":frames})
        total+=frames
    if total>FPS*3600*4: raise ValueError("Assembly exceeds four hours")
    out.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".assembly-",dir=out.parent) as temp:
        root=Path(temp); result=root/"result"; result.mkdir()
        concat=["ffconcat version 1.0"]
        with (root/"audio.pcm").open("wb") as dest:
            for i,c in enumerate(specs):
                clip=root/f"video-{i:03d}.mp4"; audio=root/"chapter.pcm"
                ff("-i",c["video"],"-map","0:v:0","-c:v","copy","-an","-map_metadata","-1","-map_chapters","-1","-video_track_timescale","90000",clip)
                concat.extend([f"file '{clip.name}'",f"duration {c['frames']/FPS:.9f}"])
                samples=c["frames"]*SAMPLES_PER_FRAME
                ff("-i",c["video"],"-map","0:a:0","-vn","-af",f"aresample={RATE},apad,atrim=end_sample={samples}","-ar",RATE,"-ac",2,"-f","s16le",audio)
                if audio.stat().st_size!=samples*4: raise ValueError("PCM sample count mismatch")
                with audio.open("rb") as src: shutil.copyfileobj(src,dest)
                audio.unlink()
        (root/"videos.txt").write_text("\n".join(concat)+"\n",encoding="utf-8")
        meta=[";FFMETADATA1"]
        for c in specs:
            meta.extend(["[CHAPTER]","TIMEBASE=1/30",f"START={c['startFrame']}",f"END={c['endFrame']}","title="+metadata_escape(c["title"])])
        (root/"chapters.ffmeta").write_text("\n".join(meta)+"\n",encoding="utf-8")
        movie=result/"assembled.mp4"
        ff("-f","concat","-safe","1","-i",root/"videos.txt","-f","s16le","-ar",RATE,"-ac","2","-i",root/"audio.pcm","-f","ffmetadata","-i",root/"chapters.ffmeta","-map","0:v:0","-map","1:a:0","-map_metadata","2","-map_chapters","2","-c:v","copy","-c:a","aac","-b:a","192k","-video_track_timescale","90000","-movflags","+faststart",movie)
        actual,_=inspect(movie)
        if actual!=total: raise ValueError(f"Output frame count {actual} != {total}")
        ff("-i",movie,"-map","0:v:0","-map","0:a:0","-f","null","-")
        output_probe=probe(movie)
        marks=output_probe["chapters"]
        if len(marks)!=len(specs): raise ValueError("Chapter count mismatch")
        for mark,c in zip(marks,specs):
            if abs(float(mark["start_time"])-c["startFrame"]/FPS)>.002 or abs(float(mark["end_time"])-c["endFrame"]/FPS)>.002 or mark.get("tags",{}).get("title")!=c["title"]:
                raise ValueError("Chapter metadata mismatch")
        (result/"assembled.srt").write_text("\n\n".join(f"{i+1}\n{stamp(a)} --> {stamp(b)}\n{t}" for i,(a,b,t) in enumerate(cues))+"\n",encoding="utf-8")
        def escaped(t): return t.replace("&","&amp;").replace("<","&lt;").replace(">","&gt;")
        (result/"assembled.vtt").write_text("WEBVTT\n\n"+"\n\n".join(f"{stamp(a,'.')} --> {stamp(b,'.')}\n{escaped(t)}" for a,b,t in cues)+"\n",encoding="utf-8")
        (result/"chapters.txt").write_text("\n".join(stamp(c["startFrame"]//FPS*1000).split(",")[0]+" "+c["title"] for c in specs)+"\n",encoding="utf-8")
        report={"videoMode":"stream-copy","audioMode":"sample-aligned AAC","fps":FPS,"frames":total,"durationSeconds":total/FPS,"subtitleCues":len(cues),"chapters":[{k:v for k,v in c.items() if k!="video"} for c in specs]}
        (result/"assembly-report.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
        result.rename(out)
    return report

if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("manifest");p.add_argument("--out",default="out/assembly")
    args=p.parse_args()
    print(json.dumps(assemble(args.manifest,args.out),ensure_ascii=False,indent=2))
