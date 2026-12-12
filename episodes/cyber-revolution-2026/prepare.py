import json
from pathlib import Path
p=Path("assets-local/library-manifest.json")
m=json.loads(p.read_text())
if not any(a["id"]=="metan" for a in m["actors"]):
    m["actors"].append({"id":"metan","kind":"portrait","portrait":"b","speaker":"b"})
p.write_text(json.dumps(m,ensure_ascii=False,indent=2))
