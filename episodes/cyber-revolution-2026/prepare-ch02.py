import json
from pathlib import Path
p=Path("assets-local/library-manifest.json")
m=json.loads(p.read_text())
if not any(a["id"]=="metan" for a in m["actors"]):
    m["actors"].append({"id":"metan","kind":"portrait","portrait":"b","speaker":"b"})
p.write_text(json.dumps(m,ensure_ascii=False,indent=2))
s=json.loads(Path("episodes/cyber-revolution-2026/chapter02.json").read_text())
Path("out").mkdir(exist_ok=True)
Path("out/chapter02-prepared.json").write_text(json.dumps(s,ensure_ascii=False,indent=2))
