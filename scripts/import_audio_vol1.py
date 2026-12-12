"""Import the user's exact volume 1 archive locally, never commit audio."""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path
import zipfile

EXPECTED = "4d47bb9138de0fefac599cb93707569eba4a8d60f3e5aec883312301233fd652"
IDS = {
 "BGM/01_なんでしょう？.mp3":"bgm-nandeshou",
 "BGM/02_かえるのピアノ.mp3":"bgm-kaeru",
 "BGM/03_ほんわかぷっぷー.mp3":"bgm-honwaka",
 "BGM/04_神隠しの真相.mp3":"bgm-kamikakushi",
 "BGM/05_野良猫は宇宙を目指した.mp3":"bgm-noraneko",
 "SE/01_和太鼓でドドン.mp3":"se-dodon",
 "SE/02_ピコッ.mp3":"se-piko",
 "SE/03_パッ.mp3":"se-pa",
 "SE/04_ニュースタイトル表示1.mp3":"se-news",
 "SE/05_金額表示.mp3":"se-price",
 "SE/06_シーン切り替え1.mp3":"se-cut",
 "SE/07_クイズ出題1.mp3":"se-quiz",
 "SE/08_クイズ正解1.mp3":"se-correct",
 "SE/09_クイズ不正解1.mp3":"se-wrong",
 "SE/10_ビシッとツッコミ1.mp3":"se-tsukkomi",
 "SE/11_チーン1.mp3":"se-chiin",
 "SE/12_ちゃんちゃん♪1.mp3":"se-ending",
}
def main():
 p=argparse.ArgumentParser()
 p.add_argument("archive",nargs="?",type=Path,default=Path("assets-local/audio/ORPHEUS-audio-vol1.zip"))
 p.add_argument("--manifest",type=Path,default=Path("assets/manifest.json"))
 args=p.parse_args()
 if hashlib.sha256(args.archive.read_bytes()).hexdigest()!=EXPECTED:
  raise ValueError("Unexpected audio archive SHA-256")
 base=json.loads(args.manifest.read_text(encoding="utf-8"))
 root=Path("public/generated/user-audio")
 local=Path("assets-local")
 with zipfile.ZipFile(args.archive) as z:
  names=z.namelist()
  if len(names)!=19 or set(names)!=set(IDS)|{"素材台帳.csv","利用メモ.txt"} or z.testzip():
   raise ValueError("Unexpected audio archive contents")
  rows=list(csv.DictReader(io.StringIO(z.read("素材台帳.csv").decode("utf-8-sig"))))
  if len(rows)!=17 or {r["ファイル"] for r in rows}!=set(IDS):
   raise ValueError("Unexpected audio registry")
  existing={a["id"] for a in base["assets"]}
  if existing & set(IDS.values()):raise ValueError("Duplicate audio ID")
  root.mkdir(parents=True,exist_ok=True)
  for r in rows:
   name=r["ファイル"];id=IDS[name];file=id+".mp3"
   (root/file).write_bytes(z.read(name))
   base["assets"].append({"id":id,"kind":"music" if name.startswith("BGM/") else "sfx","path":"generated/user-audio/"+file,"source":r["配布ページ"],"license":r["利用条件"],"credit":r["素材名"]+" / "+r["作曲者・配布元"],"duration":float(r["秒数"]),"usage":r["使いどころ（編集案）"]})
 local.mkdir(exist_ok=True)
 dest=local/"audio-manifest.json"
 dest.write_text(json.dumps(base,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
 print("Imported",len(IDS),"audio assets;",dest)
if __name__=="__main__":main()
