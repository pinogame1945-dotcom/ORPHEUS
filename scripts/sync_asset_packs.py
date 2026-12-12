"""Explicit, authenticated sync of ZIPs only, pinned to one private repository revision."""
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import quote

API="https://api.github.com/repos/pinogame1945-dotcom/ORPHEUS-ASSETS"
FOLDERS={"audio","backgrounds","characters","props","effects","documents"}
PATH=re.compile(r"(?:audio|backgrounds|characters|props|effects|documents)/[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*\.zip\Z")
LIMIT=100*1024**2

def get(url,token,output,raw=False):
    # Curl does not forward Authorization to another host on ordinary redirects.
    # Token is passed through stdin config, never shell args or output.
    if not re.fullmatch(r"[A-Za-z0-9_]+",token):raise ValueError("Invalid token format")
    config='header = "Authorization: Bearer '+token+'"\n'
    subprocess.run(["curl","--config","-","--fail","--silent","--show-error","--location","--proto","=https","--proto-redir","=https","--connect-timeout","15","--max-time","180","--max-filesize",str(LIMIT),"-H","Accept: "+("application/vnd.github.raw+json" if raw else "application/vnd.github+json"),"-H","X-GitHub-Api-Version: 2022-11-28","-o",str(output),url],input=config,text=True,check=True)

def main():
    token=os.environ.get("ORPHEUS_ASSETS_TOKEN")
    if not token:raise ValueError("Set read-only ORPHEUS_ASSETS_TOKEN")
    root=Path("assets-local/packs")
    root.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(dir=root) as tmp:
        t=Path(tmp); data=t/"response.json"
        get(API+"/branches/main",token,data)
        ref=json.loads(data.read_bytes())["commit"]["sha"]
        if not re.fullmatch(r"[0-9a-f]{40}",ref):raise ValueError("Invalid ref")
        get(API+"/git/trees/"+ref+"?recursive=1",token,data)
        tree=json.loads(data.read_bytes())
        if tree.get("truncated"):raise ValueError("Truncated private asset tree")
        entries=[e for e in tree["tree"] if e["type"]=="blob" and e["path"].split("/")[0] in FOLDERS and e["path"].lower().endswith(".zip")]
        if not entries or len(entries)>200:raise ValueError("Invalid pack count")
        if sum(e["size"] for e in entries)>1024**3:raise ValueError("Library too large")
        import hashlib
        for e in entries:
            name=e["path"]
            if not PATH.fullmatch(name) or not 0<e["size"]<=LIMIT:raise ValueError("Invalid remote pack")
            dest=t/name;dest.parent.mkdir(parents=True,exist_ok=True)
            get(API+"/contents/"+quote(name,safe="/")+"?ref="+ref,token,dest,True)
            b=dest.read_bytes()
            if len(b)!=e["size"] or hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()!=e["sha"]:raise ValueError("Remote pack digest mismatch")
        # No silent removal or replacement of an already synced archive.
        for e in entries:
            dest=root/e["path"]
            if dest.exists() and dest.read_bytes()!=(t/e["path"]).read_bytes():raise ValueError("Remote pack changed; use a new archive name")
        for e in entries:
            dest=root/e["path"];dest.parent.mkdir(parents=True,exist_ok=True)
            (t/e["path"]).replace(dest)
    print("Synced",len(entries),"packs from pinned revision",ref)
if __name__=="__main__":main()
