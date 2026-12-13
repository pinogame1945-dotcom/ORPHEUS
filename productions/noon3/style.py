from PIL import Image as Img, ImageDraw as Draw,ImageFont,ImageFilter,ImageOps
from pathlib import Path
import os,json,sys,math,random,subprocess,functools
from math import sin,cos,pi
cache=functools.lru_cache
def load(k):return json.load(open('out/'+k+'.json'))
S=load('timed')['speech'];A=load('acting');motion=load('anim')
I='#102332';J='#091623';G='#35e9b2';W='#fffbed';Y='#ffda40';R='#ff5350';B='#53ceff';P='#ff8dc7';L='#abed46'
def clamp(t):return min(1,max(0,t))
def pop(t):return motion['spring'][max(0,min(24,int(t)))]
def smooth(t):t=clamp(t);return t*t*(3-2*t)
@cache(90)
def ft(size,kind='jp'):
 return ImageFont.truetype('/usr/share/fonts/'+('truetype/dejavu/DejaVuSansCondensed-Bold.ttf' if kind=='num' else 'opentype/noto/Noto'+('Serif' if kind=='serif' else 'Sans')+'CJK-Bold.ttc'),size,index=0)
def paste(im,o,x,y):
 if o.mode=='RGBA':im.paste(o,(round(x),round(y)),o)
 else:im.paste(o,(round(x),round(y)))
def center(im,o,x,y):paste(im,o,x-o.width/2,y-o.height/2)
@cache(430)
def label(s,z,c=W,stroke=0,edge=I,kind='jp',maxw=1770):
 f=ft(z,kind);a,b,r,h=f.getbbox(s);pad=stroke+4
 v=Img.new('RGBA',(r-a+2*pad,h-b+2*pad))
 Draw.Draw(v).text((pad-a,pad-b),s,font=f,fill=c,stroke_width=stroke,stroke_fill=edge)
 if v.width>maxw:v=v.resize((maxw,int(maxw*v.height/v.width)),Img.Resampling.LANCZOS)
 return v
def txt(im,x,y,s,z,c=W,stroke=0,edge=I,kind='jp',mw=1770,sc=1,ang=0):
 if sc<=.04:return
 v=label(s,z,c,stroke,edge,kind,mw)
 if sc!=1:v=v.resize((max(1,round(v.width*sc)),max(1,round(v.height*sc))),Img.Resampling.BILINEAR)
 if ang:v=v.rotate(ang,expand=True,resample=Img.Resampling.BILINEAR)
 center(im,v,x,y)
@cache(60)
def emblem(name,z,color):
 p='public/ascension-icons/'+name+'-ink.svg'
 b=subprocess.check_output(['ffmpeg','-loglevel','error','-width',str(z),'-height',str(z),'-i',p,'-frames:v','1','-pix_fmt','rgba','-vcodec','png','-f','image2pipe','-'])
 import io
 mask=Img.open(io.BytesIO(b)).getchannel('A')
 v=Img.new('RGBA',mask.size,color);v.putalpha(mask);return v
def icon(im,x,y,name,z=120,col=I):center(im,emblem(name,z,col),x,y)
def tag(im,x,y,s,z=44,bg=Y,c=I,ang=0):
 v=label(s,z,c);w,h=v.width+54,v.height+29;k=Img.new('RGBA',(w,h))
 Draw.Draw(k).rounded_rectangle((0,0,w-1,h-1),12,bg);center(k,v,w/2,h/2)
 if ang:k=k.rotate(ang,expand=True,resample=Img.Resampling.BICUBIC)
 center(im,k,x,y)
def dot(d,x,y,r,c,ed=None,sw=1):d.ellipse((x-r,y-r,x+r,y+r),c,ed,sw)
def box(d,x,y,w,h,c=W,r=22,ed=None,sw=1):d.rounded_rectangle((x-w/2,y-h/2,x+w/2,y+h/2),r,c,ed,sw)
breaks={2:'200個',4:'明日',6:'お店',23:'ランサ',26:'被害',30:'被害',34:'手がかり',35:'担当者',37:'業者',40:'今何',42:'11時',45:'これ',47:'その',48:'住所',49:'警察',50:'ぼく',51:'だから',53:'餅は',55:'届ける',56:'外付け',60:'使えなく',61:'じゃあ',65:'今朝',66:'餅を',72:'番号',73:'配達先',77:'2回',79:'味見',91:'ランサム',92:'データ',98:'持ち主',99:'暗号',100:'住所',101:'勝手',106:'利用',107:'元に',108:'警察',111:'元に',112:'公開',114:'盗ま',115:'情報',116:'小さな',118:'入り',119:'入り',120:'添付',122:'送料',124:'リンク',125:'でも',127:'仕事',129:'接続',130:'ぼく',131:'通用',132:'欠陥',133:'使わ',135:'店で',136:'今回',138:'安全',141:'まず',143:'面倒',144:'ネット',145:'業者',146:'いろんな',150:'長く',151:'ほか',152:'本人',154:'多要素',155:'それ',156:'更新',158:'言い',167:'一緒',168:'バック',169:'最新',173:'……',177:'パソコン',181:'紙で',183:'守る',187:'お店'}
def rows(i):
 t=S[i]['text'];k=t.index(breaks[i]) if i in breaks else 0
 return [t[:k],t[k:]] if k else [t]
@cache(8)
def caption(i):
 r=rows(i);z=70 if len(r)==1 else 66
 if len(r)==1 and len(r[0])<10:z=83
 col='#b4ff64' if S[i]['speaker']=='a' else '#ffa4d2'
 outline='#073b2c' if S[i]['speaker']=='a' else '#541b42'
 pieces=[label(t,z,W,11,outline,'jp',1670) for t in r]
 w=max(a.width for a in pieces)+26;h=130 if len(r)==1 else 208
 v=Img.new('RGBA',(w,h))
 for k,(t,a) in enumerate(zip(r,pieces)):
  x=w/2;y=60+k*82
  for dy,co in [(8,J),(4,col)]:
   b=Img.new('RGBA',a.size,co);b.putalpha(a.getchannel('A'));center(v,b,x,y+dy)
  center(v,a,x,y)
 return v
def capbox(i):
 c=caption(i);s=S[i];return dict(id='sub'+str(i),type='text',speech=i,text=s['text'],x=960-c.width//2,y=1030-c.height,width=c.width,height=c.height,fontSize=66,to=s['to']+(12 if i in (19,64) else 0),**{'from':s['from']})
if __name__=='__main__':
 for i in range(len(S)):
  if len(rows(i))>1:print(i,' / '.join(rows(i)))
 print(emblem('lock',80,W).getbbox())
 json.dump([capbox(i) for i in range(len(S))],open('out/boxes.json','w'))
