from lens import *
from info import board,node,wire
@cache(2)
def mini():
 v=Img.new('RGB',(414,318),W);paste(v,art(2,(390,219)),12,12);txt(v,204,267,'ずんだ餅',43,I)
 return v
@cache(40)
def tile(c,t,angle):
 v=Img.new('RGBA',(430,330));d=Draw.Draw(v);box(d,214,165,423,324,c,17,I,5)
 icon(v,215,116,'file',147,I);txt(v,215,252,t,51,I)
 return v.rotate(angle,expand=True,resample=Img.Resampling.BILINEAR)
def lesson(i,j,u):
 f=S[i]['from']+j
 if i in [92,94]:
  im,d=board(i,j,u,'ランサムウェア',9)
  icon(im,510,418,'lock',350,Y)
  txt(im,1280,360,'データが使えない',85,W,5,J)
  if j>16:txt(im,1280,553,'身代金を要求' if i==92 else '「暗号化した」',105,Y,6,J,sc=pop(j-16))
  return im
 if i in (96,97,98):
  im,d=board(i,j,u,'暗号化のしくみ')
  a=clamp((u-.18)*2) if i==97 else float(i==98)
  box(d,670,483,905,558,W,15);box(d,670,301,811,108,I,9)
  txt(im,670,301,'注 文 台 帳',61,W)
  rng=random.Random(j//7 if 0<a<1 else 983)
  for k,v in enumerate(['配達先　体育館','数量　　200個','締切　　正午']):
   n=round(len(v)*a);txt(im,670,450+k*108,''.join(rng.choice('7AJB48P3WQX98512') for _ in range(n))+v[n:],67,I if n==0 else '#bb2234')
   d.line((298,510+k*108,1040,510+k*108),'#8b9fa4',3)
  if i>96:
   dot(d,1440,458,154,Y if a<.95 else R,I,8);icon(im,1440,458,'lock',201,I)
   txt(im,1440,696,'鍵が必要',68,Y)
   if a<1:d.line((269+800*a,370,269+800*a,743),R,9)
  return im
 if i in (100,102,104):
  im,d=board(i,j,u,'通販で住所を守る',11)
  wire(d,460,1460,429,j)
  node(im,391,429,'computer','あなた',G);node(im,1518,429,'server','通販サイト',G)
  x=round(647+620*((j%90)/90));box(d,x,429,295,114,Y)
  txt(im,x,429,'お届け先' if i==100 else 'B2F7A9',52,I)
  if i==100:txt(im,960,697,'誰でも読めたら？',67,Y)
  else:icon(im,960,271,'shield',149,G);txt(im,960,697,'通信を暗号化',67,Y)
  return im
 if i in [106,107,108]:
  im,d=board(i,j,u,['復旧できる可能性','支払っても保証はない','相談先'][i-106],11 if i!=107 else 9)
  p,q,a,b=[('folder','file','正常なバックアップ','利用できる復号手段'),('lock','folder','身代金の支払い','データの復旧'),('shield','person','警察','専門家')][i-106]
  node(im,477,445,p,a,Y);node(im,1443,445,q,b,Y)
  txt(im,960,440,'≠' if i==107 else '・',176,W,sc=pop(j+3))
  return im
 if i in (111,112,113,115):
  im,d=board(i,j,u,'二重恐喝' if i==113 else '復旧と調査' if i==115 else '脅しの手口',9 if i!=115 else 8)
  for k in range(1 if i==111 else 2):
   x=514+896*k;y=463+round(380*(1-pop(j))) if (i==112 and k==1) or i==111 else 463
   box(d,x,y,781,472,I,26,W,4)
   icon(im,x,y-83,['lock','file'][k],175,[Y,G][k])
   txt(im,x,y+110,(['データを使えなくする','情報の公開をちらつかせる'] if i!=115 else ['台帳を戻す','流出の有無を調べる'])[k],62,W,mw=728)
  if i==113:txt(im,960,430,'＋',102,Y,8,I,sc=pop(j))
  return im
 if i in (117,118):
  im,d=board(i,j,u,'店の大きさだけで決まらない',11);icon(im,297,510,'globe',257,Y)
  for k in range(5):
   y=235+130*k
   d.line((434,510,904,y,1299,y),'#628bc3',5)
   icon(im,1380,y,'server' if k%2 else 'computer',116,W)
   p=((j+15*k)%70)/70
   dot(d,434+866*p,510+(y-510)*min(p*1.84,1),14,G)
   if i==118 and k==2 and j>12:tag(im,1650,y,'弱点？',43,R,W)
  return im
 if i==122:
  im=view(10,i,j,u);d=Draw.Draw(im);burst(im,i,j)
  box(d,970,457,1360,654,I,15);box(d,960,442,1360,654,W,15,I,7)
  icon(im,405,232,'mail',125,I);txt(im,973,231,'今だけ！　特別サービス',70,I)
  txt(im,960,456,'枝豆 1トン',183,'#187143',sc=pop(j+1))
  if u>.29:tag(im,960,654,'送料だけでお届け！',68,R,W,-3)
  return im
 if i in (125,127,129,131,132,133,135,137):
  if i in (125,135,137):
   im,d=board(i,j,u,'考えられる入口' if i==125 else 'この店の原因は？')
   node(im,430,435,'mail','メール',G);node(im,1063,435,'network','別の入口' if i==125 else 'VPN機器',B)
   txt(im,1538,413,'…' if i==125 else '？',160,Y,sc=pop(j))
   if i!=125:tag(im,1546,667,'調査が必要',52)
   return im
  im,d=board(i,j,u,'自宅から会社へ' if i==127 else 'VPNでつなぐ' if i<132 else '侵入につながる例',11)
  path=motion['arc'];pts=[(v['x'],v['y']) for v in path]
  d.line(pts,J,33,joint='curve')
  d.line(pts[:min(121,j*3+2) if i in (127,131) else 121],G if i<132 else R,13,joint='curve')
  node(im,378,473,'computer','自宅',G);node(im,1542,473,'server','会社',B)
  k=(j*2)%121;v=path[k];dot(d,v['x'],v['y'],27,Y,I,7)
  if i!=127:
   box(d,960,433,186,225,I,24,Y,6);icon(im,960,432,'lock' if i<132 else 'network',120,Y)
   tag(im,960,685,{129:'VPN',131:'通用口のイメージ',132:'機器やソフトの欠陥',133:'盗まれた認証情報'}[i],61,Y if i<132 else R,I if i<132 else W)
  return im
 if i in (142,143,145,156):
  im,d=board(i,j,u,'機器とソフトの更新' if i!=142 else 'どこに弱点がある？')
  if i==142:
   node(im,510,451,'server','機器の欠陥',Y);node(im,1410,451,'lock','盗まれたパスワード',Y)
  else:
   actor(im,i,j,1,1502,98,1460,55)
   icon(im,640,360,'server' if i!=145 else 'person',233,W)
   box(d,640,568,806,54,I,20)
   frac=clamp((j+1)/64);box(d,247+390*frac,568,780*frac,35,G,10)
   txt(im,640,709,'更新の担当者を確認' if i==145 else '更新で欠陥を修正',70,Y)
  return im
 if i==150:
  im,d=board(i,j,u,'長く、サービスごとに別々に')
  for k,(name,c) in enumerate(zip(['通販','メール','会員サイト'],[G,B,Y])):
   y=287+194*k
   tag(im,441,y,name,51,c)
   box(d,1190,y,942,118,I,26,c,5)
   for n in range(min([16,19,18][k],max(0,(j-k*12)//2))):dot(d,795+43*n,y,12,c)
  return im
 if i in (152,154,155):
  im,d=board(i,j,u,'本人確認を強くする' if i==152 else '多要素認証',11)
  node(im,453,446,'lock','パスワード',Y);txt(im,960,426,'＋',130,W)
  x=1457;y=413+int(350*(1-pop(j+2))) if i==152 else 413
  box(d,x,y,222,384,I,37,W,8);box(d,x,y,189,308,G if i!=155 else R,12)
  if i!=155:icon(im,x,y,'check',160,I)
  else:txt(im,x,y,'？',122,I)
  txt(im,x,y+266,'別の要素で確認' if i!=155 else 'これも必要',67,Y)
  return im
 if i in (161,162,164,165,167):
  im,d=board(i,j,u,'予備をどこに置く？' if i<=164 else '同じPCの中だと…',8 if i<165 else 9)
  box(d,960,464,1616,485,I,33,W,7);box(d,960,767,405,25,W,12);box(d,960,731,99,51,W,3)
  for k,name in enumerate(['台帳の予備','予備の予備','絶対に消すな最終版']):
   if i==161 and k>0:break
   if i==162 and u<k*.31:continue
   x=433+k*526;y=424+(round(70*(1-pop(j-S[i]['frames']*k*.31))) if i==162 else 0)
   bad=i==167 or i==165 and u>.34+.15*k
   icon(im,x,y,'lock' if bad else 'folder',189,R if bad else Y)
   txt(im,x,y+155,'使用不能' if bad else name,46,W,mw=455)
  return im
 if i==168:
  im,d=board(i,j,u,'バックアップ後は切り離す')
  q=smooth((u-.34)*3)
  d.line((478,428,960-200*q,428),G,17);d.line((960+200*q,428,1452,428),G,17)
  node(im,479,428,'computer','PC',B);node(im,1448,428,'folder','別の媒体',G)
  if q>.6:tag(im,960,427,'切断',61)
  return im
 if i==169:
  im,d=board(i,j,u,'複数の時点を残す')
  for k,(s,c) in enumerate(zip(['2日前','昨日','今日'],[G,G,R])):
   x=414+k*543
   center(im,tile(c,s,-5+5*k),x,458)
   if u>.38 and k==2:tag(im,x,613,'破損',47,R,W)
  if u>.62:tag(im,681,725,'正常な時点を選ぶ',50)
  return im
 if i==173:
  im,d=board(i,j,u,'安全な環境で復元テスト')
  if u<.48:
   icon(im,960,411,'folder',207,Y);txt(im,960,649,'確認中'+'.'*int(j/7%4),69,W)
  else:
   for k in range(3):
    if u>=.48+.08*k:center(im,mini(),460+k*496,434+round(36*sin(k*6+j*.08)))
   if u>.74:tag(im,960,725,'注文台帳は？',61,Y)
  return im
 if i in (175,177,181,182):
  im,d=board(i,j,u,{175:'復元テストの目的',177:'後日、台帳が使えるように',181:'パソコンが使えないとき',182:'紙の記録も大切に'}[i])
  if i in [181,182]:
   node(im,466,437,'person','緊急連絡先');node(im,1450,437,'file','紙の注文台帳',Y)
   if i==182:icon(im,960,440,'lock',172,Y)
  elif i==175:
   actor(im,i,j,1,1537,135,1440);icon(im,643,363,'check',231,G)
   txt(im,659,600,'必要なデータが',75,W);txt(im,659,718,'実際に戻せること',82,Y)
  else:
   center(im,tile(W,'注文台帳',3),960,425);tag(im,960,712,'安全を確認したPCで再開',51,G)
  return im
 return None
