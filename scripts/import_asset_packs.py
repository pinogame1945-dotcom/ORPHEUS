"""Validate and import versioned asset packs; original files never enter git."""
import argparse
import csv
import hashlib
import html
import io
import json
import math
import re
import stat
import subprocess
import tempfile
import zipfile
from pathlib import Path
from import_audio_vol1 import EXPECTED, IDS

ID = re.compile(r"[A-Za-z][A-Za-z0-9_-]{0,63}\Z")
FILE = re.compile(r"files/[A-Za-z0-9_-]+\.(?:png|jpg|jpeg|webp|mp3|wav|ogg|mp4|webm|gif)\Z")
KINDS = {"background", "character", "prop", "evidence", "image", "music", "sfx", "video", "gif"}
AUDIO = {"music", "sfx"}
MAX_FILE = 64 * 1024**2
MAX_TOTAL = 256 * 1024**2
MAX_ENTRIES = 501

def require(ok, msg):
    if not ok:
        raise ValueError(msg)

def sha(data):
    return hashlib.sha256(data).hexdigest()

def json_unique(data):
    def pairs(items):
        out = {}
        for k, v in items:
            require(k not in out, "Duplicate JSON key")
            out[k] = v
        return out
    return json.loads(data, object_pairs_hook=pairs)

def archive_entries(z):
    items = z.infolist()
    require(0 < len(items) <= MAX_ENTRIES, "Invalid ZIP entry count")
    names = set()
    total = 0
    for item in items:
        n = item.filename
        require(n == item.orig_filename and n not in names and not item.is_dir(), "Invalid or duplicate ZIP entry")
        require(not n.startswith("/") and "\\" not in n and all(p not in ("", ".", "..") for p in n.split("/")), "Unsafe ZIP path")
        mode = stat.S_IFMT(item.external_attr >> 16)
        require(mode in (0, stat.S_IFREG) and not item.flag_bits & 1, "Unsupported ZIP entry")
        require(item.file_size <= MAX_FILE, "ZIP entry too large")
        total += item.file_size
        require(total <= MAX_TOTAL, "ZIP expansion too large")
        names.add(n)
    return names

def legacy_pack(z, archive):
    require(sha(archive.read_bytes()) == EXPECTED, "Unexpected vol1 archive digest")
    require(set(z.namelist()) == set(IDS) | {"素材台帳.csv", "利用メモ.txt"}, "Unexpected vol1 files")
    rows = list(csv.DictReader(io.StringIO(z.read("素材台帳.csv").decode("utf-8-sig"))))
    require(len(rows) == len(IDS) and {r["ファイル"] for r in rows} == set(IDS), "Invalid vol1 registry")
    assets = []
    for r in rows:
        n = r["ファイル"]
        assets.append(dict(id=IDS[n], file=n, sha256=sha(z.read(n)), kind="music" if n.startswith("BGM/") else "sfx",
            name=r["素材名"], source=r["配布ページ"], license=r["利用条件"], credit=r["素材名"]+" / "+r["作曲者・配布元"],
            tags=[r["作曲者・配布元"], "BGM" if n.startswith("BGM/") else "効果音"],
            description=r["使いどころ（編集案）"], usage=r["使いどころ（編集案）"], edition=r["収録版"]))
    return dict(version=1, packId="audio-vol1", revision=1, assets=assets)

def probe(path, kind):
    args = ["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)]
    info = json.loads(subprocess.check_output(args, timeout=30))
    streams = info["streams"]
    if kind in AUDIO:
        a = next((s for s in streams if s["codec_type"] == "audio"), None)
        require(a is not None and len([s for s in streams if s["codec_type"] == "audio"]) == 1, "Invalid audio media")
        duration = float(a.get("duration") or info["format"]["duration"])
        require(math.isfinite(duration) and 0 < duration <= 3600, "Invalid audio duration")
        p = subprocess.run(["ffmpeg","-nostdin","-v","info","-xerror","-i",str(path),"-map","0:a:0","-af","volumedetect","-f","null","-"], capture_output=True, text=True, timeout=90, check=True)
        levels = {}
        for label in ("mean_volume", "max_volume"):
            m = re.search(label + r": (-?[0-9.]+) dB", p.stderr)
            levels[label+"Db"] = float(m.group(1)) if m else None
        return dict(duration=round(duration,3), **levels)
    v = next((s for s in streams if s["codec_type"] == "video"), None)
    if kind in ("video", "gif"):
        require(v is not None and (v.get("codec_name") == "gif" if kind == "gif" else v.get("codec_name") in ("h264","hevc","vp8","vp9","av1","mpeg4")), "Invalid video format")
        duration = float(v.get("duration") or info["format"]["duration"])
        w,h=v["width"],v["height"]
        require(math.isfinite(duration) and 0 < duration <= 3600 and 0 < w <= 8192 and 0 < h <= 8192 and w*h <= 32_000_000, "Invalid media duration/dimensions")
        subprocess.run(["ffmpeg","-nostdin","-v","error","-xerror","-i",str(path),"-map","0:v:0","-frames:v","1","-f","null","-"], timeout=30, check=True)
        return dict(width=w,height=h,duration=duration,hasAudio=any(s["codec_type"]=="audio" for s in streams),pixelFormat=v.get("pix_fmt","unknown"))
    require(v is not None and v.get("codec_name") in ("png","mjpeg","webp"), "Invalid image format")
    w,h=v["width"],v["height"]
    require(0 < w <= 8192 and 0 < h <= 8192 and w*h <= 32_000_000, "Invalid image dimensions")
    subprocess.run(["ffmpeg","-nostdin","-v","error","-xerror","-i",str(path),"-frames:v","1","-f","null","-"], timeout=30, check=True)
    return dict(width=w,height=h,pixelFormat=v.get("pix_fmt","unknown"))

def read_pack(archive, staging, seen_assets, seen_packs):
    require(archive.stat().st_size <= MAX_TOTAL, "Archive too large")
    with zipfile.ZipFile(archive) as z:
        names = archive_entries(z)
        legacy = "pack.json" not in names
        p = legacy_pack(z, archive) if legacy else json_unique(z.read("pack.json"))
        require(isinstance(p,dict) and p.get("version")==1 and isinstance(p.get("packId"),str) and ID.fullmatch(p["packId"]) and type(p.get("revision")) is int and p["revision"]>=1, "Invalid pack metadata")
        pid = p["packId"]
        require(pid not in seen_packs, "Duplicate pack ID "+pid)
        entries = p.get("assets")
        require(isinstance(entries,list) and 0<len(entries)<=500, "Invalid pack assets")
        expected = set() if legacy else {"pack.json"}
        out=[]
        for a in entries:
            require(isinstance(a,dict) and isinstance(a.get("id"),str) and ID.fullmatch(a["id"]), "Invalid asset ID")
            aid = a["id"]
            require(aid not in seen_assets, "Duplicate asset ID "+aid)
            require(a.get("kind") in KINDS, "Invalid asset kind")
            n=a.get("file")
            require(isinstance(n,str) and n in names and n not in expected and (legacy or FILE.fullmatch(n)), "Invalid asset file")
            expected.add(n)
            ext=Path(n).suffix.lower()
            require(ext in ({".mp3",".wav",".ogg"} if a["kind"] in AUDIO else {".mp4",".webm"} if a["kind"]=="video" else {".gif"} if a["kind"]=="gif" else {".png",".jpg",".jpeg",".webp"}), "Asset extension mismatch")
            for k in ("name","source","license","credit","description"):
                require(isinstance(a.get(k),str) and bool(a[k].strip()) and len(a[k])<=2000, "Missing asset "+k)
            require(isinstance(a.get("tags"),list) and len(a["tags"])<=50 and all(isinstance(t,str) and 0<len(t)<=100 for t in a["tags"]), "Invalid tags")
            data=z.read(n)
            digest=sha(data)
            require(digest==a.get("sha256"), "Asset digest mismatch "+aid)
            dest=staging/(aid+ext)
            dest.write_bytes(data)
            measured=probe(dest,a["kind"])
            record={k:a[k] for k in ("id","kind","name","source","license","credit","description","tags","sha256")}
            for k in ("usage","edition","original","placement","provider","sourceAssetKey"):
                if k in a:record[k]=a[k]
            record.update(measured,path="generated/asset-packs/"+aid+ext,packId=pid,revision=p["revision"])
            out.append(record)
            seen_assets.add(aid)
        require(legacy or names==expected,"Unlisted ZIP entries")
        seen_packs.add(pid)
        return out, dict(id=pid,revision=p["revision"],archiveSha256=sha(archive.read_bytes()),count=len(out))

def catalog_html(records):
    esc=lambda v:html.escape(str(v), quote=True)
    parts=["<!doctype html><meta charset=utf-8><title>ORPHEUS asset catalog</title><style>body{font:16px sans-serif;margin:2rem;color:#222}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1rem}article{border:1px solid #ccc;padding:12px}img{width:100%;height:150px;object-fit:contain;background:#eee}audio{width:100%}small{overflow-wrap:anywhere}</style><h1>ORPHEUS 素材カタログ</h1><main>"]
    for a in records:
        src=esc("../public/"+a["path"])
        media=f'<audio controls preload="none" src="{src}"></audio>' if a["kind"] in AUDIO else f'<video controls muted preload="metadata" width="100%" src="{src}"></video>' if a["kind"]=="video" else f'<img loading="lazy" src="{src}">'
        parts.append(f'<article>{media}<h3>{esc(a["name"])}</h3><code>{esc(a["id"])}</code><p>{esc(a["description"])}</p><small>{esc(" / ".join(a["tags"]))}<br>{esc(a["credit"])}<br>{esc(a["license"])}</small></article>')
    return "".join(parts)+"</main>"

def import_packs(archives, root=Path(".")):
    base=json_unique((root/"assets/manifest.json").read_bytes())
    seen={a["id"] for a in base["assets"]}
    packs=set()
    local=root/"assets-local"
    local.mkdir(parents=True,exist_ok=True)
    target=root/"public/generated/asset-packs"
    target.mkdir(parents=True,exist_ok=True)
    previous=local/"asset-catalog.json"
    prior={a["id"]:a for a in json_unique(previous.read_bytes())["assets"]} if previous.exists() else {}
    with tempfile.TemporaryDirectory(prefix="asset-stage-",dir=local) as tmp:
        staging=Path(tmp)
        records,meta=[],[]
        for archive in sorted(map(Path,archives)):
            a,p=read_pack(archive,staging,seen,packs)
            records.extend(a);meta.append(p)
        for a in records:
            if a["id"] in prior:
                old=prior[a["id"]]
                require(old["sha256"]==a["sha256"] and old["kind"]==a["kind"],"Existing asset ID cannot change content; use a new ID")
            file=Path(a["path"]).name
            dest=target/file
            require(not dest.exists() or sha(dest.read_bytes())==a["sha256"],"Existing asset file differs")
        require(set(prior).issubset({a["id"] for a in records}),"Missing previously imported pack; import the full library")
        for a in records:
            f=Path(a["path"]).name
            (staging/f).replace(target/f)
        base["assets"].extend(records)
        for name,data in [("library-manifest.json",base),("asset-catalog.json",dict(version=1,packs=meta,assets=records))]:
            dest=local/name
            temp=dest.with_suffix(".tmp")
            temp.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
            temp.replace(dest)
        (local/"asset-catalog.html").write_text(catalog_html(records),encoding="utf-8")
    return records

def main():
    p=argparse.ArgumentParser()
    p.add_argument("archives",nargs="*",type=Path)
    args=p.parse_args()
    archives=args.archives or sorted(Path("assets-local/packs").rglob("*.zip"))
    require(bool(archives),"No asset packs found")
    records=import_packs(archives)
    print("Imported",len(records),"assets. Catalog: assets-local/asset-catalog.json")
if __name__=="__main__":
    main()
