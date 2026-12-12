import json
from pathlib import Path
p=Path("assets-local/library-manifest.json")
m=json.loads(p.read_text())
if not any(a["id"]=="metan" for a in m["actors"]):
    m["actors"].append({"id":"metan","kind":"portrait","portrait":"b","speaker":"b"})
p.write_text(json.dumps(m,ensure_ascii=False,indent=2))
s=json.loads(Path("episodes/cyber-revolution-2026/chapter01-remake-full.json").read_text())
bg="bg-chapter-card-blue-wave-20261213"
if any(a["id"]==bg and a["kind"]=="background" for a in m["assets"]):
    for sc in s["scenes"]:
        if sc["id"] in ("chapter","next-chapter"): sc["background"]=bg
    print("Chapter card: registered background",bg)
else:
    print("WARNING: chapter background not yet registered; using simple dark fallback")
Path("out").mkdir(exist_ok=True)
Path("out/chapter01-remake-prepared.json").write_text(json.dumps(s,ensure_ascii=False,indent=2))
