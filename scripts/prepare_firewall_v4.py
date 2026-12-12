import json
from pathlib import Path
p=Path("assets-local/library-manifest.json")
m=json.loads(p.read_text())
if not any(a["id"]=="metan" for a in m["actors"]):
    m["actors"].append({"id":"metan","kind":"portrait","portrait":"b","speaker":"b"})
p.write_text(json.dumps(m,ensure_ascii=False,indent=2))
s=json.loads(Path("episodes/firewall-v4.json").read_text())
dur={a["id"]:a.get("duration",0) for a in m["assets"]}
for scene in s["scenes"]:
    for line in scene["dialogue"]:
        if "se" in line:
            a=line["se"]
            a["frames"]=max(1,min(24,int(dur[a["asset"]]*30)))
Path("out").mkdir(exist_ok=True)
Path("out/firewall-v4-prepared.json").write_text(json.dumps(s,ensure_ascii=False,indent=2))
