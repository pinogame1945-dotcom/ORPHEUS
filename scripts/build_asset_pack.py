"""Create a version-1 pack from explicitly prepared assets and metadata."""
import argparse
import json
import zipfile
from pathlib import Path
from import_asset_packs import FILE, ID, require, sha, read_pack
import tempfile

def main():
    p=argparse.ArgumentParser()
    p.add_argument("metadata",type=Path)
    p.add_argument("output",type=Path)
    a=p.parse_args()
    doc=json.loads(a.metadata.read_text(encoding="utf-8"))
    require(not a.output.exists(),"Output already exists")
    with tempfile.TemporaryDirectory() as tmp:
        test=Path(tmp)
        archive=test/"pack.zip"
        with zipfile.ZipFile(archive,"w",compression=zipfile.ZIP_DEFLATED) as z:
            for item in doc["assets"]:
                path=item["file"]
                require(isinstance(path,str) and FILE.fullmatch(path),"Invalid prepared filename")
                src=a.metadata.parent/path
                require(src.is_file() and not src.is_symlink(),"Missing prepared file")
                data=src.read_bytes()
                item["sha256"]=sha(data)
                z.writestr(path,data)
            z.writestr("pack.json",json.dumps(doc,ensure_ascii=False,indent=2))
        read_pack(archive,test,set(),set())
        a.output.parent.mkdir(parents=True,exist_ok=True)
        a.output.write_bytes(archive.read_bytes())
    print("Validated pack:",a.output)
if __name__=="__main__":main()
