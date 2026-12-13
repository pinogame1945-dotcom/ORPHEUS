"""Wait for the exact chapter render runs before downloading artifacts."""
import json, os, re, subprocess, sys, time
from pathlib import Path

def main():
    chapters=json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))["chapters"]
    if not isinstance(chapters,list) or not 1<=len(chapters)<=100:
        raise ValueError("Invalid chapter count")
    pending={}
    for c in chapters:
        run=str(c["runId"])
        sha=c.get("headSha")
        if not re.fullmatch(r"[0-9]+",run) or (sha is not None and not re.fullmatch(r"[0-9a-f]{40}",sha)):
            raise ValueError("Invalid run ID or SHA")
        if run in pending and pending[run]!=sha:
            raise ValueError("Conflicting expected SHA")
        pending[run]=sha
    deadline=time.monotonic()+75*60
    while pending:
        for run,sha in list(pending.items()):
            raw=subprocess.check_output(["gh","api","repos/"+os.environ["GITHUB_REPOSITORY"]+"/actions/runs/"+run],timeout=60)
            v=json.loads(raw)
            if str(v["id"])!=run or (sha is not None and v["head_sha"]!=sha):
                raise ValueError("Render identity mismatch: "+run)
            print(run,v["status"],v.get("conclusion"),flush=True)
            if v["status"]=="completed":
                if v["conclusion"]!="success":
                    raise RuntimeError("Chapter render unsuccessful: "+run)
                del pending[run]
        if pending:
            if time.monotonic()>=deadline:
                raise TimeoutError("Chapter renders did not complete")
            time.sleep(15)

if __name__=="__main__":
    main()
