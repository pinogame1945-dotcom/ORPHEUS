"""Download author-distributed ZIPs and export their saved PSD compositions.
Raw art is never committed or uploaded as a standalone artifact."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import tempfile
import zipfile
from psd_tools import PSDImage
from PIL import Image

SOURCES = {
    "a": {
        "name": "ずんだもん",
        "url": "https://tachie.net/w/42HbZ2d4sf/download",
        "page": "https://tachie.net/w/42HbZ2d4sf",
        "sha256": "c0c04b4764d9a04f1bbf90dda477133f546aa75bbf97e9a370e37863b5aad21f",
    },
    "b": {
        "name": "四国めたん",
        "url": "https://tachie.net/w/4R0KurbGBy/download",
        "page": "https://tachie.net/w/4R0KurbGBy",
        "sha256": "cfcb22ed5b1467cbaeec9b3951e2395b21e207fb06fac28aea6a47f39ef85a0f",
    },
}

def describe(group):
    return [{"name": layer.name, "visible": bool(layer.visible),
             "children": describe(layer) if layer.is_group() else []}
            for layer in group]

def prepare(speaker, source, workspace, output):
    archive = workspace / (speaker + ".zip")
    supplied = Path(os.environ.get("ORPHEUS_CAST_DIR", "assets-local")) / archive.name
    if supplied.is_file():
        archive.write_bytes(supplied.read_bytes())
    else:
        subprocess.run(["curl", "--fail", "--location", "--silent", "--show-error",
                        "--retry", "2", "--connect-timeout", "15", "--max-time", "120",
                        "--output", str(archive), source["url"]], check=True)
    data = archive.read_bytes()
    digest = hashlib.sha256(data).hexdigest()
    if digest != source["sha256"]:
        raise RuntimeError(f"{source['name']}: ZIP SHA-256 mismatch; downloaded file is not the pinned author archive")
    with zipfile.ZipFile(archive) as z:
        psds = [item for item in z.infolist() if item.filename.lower().endswith(".psd") and not item.is_dir()]
        if len(psds) != 1 or psds[0].file_size > 50_000_000:
            raise RuntimeError("Expected one bounded PSD")
        psd_path = workspace / (speaker + ".psd")
        psd_path.write_bytes(z.read(psds[0]))
    psd = PSDImage.open(psd_path)
    image = psd.composite().convert("RGBA")
    alpha = image.getchannel("A")
    bbox = alpha.getbbox()
    if bbox is None or alpha.getextrema()[0] == 255:
        raise RuntimeError("Portrait is empty or has no transparent background")
    image = image.crop(bbox)
    if min(image.size) < 100:
        raise RuntimeError("Portrait unexpectedly small")
    image.thumbnail((1000, 1400), Image.Resampling.LANCZOS)
    image.save(output / (speaker + ".png"))
    return {"name": source["name"], "page": source["page"], "sha256": digest,
            "size": list(image.size), "layers": describe(psd)}

def main():
    output = Path("public/generated/cast")
    output.mkdir(parents=True, exist_ok=True)
    Path("out").mkdir(exist_ok=True)
    report = {}
    with tempfile.TemporaryDirectory() as work:
        for speaker, source in SOURCES.items():
            report[speaker] = prepare(speaker, source, Path(work), output)
    Path("out/cast-report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print("Verified both author ZIPs and exported transparent PSD portraits.")

if __name__ == "__main__":
    main()
