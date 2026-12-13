"""Episode-specific compositor for the ORPHEUS layer subset compiled by timing.mjs."""
from art import Image,ImageDraw,font,G,Y,I,W,R,Path,math,json,functools,subprocess,os
from PIL import ImageOps
from concurrent.futures import ProcessPoolExecutor
import sys
T=json.load(open('out/stage-timeline.json'))
S=json.load(open('out/timeline.json'))['scenes']
table=json.load(open('out/exposure.json'))
caps=sorted((l for l in T['layers'] if 'captionLines' in l),key=lambda x:x['speechRef'])
Path('out/conform').mkdir(exist_ok=True);Path('out/frames').mkdir(exist_ok=True)
@functools.lru_cache(16)
def raw(p):
 return Image.open(p).convert('RGBA' if 'generated/cast' in p or not p.endswith(('light.png','dim.png','night.png','blue.png','panic.png','burst.png','sting.png')) else 'RGB')
@functools.lru_cache(22)
def scaled(p,w,h,flip):
 v=raw(p)
 if flip:v=ImageOps.mirror(v)
 if v.size!=(w,h):
  if 'cast' in p:
   v=v.crop((0,0,v.width,min(v.height,math.ceil(v.height*(1180+max(0,(h-2040)*.25))/h))))
   v=v.resize((w,round(v.height*h/raw(p).height)),Image.Resampling.BICUBIC)
  else:v=v.resize((w,h),Image.Resampling.BILINEAR)
 return v
def printat(d,xy,s,f,c,stroke=0,edge=None):
 a,b,w,h=f.getbbox(s);x,y=xy
 d.text((round(x-(w+a)/2),round(y-(h+b)/2)),s,font=f,fill=c,stroke_width=stroke,stroke_fill=edge)
@functools.lru_cache(16)
def caption(i):
 l=caps[i];rows=[''.join(g['text'] for g in row).strip()for row in l['captionLines']]
 assert ''.join(rows).replace('　','')==S[i]['text'].replace('　','')
 f=font(61);w=math.ceil(max(f.getlength(t) for t in rows))+81;h=l['height']
 assert w<=1770 and all(len(t)>0 for t in rows)
 p=Image.new('RGBA',(w+10,h+12));d=ImageDraw.Draw(p)
 d.rounded_rectangle((6,9,w+6,h+9),30,I)
 d.rounded_rectangle((0,0,w,h),30,'#fffdf6',l['borderColor'],8)
 for k,t in enumerate(rows):
  printat(d,(w/2,63+79*k),t,f,l['color'],1)
 return p,(960-w//2,l['y'])
@functools.lru_cache(8)
def tab(n,title):
 w=int(font(33).getlength(title))+164
 v=Image.new('RGBA',(w+8,62));d=ImageDraw.Draw(v)
 d.rounded_rectangle((0,0,w,60),14,I)
 d.rounded_rectangle((0,0,96,60),14,Y)
 printat(d,(48,29),str(n).zfill(2),font(33,'num'),I)
 printat(d,(w/2+47,29),title,font(33),W)
 return v
def frame(i,j):
 row=table[i][j];t=S[i];f=T['speech'][i]['from']+j
 for layer in row:
  kind,p=layer[:2]
  if kind=='path':
   if len(p)>1:d.line([tuple(a)for a in p],fill=R,width=10,joint='curve')
   continue
  x,y,w,h,op,flip,shape=layer[2:]
  if kind in ['solid','shape']:
   if shape=='ellipse':d.ellipse((x,y,x+w,y+h),p,I,4)
   else:d.rectangle((x,y,x+w-1,y+h-1),p)
   continue
  if kind=='portrait':
   p='generated/cast/'+p+'.png'
   y+=round(math.sin(f/14+(2 if p.startswith('generated/cast/b')else 0))*3)
  v=scaled('public/'+p,w,h,flip)
  if v.mode=='RGB':
   im=v.crop((-x,-y,1920-x,1080-y));d=ImageDraw.Draw(im);continue
  m=v.getchannel('A')
  if op!=255:m=m.point(lambda x:x*op//255)
  im.paste(v,(x,y),m)
 if t['cut'] not in ['title','rewind','close','end','solo','duo'] and i>0:
  a=tab(t['num'],t['chapter']);im.paste(a,((1880-a.width if t['speaker']=='a' and t['cut']!='duo' else 39),17),a)
 cap,pos=caption(i);im.paste(cap,pos,cap)
 if i==110 and len(table[i])-j<=39:
  n=math.ceil((len(table[i])-j)/13)
  d.ellipse((1675,321,1865,511),Y,I,8);printat(d,(1770,416),str(n),font(96,'num'),I)
 if i==153 and j>=len(table[i])-36:
  r=int(1200*min(1,(len(table[i])-j-8)/28)**1) if j<len(table[i])-8 else 0
  mask=Image.new('L',im.size);ImageDraw.Draw(mask).ellipse((960-r,480-r,960+r,480+r),255)
  bg=Image.new('RGB',im.size,I);bg.paste(im,mask=mask);im=bg
 return im
def preview(i):
 v=frame(i,len(table[i])//2);v.save('out/frames/%03d.jpg'%i,quality=92)
def block(b):
 dest=Path('out/conform/%03d.mp4'%b)
 indexes=range(b*5,min(b*5+5,len(S)))
 if dest.exists():return
 cmd=['ffmpeg','-v','error','-y','-f','rawvideo','-s','1920x1080','-pix_fmt','rgb24','-r','30','-i','-','-threads','2','-an','-c:v','libx264','-preset','veryfast','-crf','17','-vf','scale=out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g','90','-x264-params','scenecut=35','out/tmp%d.mp4'%b]
 proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
 for i in indexes:
  for j in range(len(table[i])):proc.stdin.write(frame(i,j).tobytes())
 proc.stdin.close();assert proc.wait()==0
 os.rename('out/tmp%d.mp4'%b,dest);print('OK',b,flush=True)
if __name__=='__main__':
 with ProcessPoolExecutor(4) as pool:
  if sys.argv[1]=='preview':list(pool.map(preview,range(len(S))))
  else:list(pool.map(block,range(math.ceil(len(S)/5))))
