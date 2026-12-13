from style import *
import numpy as np
def art(n,size):
 src=Img.open('assets/'+('day' if n<4 else 'inserts')+'.png');w,h=src.width//2,src.height//2;x=n%2*w;y=n//2%2*h
 return src.crop((x+3,y+3,x+w-3,y+h-3)).convert('RGB').resize(size,Img.Resampling.LANCZOS)
@cache(10)
def plate(n,tone,zoom):
 w=round(1920*zoom);h=round(1080*zoom)
 if n>=8:
  rng=random.Random(n)
  dark,bright=[('#0b262e','#14525b'),('#240f21','#9b1d33'),('#f59d21','#ffe755'),('#0b1b35','#244186'),('#522370','#e74474'),('#0e2028','#215b53')][n-8]
  from PIL.ImageColor import getrgb
  y,x=np.mgrid[-1:1:420j,-1:1:740j]
  a=np.clip(1-(x*x*.55+y*y*.48),0,1)[:,:,None]
  color=np.array(getrgb(bright))*a+np.array(getrgb(dark))*(1-a)
  im=Img.fromarray(color.astype('uint8')).resize((w,h));d=Draw.Draw(im,'RGBA')
  if n in [8,11,13]:
   for k in range(0,w,65):d.line((k,0,k,h),(214,255,245,22),2)
   for k in range(0,h,65):d.line((0,k,w,k),(214,255,245,22),2)
   for k in range(0,h,260):
    for z in range(0,w,260):
     d.line((z-7,k,z+7,k),(208,248,255,58),2);d.line((z,k-7,z,k+7),(208,248,255,58),2)
   for k in range(5):d.arc((w/2-440-95*k,h/2-440-95*k,w/2+440+95*k,h/2+440+95*k),-30+37*k,200+37*k,(139,222,234,27),3)
  elif n==9:
   for y in range(0,h,7):d.line((0,y,w,y),(6,2,23,54),2)
   for j in range(140):
    x=rng.randint(0,w);y=rng.randrange(h);d.rectangle((x,y,x+rng.randint(6,190),y+rng.randint(1,6)),(255,104,78,44))
  else:
   for k in range(32):
    aa=k*pi/16
    d.polygon([(w/2+cos(u)*r,h*.43+sin(u)*r) for u,r in [(aa,150),(aa+.09,1680),(aa+.166,1680)]],(255,249,209,67))
   for y in range(0,h,17):
    for x in range(0, w,17):
     if abs(x-w/2)>500:dot(d,x,y,3,(26,17,75,26))
  return im
 im=art(n,(w,h))
 if tone=='cold':im=Img.blend(im,Img.new('RGB',im.size,'#09162d'),.55)
 if tone=='blur':im=im.filter(ImageFilter.GaussianBlur(8))
 if tone=='suspense':im=Img.blend(im.filter(ImageFilter.GaussianBlur(6)),Img.new('RGB',im.size,'#2c0621'),.51)
 return im
def view(n,i,j,u,tone='',zoom=1.09):
 v=plate(n,tone,zoom)
 x=round((v.width-1920)*(.12+.76*(u if i%2 else 1-u)));y=round((v.height-1080)*(.26+.36*u))
 if zoom==1:x=y=0
 return v.crop((x,y,x+1920,y+1080))
@cache(36)
def cell(key,h):
 a=Img.open('public/generated/cast/'+key+'.png')
 w=round(a.width*h/a.height);ch=min(a.height,math.ceil(a.height*(1230+max(0,h-2150)*.28)/h))
 if key[0]=='a':a=ImageOps.mirror(a)
 a=a.crop((0,0,a.width,ch)).resize((w,round(ch*h/a.height)),Img.Resampling.BICUBIC)
 return a,a.getchannel('A')
def actor(im,i,j,who,x,y,h,enter=0):
 key,bx,by=A[i][j][who];z=1 if not who else -1;active=S[i]['speaker']=='ab'[who]
 if i in (19,64,80,83,85,123,148,159,194) and active:key=key.replace('blink','eyes')
 if not active and i in (1,20,39,80,84,123,148,163,165,171,193) and j>10:key=key.replace('eyes','blink')
 a,mask=cell(key,h)
 phase=(S[i]['start']+j)*.047+who*1.9
 x+=bx+round(5*sin(phase))+round(enter*(1-smooth(j/10)))
 y+=by+round(5*cos(phase*.83))-(round(11*sin(pi*j/14)) if active and j<14 else 0)
 im.paste(a,(round(x-a.width*.5),round(y)),mask)
def burst(im,i,j,light=W):
 d=Draw.Draw(im);rng=random.Random(i*421+j//4)
 for k in range(82):
  a=rng.random()*pi*2;r=rng.uniform(.72,1.2)
  d.polygon([(960+1050*cos(b)*w,470+560*sin(b)*w) for b,w in [(a,r),(a-.012,1.85),(a+.01,1.85)]],light)
def dust(im,j):
 d=Draw.Draw(im,'RGBA')
 for k in range(22):
  x=(k*529+j*.57)%1920;y=(k*k*171-j*.58)%890
  dot(d,x,y,2+k%5,(255,254,200,int(76+60*math.cos(j/17+k))))
def clock(im,t,small=False):
 d=Draw.Draw(im)
 if small:
  box(d,212,77,333,86,I,42);icon(im,97,77,'clock',57,Y);txt(im,239,75,t,48,W,kind='num')
 else:
  dot(d,960,420,289,I,W,9);dot(d,960,420,266,I,Y,7)
  for k in range(60):
   a=k*pi/30;r=225 if k%5==0 else 245
   d.line((960+r*sin(a),420-r*cos(a),960+255*sin(a),420-255*cos(a)),Y,7 if k%5==0 else 3)
  txt(im,960,423,t,131,W,kind='num');tag(im,960,682,'配達の約束',48)
@cache(12)
def paper(t,c,angle):
 return makepaper(t,c,angle)
def card(im,x,y,t,c=Y,angle=0):
 center(im,paper(t,c,angle),x,y)
def makepaper(t,c,angle):
 z=Img.new('RGBA',(754,508));d=Draw.Draw(z)
 d.rectangle((26,23,752,506),I);d.rectangle((5,5,733,487),c);d.polygon([(733,487),(733,407),(653,487)],'#ec972b')
 for n in range(3):d.line((55,187+112*n,670,187+112*n),'#d29435',3)
 box(d,365,28,244,43,'#f7f1d2',3)
 for k,st in enumerate(t.split('|')):txt(z,369,129+111*k,st,74 if k!=1 else 89,I,kind='serif',mw=630)
 if angle:z=z.rotate(angle,resample=Img.Resampling.BILINEAR,expand=True)
 return z
def courier(im,u):
 d=Draw.Draw(im)
 for i in range(6):
  x=(i*426-u*1800)%2580-360
  box(d,x,580,180,135,'#48888a',3);d.polygon([(x-120,519),(x,415),(x+120,519)],'#75ae9f')
  box(d,x,607,47,79,I,0)
 d.rectangle((0,646,1920,828),I)
 for x in range(-280,2060,260):d.rectangle((x-int(u*4800)%260,742,x+114-int(u*4800)%260,753),W)
 x=round(240+1460*smooth(u));y=563+round(4*sin(59*u))
 for k in range(4):d.line((x-350-35*k,y-75+31*k,x-210,y-75+31*k),W,7)
 box(d,x+111,y-5,170,140,Y,26);box(d,x+119,y-29,88,52,I,10)
 box(d,x-60,y-45,284,216,W,17,I,8)
 txt(im,x-60,y-45,'ずんだ餅',54,I)
 for p in [-109,119]:
  dot(d,x+p,y+70,56,J);dot(d,x+p,y+70,33,W)
  d.line((x+p,y+70,x+p+27*cos(u*50),y+70+27*sin(u*50)),I,7)
