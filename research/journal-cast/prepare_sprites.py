"""Compose immutable sprite states from exact RGBA replacement patches."""
from pathlib import Path
from PIL import Image
import argparse, io, json, zipfile
import numpy as np
def prepare(source,out):
 with zipfile.ZipFile(source) as z:
  manifest=json.loads(z.read('manifest.json'))
  assert set(manifest)=={'zundamon','metan'}
  for actor,entry in manifest.items():
   def read(path):
    im=Image.open(io.BytesIO(z.read(path)));assert im.mode=='RGBA';return im
   base=read(entry['base']);assert base.size==tuple(entry['canvas'])==(1122,1402)
   a=np.array(base);dest=out/actor;dest.mkdir(parents=True,exist_ok=True)
   assert set(entry['eyes'])=={'half','closed'}
   assert set(entry['mouth'])=={'small','mid','open'}
   assert max(v['y']+v['h'] for v in entry['eyes'].values())<=min(v['y'] for v in entry['mouth'].values())
   for eye in ('open','half','closed'):
    for mouth in ('closed','small','mid','open'):
     im=base.copy();changed=np.zeros(a.shape[:2],bool)
     for kind,state,neutral in [('eyes',eye,'open'),('mouth',mouth,'closed')]:
      if state==neutral:continue
      q=entry[kind][state];x,y,w,h=(q[k] for k in ('x','y','w','h'))
      assert x>=0 and y>=0 and x+w<=base.width and y+h<=base.height
      patch=read(q['path']);assert patch.size==(w,h)
      im.paste(patch,(x,y));changed[y:y+h,x:x+w]=True
     b=np.array(im)
     assert np.array_equal(a[:,:,3],b[:,:,3]),'alpha changed'
     assert np.array_equal(a[~changed],b[~changed]),'unexpected pixel change'
     im.save(dest/f'{eye}-{mouth}.png')
 print('Prepared 24 exact replacement sprites.')
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('out',type=Path);a=p.parse_args();prepare(a.source,a.out)
