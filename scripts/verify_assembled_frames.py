"""Verify decoded frame identity and preserve per-chapter credits for the actual assembly."""
import json, subprocess, sys, shutil
from pathlib import Path

def hashes(p):
    raw=subprocess.check_output(["ffmpeg","-nostdin","-v","error","-xerror","-i",str(p),"-map","0:v:0","-an","-f","framemd5","-"],text=True)
    return [line.rsplit(",",1)[-1].strip() for line in raw.splitlines() if line.strip() and not line.startswith("#")]

def main():
    manifest=Path(sys.argv[1]).resolve()
    out=Path(sys.argv[2]).resolve()
    chapters=json.loads(manifest.read_text(encoding="utf-8"))["chapters"]
    expected=[]
    results=[]
    for c in chapters:
        video=manifest.parent/c["video"]
        seq=hashes(video)
        expected.extend(seq)
        results.append({"id":c["id"],"decodedFrames":len(seq)})
        credits=list(video.parent.glob("stage-credits.json"))
        if len(credits)==1:
            shutil.copyfile(credits[0],out/(c["id"]+"-credits.json"))
    actual=hashes(out/"assembled.mp4")
    if not expected or actual!=expected:
        raise ValueError("Decoded video frame sequence mismatch")
    report=json.loads((out/"assembly-report.json").read_text(encoding="utf-8"))
    if len(actual)!=report["frames"]:
        raise ValueError("Frame report mismatch")
    (out/"frame-verification.json").write_text(json.dumps({"frameSequenceIdentical":True,"frames":len(actual),"chapters":results},indent=2)+"\n",encoding="utf-8")

if __name__=="__main__":
    main()
