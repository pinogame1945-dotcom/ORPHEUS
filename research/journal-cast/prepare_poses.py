from pathlib import Path
from PIL import Image
import argparse,io,json,zipfile,hashlib
p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('out',type=Path);a=p.parse_args()
with zipfile.ZipFile(a.source) as z:
 m=json.loads(z.read('manifest.json'))
 assert set(m)=={'zundamon','metan'}
 expected={'manifest.json'}
 for actor,poses in m.items():
  assert set(poses)=={'happy','confused','surprised','angry','explain'}
  for pose,entry in poses.items():
   path=f'{actor}/{pose}/base.png'
   assert path==entry['path'] and entry['canvas']==[1122,1402] and abs(entry['offsetY'])<=10
   b=z.read(path);assert hashlib.sha256(b).hexdigest()==entry['sha256']
   im=Image.open(io.BytesIO(b));assert im.mode=='RGBA' and im.size==(1122,1402) and im.getchannel('A').getextrema()==(0,255)
   out=a.out/path;out.parent.mkdir(parents=True,exist_ok=True);out.write_bytes(b);expected.add(path)
 assert set(z.namelist())==expected and len(z.namelist())==11
print('Verified ten immutable pose PNGs.')
