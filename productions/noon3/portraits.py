"""Read ONLY the pinned user PSDs. Delegate acting and face selection to ORPHEUS."""
import io,struct,hashlib,zipfile,sys,json,glob
from pathlib import Path
from PIL import Image
sys.path.insert(0,'scripts')
from cast_acting import apply_state,requested_roles
class Layer(list): pass
def decode(raw):
 f=io.BytesIO(raw)
 def fmt(s):return struct.unpack('>'+s,f.read(struct.calcsize('>'+s)))
 def size():return fmt('I')[0]
 assert f.read(4)==b'8BPS'
 f.seek(12);_,h,w,depth,mode=fmt('HIIHH')
 assert (depth,mode)==(8,3)
 for _ in range(2):f.read(size())
 size();size()
 layers=[]
 for j in range(abs(fmt('h')[0])):
  l=Layer();layers.append(l)
  y,x,b,r,n=fmt('iiiiH');l.xy=x,y;l.wh=r-x,b-y
  l.ch=[fmt('hI') for _ in range(n)]
  sig,l.blend,l.opacity,clip,flags,_=fmt('4s4sBBBB');l.visible=not(flags&2)
  n=size();end=f.tell()+n
  f.read(size());f.read(size());p=f.tell();n=fmt('B')[0];l.name=f.read(n).decode('cp932','replace');f.seek(p+((n+4)//4)*4)
  l.kind=0
  while f.tell()+12<=end:
   sig,key,n=fmt('4s4sI');v=f.read(n)
   if key==b'luni':l.name=v[4:].decode('utf-16be').rstrip('\0')
   if key in [b'lsct',b'lsdk']:l.kind=int.from_bytes(v[:4],'big')
  f.seek(end)
 for l in layers:
  l.buf={k:f.read(n) for k,n in l.ch}
 root=Layer();stack=[root]
 for l in layers[::-1]:
  if l.kind==3:stack.pop();continue
  stack[-1].insert(0,l)
  if l.kind in [1,2]:stack.append(l)
 assert len(stack)==1
 root.size=w,h
 return root
def leaves(group):
 for l in group:
  if not l.visible:continue
  if l.kind:yield from leaves(l)
  elif min(l.wh)>0:
   if not hasattr(l,'img'):
    def band(k):
     data=l.buf[k];mode=int.from_bytes(data[:2],'big')
     assert mode in (0,1)
     return Image.frombytes('L',l.wh,data[2+2*l.wh[1]:],'packbits','L') if mode else Image.frombytes('L',l.wh,data[2:])
    l.img=Image.merge('RGBA',[band(k) for k in [0,1,2,-1]])
    if l.opacity!=255:l.img.putalpha(l.img.getchannel('A').point(lambda x:x*l.opacity/255))
   yield l
def run():
 dest=Path('public/generated/cast');dest.mkdir(parents=True,exist_ok=True)
 for a,p,sha in [('a','ずんだもん','c0c04b4764d9a04f1bbf90dda477133f546aa75bbf97e9a370e37863b5aad21f'),('b','四国めたん','cfcb22ed5b1467cbaeec9b3951e2395b21e207fb06fac28aea6a47f39ef85a0f')]:
  path=Path('cast/'+p+'立ち絵素材.zip')
  assert hashlib.sha256(path.read_bytes()).hexdigest()==sha
  z=zipfile.ZipFile(path);root=decode(z.read(next(n for n in z.namelist() if n.endswith('.psd'))))
  print(a,root.size,[(l.name,l.visible) for l in root],flush=True)
  roles=requested_roles(json.load(open('out/noon.json')),a)
  boxes=[]
  for emo,pose in roles:
   apply_state(root,a,emo,pose,'eyes','open')
   for l in leaves(root):
    x,y=l.xy;w,h=l.wh;boxes.append((x,y,x+w,y+h))
  crop=tuple(fn(v) for fn,v in zip([min,min,max,max],zip(*boxes)))
  print('crop',crop,roles,flush=True)
  for emo,pose in roles:
   hashes=set()
   for eyes in ['eyes','blink']:
    for mouth in ['closed','mid','open']:
     apply_state(root,a,emo,pose,eyes,mouth)
     im=Image.new('RGBA',root.size)
     for l in leaves(root):im.alpha_composite(l.img,l.xy)
     im=im.crop(crop);assert im.getchannel('A').getextrema()==(0,255)
     hashes.add(hashlib.sha1(im.tobytes()).digest())
     im.save(dest/('-'.join([a,emo,pose,eyes,mouth])+'.png'),compress_level=1)
   assert len(hashes)==6
if __name__=='__main__':run()
