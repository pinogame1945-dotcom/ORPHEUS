"""Retrieve completed chapter artifacts from this repository using the runner's token."""
import json,os,re,subprocess,sys
from pathlib import Path

def main():
    spec=json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    chapters=spec["chapters"]
    if not isinstance(chapters,list) or not 1<=len(chapters)<=100: raise ValueError("Invalid chapter count")
    root=Path("out/assembly-inputs");root.mkdir(parents=True,exist_ok=False)
    entries=[];ids=set()
    for c in chapters:
        cid=c["id"];run=str(c["runId"]);artifact=c["artifact"];video=c["video"];srt=c.get("srt","stage.srt")
        if not re.fullmatch(r"[A-Za-z0-9_-]+",cid) or cid in ids or not re.fullmatch(r"[0-9]+",run): raise ValueError("Invalid chapter/run")
        if not re.fullmatch(r"[A-Za-z0-9_.-]+",artifact): raise ValueError("Invalid artifact name")
        for name in (video,srt):
            if not re.fullmatch(r"[A-Za-z0-9_-][A-Za-z0-9_.-]*",name): raise ValueError("Use a simple artifact filename")
        ids.add(cid);dest=root/cid;dest.mkdir()
        subprocess.run(["gh","run","download",run,"--repo",os.environ["GITHUB_REPOSITORY"],"--name",artifact,"--dir",str(dest)],check=True)
        entry={"id":cid,"title":c["title"]}
        for key,name in (("video",video),("srt",srt)):
            found=[p for p in dest.rglob(name) if p.is_file() and p.resolve().is_relative_to(dest.resolve())]
            if len(found)!=1: raise ValueError(f"Expected exactly one {name} in {artifact}")
            entry[key]=found[0].relative_to(root).as_posix()
        entries.append(entry)
    (root/"manifest.json").write_text(json.dumps({"chapters":entries},ensure_ascii=False,indent=2),encoding="utf-8")

if __name__=="__main__":main()
