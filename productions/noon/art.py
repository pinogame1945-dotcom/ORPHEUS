"""Original animated insert artwork. Coordinates refer to a 1160 x 640 cel."""
from PIL import Image, ImageDraw, ImageFont
import math,random,subprocess,functools,json,os
from pathlib import Path
out=Path("public/noon")
I='#172f38';R='#de4938';G='#147564';Y='#ffce53';W='#fff9e9';M='#b8e4cd';P='#ffdad4';L='#e2e8d9';N='#10212d';B='#295683'
@functools.lru_cache(None)
def font(size,style='sans'):
 if style=='num':return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',size)
 return ImageFont.truetype('/usr/share/fonts/opentype/noto/Noto'+('Serif' if style=='serif' else 'Sans')+'CJK-Bold.ttc',size,0)
def canvas(w,h,col=None):
 global im,d
 im=Image.new('RGBA',(w,h),col);d=ImageDraw.Draw(im)
def box(x,y,w,h,c,r=0,stroke=None,b=3):d.rounded_rectangle((x,y,x+w,y+h),r,c,stroke,b)
def disc(x,y,r,c):d.ellipse((x-r,y-r,x+r,y+r),c)
def line(x,y,u,v,c,w):d.line((x,y,u,v),c,width=w)
def txt(x,y,t,s,c=I,style='sans',mx=1100):
 f=font(s,style)
 while f.getlength(t)>mx:s-=1;f=font(s,style)
 a,b,r,k=f.getbbox(t)
 d.text((int(x-(a+r)/2),int(y-(b+k)/2)),t,c,font=f)
def icon(name,x,y,s,col='ink'):
 p=out/(name+'-'+col+'.png')
 if not p.exists():subprocess.run(['ffmpeg','-loglevel','error','-width','384','-height','384','-i','public/ascension-icons/'+p.stem+'.svg','-y',str(p)],check=True)
 im.alpha_composite(Image.open(p).convert('RGBA').resize((s,s),1),(int(x-s/2),int(y-s/2)))
def save(name):im.save(out/(name+'.png'),compress_level=2)
def mochi(x,y,r=73):
 rng=random.Random(x+y)
 for off,col in [(10,'#a39775'),(2,'#fffce8'),(-7,'#84ac3e'),(-14,'#a6cf52')]:
  d.ellipse((x-r,y-.76*r+off,x+r,y+.76*r+off),col)
 for _ in range(53):
  a=rng.random()*6.283;b=rng.random()**.5
  disc(x+int(.86*r*b*math.cos(a)),y-14+int(.60*r*b*math.sin(a)),rng.randint(2,6),rng.choice(['#cfe77a','#80ad39','#92c446']))
 d.arc((x-r+15,y-r*.76-5,x+r-20,y+r*.76-35),205,258,'#e7f59e',7)
def base(head,k,dark=False):
 canvas(1160,640)
 box(14,18,1138,609,(12,27,30,115),32)
 box(3,3,1136,605,N if dark else W,27,I,6)
 box(41,45,17,52,Y if dark else R,3)
 txt(420,69,head,49,W if dark else I,'sans',690)
 txt(973,70,k,30,Y if dark else G,'num',245)
 for x in range(44,1110,26):line(x,128,x+14,128,'#507172' if dark else '#b7bca8',4)
def pair(head,a,b,code,mode='arrow'):
 base(head,code)
 for x,(ic,tag),c in [(275,a,M),(860,b,P if mode in ('bad','cut') else '#ffe4a0')]:
  disc(x,306,132,c);icon(ic,x,306,170)
  txt(x,513,tag,48,I,mx=500)
 if mode!='fly':
  line(451,309,681,309,I,10);d.polygon([(709,309),(660,280),(660,338)],I)
  if mode in ('cut','bad'):
   disc(578,309,61,R);line(550,281,606,337,W,12);line(550,337,606,281,W,12)
def slip(head,rows,code):
 base(head,code)
 for j,(a,b) in enumerate(rows):
  y=214+137*j;box(48,y-53,1040,108,L if j%2==0 else '#f4e8c8',14)
  txt(230,y,a,39,G,mx=320);txt(743,y,b,51,I,mx=644)
def stat(head,tag,items,total):
 base(head,'JAPAN  /  2025')
 txt(570,213,tag,48,I)
 u=65
 for n,c,t in items:
  w=round(1010*n/total);box(u,287,w-3,128,c,6);u+=w
 for j,(n,c,t) in enumerate(items):
  x=85+340*j
  box(x,467,28,28,c,4);txt(x+163,481,t,36,I,mx=254);txt(x+144,550,str(n)+'件',41,c)
def boards():
 for typ in ['tray','missing']:
  base('本日のご注文' if typ=='tray' else '出発前の検品','ORDER   001')
  box(44,162,1044,392,'#a75c35',24);box(56,174,1020,365,'#ebc28a',15)
  for y in (272,454):
   for x in range(161,1000,204):
    if typ=='missing' and y==454 and x>900:
     d.ellipse((x-82,y-70,x+82,y+55),'#c49860');txt(x,y-11,'？',76,W)
    else:mochi(x,y,82)
  save(typ)
 for typ in ['note','finalnote']:
  canvas(1160,640)
  box(210,45,770,580,(20,25,38,120),4);box(190,25,770,580,'#ffe375',4)
  box(449,1,258,65,(242,233,194,240),3)
  txt(573,132,'朝の電話　｜　8:10',45,I)
  for y in [197,331,465]:line(235,y,920,y,'#d5b767',3)
  txt(574,264,'市民ホール',72,I,'serif');line(359,282,797,250,R,9)
  txt(574,397,'体育館' if typ=='finalnote' else '配達先を変更',71,R,'serif')
  txt(574,533,'正 午　　ずんだ餅  200個',46,I)
  save(typ)
 for typ in ['file','cipher','filebad','desk','ticket','report','restore','menu']:
  head,code,rows={
   'file':('注文台帳','ORDER   001',[('お届け先','市民ホール'),('指定時刻','正午'),('商品','ずんだ餅　200個')]),
   'desk':('レジ横のパソコン','SHOP   01',[('書類','注文台帳'),('アルバム','商品写真'),('経理','請求書')]),
   'ticket':('配達伝票　控え','ORDER   001',[('お届け先','体育館'),('商品','ずんだ餅　200個'),('電話確認','11:10　正午にお届け')]),
   'report':('電話で伝えるメモ','CALL   01',[('いつ・どこ','11:00　レジ横の端末'),('起きたこと','台帳が開かない／金銭要求'),('済ませたこと','ネットワークを切断')]),
   'restore':('試しに復元','TEST   01',[('対象','注文台帳'),('戻す場所','別のフォルダー'),('確認','中身まで読める？')]),
   'menu':('復元したファイル','TEST   01',[('月曜日','豆ごはん'),('火曜日','枝豆サラダ'),('水曜日','ずんだシェイク')])
  }.get(typ,('注文台帳'+('・復活版' if typ=='filebad' else ''),'LOCKED',[('お届け先','2c 7a 91 af 4d 89'),('指定時刻','33 b8 7f 5c de 0a'),('商品','bf 0d 95 9a 4e 7f')]))
  slip(head,rows,code);save(typ)
 for typ in ['threat','leak','lock']:
  base({'threat':'一通目','leak':'二通目','lock':'ファイルが開けません'}[typ],'ACCESS DENIED',True)
  icon('lock' if typ!='leak' else 'globe',574,276,204,'white')
  box(43,430,1055,127,R,10)
  txt(572,489,{'threat':'データを返してほしければ払え','leak':'払わなければ住所録を公開する','lock':'注文台帳　　アクセス不可'}[typ],61,W,mx=1000)
  for y in range(148,415,8):line(21,y,1115,y,'#1e3642',1)
  save(typ)
 pairs={
 'key':('暗号化された台帳','file','元のデータ','lock','鍵が必要','arrow'),
 'shared':('ほかの端末にも影響','server','共有の保存先','network','レジ・配達係','fly'),
 'copy':('もう一つの被害','folder','店の台帳','server','攻撃者の手元','fly'),
 'double':('二重恐喝','lock','使えない','globe','公開される恐れ','cut'),
 'stop':('システムが停止','file','受注','network','出荷','cut'),
 'paper':('一部を手作業に切り替え','file','紙で受注','network','順次出荷','fly'),
 'phish':('本物を装ったメール','mail','偽の案内','globe','偽サイト','fly'),
 'doors':('離れた場所から接続','computer','自宅','server','会社','fly'),
 'vpn':('ＶＰＮ機器','shield','社外との接続口','network','社内ネットワーク','fly'),
 'remote':('リモートデスクトップ','computer','手元から操作','computer','職場の端末','fly'),
 'update':('更新の担当は決まってる？','computer','パソコン・アプリ','network','ルーター','arrow'),
 'pass':('使い回しの危険','globe','別のサービスで流出','lock','同じパスワード','fly'),
 'auth':('二つの異なる要素','lock','知っているもの','shield','持っているもの','arrow'),
 'deny':('心当たりのない承認依頼','person','自分は操作していない','shield','承認を拒否','cut'),
 'unplug':('作業後に切り離す','computer','普段使う端末','server','外付けディスク','cut'),
 'cloud':('同期は変更も反映する','computer','書き換えられた','globe','同期先も変更','fly'),
 'isolate':('有線も、無線も','computer','被害の疑い','network','ネットワーク','cut'),
 'power':('電源はそのまま','computer','操作を止める','file','調査の手がかり','arrow'),
 'help':('警察に通報・相談','person','最寄りの警察署','shield','サイバー犯罪相談窓口','arrow'),
 'money':('身代金を払っても…','lock','データの復元','globe','コピーの削除','cut'),
 'clean':('復旧は安全を確かめてから','shield','調査・再発防止','folder','安全な環境で復元','fly')}
 for k,(h,a,b,c,e,m) in pairs.items():
  pair(h,(a,b),(c,e),'CHECK   /   '+str(list(pairs).index(k)+1).zfill(2),m)
  if k in ['auth','help','update','double','money']:
   box(448,233,272,152,W);txt(580,310,'＋' if k in ['auth','double'] else 'または' if k=='help' else '保証なし' if k=='money' else '＆',55,R)
  save(k)
 for typ in ['clones','alllock','quiz','history','yesterday']:
  head,icons,labels={
    'quiz':('最初に抜くのは？',['computer','network','lock'],['Ａ　電源','Ｂ　ネットの線','Ｃ　冷蔵庫']),
    'history':('変更前の版を残す',['folder']*3,['おととい','昨日','今日']),
    'yesterday':('最後に保存したのは？',['folder','clock','file'],['昨夜の台帳','今朝の電話','新しい配達先']),
    'clones':('デスクトップ',['folder']*3,['予備','予備の予備','最終版']),
    'alllock':('まとめて被害に遭う恐れ',['lock']*3,['予備','予備の予備','最終版'])
  }[typ]
  base(head,'QUIZ' if typ=='quiz' else 'BACKUP')
  for j,(ic,tag) in enumerate(zip(icons,labels)):
   x=219+350*j;disc(x,306,129,[M,'#ffe4a0',P][j])
   if typ=='quiz' and j==2:
    box(x-53,220,106,172,None,9,I,11);line(x-53,285,x+53,285,I,10);line(x-29,306,x-29,335,I,8)
   else:icon(ic,x,306,158,'red' if typ=='alllock' else 'ink')
   txt(x,501,tag,43,I,mx=325)
  save(typ)
 for k,h,t,items,total in [
 ('size','企業・団体の被害報告','規模別の内訳　／　全226件',[(143,G,'中小企業'),(64,B,'大企業'),(19,R,'団体等')],226),
 ('route','侵入経路のアンケート','有効回答　92件',[(61,G,'ＶＰＮ機器'),(19,B,'遠隔デスクトップ'),(12,R,'その他')],92),
 ('extort','要求の手口が判明した事例','手口を確認　153件',[(136,R,'二重恐喝'),(17,B,'それ以外')],153)]:
  stat(h,t,items,total);save(k)
 base('企業・団体の被害報告','JAPAN  /  2025')
 for i in range(226):disc(92+i%23*43,188+i//23*27,9,G)
 txt(570,519,'● １つで被害報告１件',42);save('count')
 for k in ['mail','bargain','change']:
  base('受信トレイ','MAIL   01');icon('mail',181,315,194)
  txt(704,260,{'mail':'至急ご確認ください','bargain':'枝豆１トン　無料！','change':'配達先の変更について'}[k],58,I,mx=730)
  box(356,367,692,106,G,13)
  txt(705,420,'送料のみご負担ください' if k=='bargain' else 'こちらから確認',46,W)
  save(k)
 base('別の経路で確認','CALL')
 box(120,178,325,375,I,45);box(141,205,283,299,M,22);disc(282,527,12,W);icon('person',283,350,144)
 txt(786,274,'登録済みの番号',64,G);txt(786,414,'以前の伝票・連絡帳',44,I)
 save('phone')
 base('アサヒグループの事例','2025    /    09')
 for j in range(6):
  x=93+j*101;box(x,254,74,229,'#78b5b9',24,I,6);box(x+17,212,40,61,'#78b5b9',7,I,6);box(x+14,202,46,24,G,4)
  box(x,316,74,95,M);line(x+12,287,x+12,308,W,5)
 box(55,429,656,108,'#c39251',9,I,4);txt(895,348,'国内',78);txt(895,460,'受注・出荷',49,G)
 save('real')
def extras():
 for k,color,accent in [('burst',Y,'#ff9e42'),('panic','#59316e','#291c45'),('sting',R,'#b82c30'),('blue','#183844','#122e39')]:
  canvas(1920,1080,color)
  for j in range(64):
   a=j*math.pi/32
   p=lambda t,r:(960+int(r*math.cos(t)),500+int(r*math.sin(t)))
   d.polygon([p(a,330+(j*137)%280),p(a+.03,1300),p(a-.03,1300)],accent)
  for y in range(0,1080,18):
   for x in range(y%36,1920,18):
    if (x-960)**2+(y-540)**2>600**2:disc(x,y,3,accent)
  save(k)
 canvas(1500,690)
 for x,y,c in [(14,24,I),(5,9,R),(0,0,W)]:
  txt(752+x,157+y,'ランサムウェア',176,c,'sans',1430)
 box(144,330,1210,116,Y,9);txt(745,386,'正午までに、餅を届けろ！',86,I,'serif')
 txt(747,558,'ずんだ餅店　開店初日の事件簿',51,W)
 save('title')
 for k,ti,sub in [('rewind','前日の夜','開店準備'),('clock','午前 11 時','開店初日')]:
  canvas(1500,690)
  for j in range(60):
   a=j*math.pi/30
   pt=lambda r:(750+r*math.sin(a),335+r*math.cos(a))
   d.line([pt(320),pt(283 if j%5==0 else 304)],Y if j%5==0 else M,9 if j%5==0 else 4)
  box(70,215,1360,238,I)
  txt(750,335,ti,165,W,'serif')
  txt(750,512,sub,55,Y);save(k)
 base('安全を確認するまで待つ','BACKUP')
 icon('lock',290,302,182,'red');icon('server',860,302,182)
 txt(290,493,'被害の疑い',49);txt(860,493,'無事な予備',49)
 txt(574,306,'つながない',46,R)
 save('wait')
 canvas(1160,640);base('ログインを守る','ACCOUNT')
 for j,(site,pw) in enumerate([('通販','●●●●●●●●'),('メール','◆◆◆◆◆◆◆◆'),('予約管理','▲▲▲▲▲▲▲▲')]):
  txt(246,218+j*139,site,48,I);txt(762,218+j*139,pw,54,[G,B,R][j])
 save('unique')
 canvas(1160,640);base('確認が取れたことから伝える','CALL   01')
 for i,label in enumerate(['いつ・どこ','起きたこと','済ませたこと']):
  icon('check',175,228+i*133,86,'teal');txt(596,225+i*133,label,58)
 save('call')
if __name__=='__main__':boards();extras()
