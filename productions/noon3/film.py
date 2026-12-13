from lens import *
from concurrent.futures import ProcessPoolExecutor
def ids(x):return set(map(int,x.split()))
punch=ids('16 20 21 27 52 59 62 64 68 78 80 85 86 99 101 123 124 130 140 147 148 149 166 174 193 195')
single=ids('0 1 5 7 11 13 19 22 23 25 26 28 33 36 38 39 41 46 47 50 53 58 61 63 66 67 69 71 76 79 81 83 84 89 91 93 95 103 105 109 110 114 116 119 121 126 128 134 136 138 141 144 146 151 153 157 158 159 160 163 165 170 172 176 179 180 184 187 190 192 194')
single-=ids('5 11 22 25 26 33 36 41 46 47 53 58 63 66 69 71 76 89 91 93 103 109 110 116 120 121 126 134 136 138 141 144 146 151 157 158 160 163 170 179 180 184 190')
sweep=ids('6 12 24 31 42 52 65 73 87 91 96 111 120 131 139 152 162 177 189')
def talking(i,j,u):
 a=S[i]['speaker']=='a';w=0 if a else 1;z=1 if a else -1
 n=0 if i in (0,1,5,52,53,55,116,139,140,188,189,190) else 3 if i in (88,89,90) else 7 if 91<=i<139 or 177<=i<=187 else 1
 tone='suspense' if 13<=i<=51 else 'blur' if i in single else ''
 im=view(n,i,j,u,tone,1.19 if i in single else 1.07)
 if i in punch:
  n=9 if i in (16,21,27,59,85,148,166) else 11 if i in (64,80,123,147,174) else 12 if i in (78,101,149) else 10
  im=view(n,i,j,u,zoom=1.03);burst(im,i,j,'#f7ffeb' if n!=11 else '#5183a5')
  size=2750 if i in (64,80,85,123,148) else 2190
  actor(im,i,j,w,610 if i in (85,193) else 960+z*44,-115 if size>2300 else -12,size,enter=-85*z)
  if i in [16,20,21,27,59,86,99,149,174]:txt(im,960+z*624,310,'!!',243,Y,12,I,'num',sc=pop(j+3),ang=-z*13)
  if i in [64,80,123,147]:txt(im,1480 if a else 410,315,'・・・',100,W,8,I,sc=pop(j+3))
  return im
 if i in single:
  tight=i in (13,19,22,39,50,63,67,81,83,84,89,109,110,134,159,165,184,187,192,194)
  size=2270 if tight else 1770
  xx=960-z*(98 if tight else 204)
  actor(im,i,j,w,xx+round(z*42*u),-36 if tight else 35,size,-55*z)
  if i==0:clock(im,'11:00',True);tag(im,1470,287,'開店初日',78,Y,I,-6);txt(im,1470,435,'あと1時間',107,W,11,I,sc=pop(j+1),mw=690)
  if i in [23,95]:tag(im,960+z*515,385,'ランサムウェア',53,R,W,-3)
  if i in [19,50,67,84,165]:txt(im,960+z*574,250,'…',145,W,9,I,sc=pop(j))
  if i==38:tag(im,1480,360,'サポート窓口',55)
  if i==52:pass
  if i==187:dust(im,j)
 else:
  actor(im,i,j,0,456,78 if a else 122,1510 if a else 1370)
  actor(im,i,j,1,1472,120 if a else 73,1360 if a else 1500)
 return im
def pict(i,j,u):
 t=S[i];f=t['start']+j;z=pop(j+2)
 if i==2:
  im=view(2,i,j,u);tag(im,400,268,'式典のご注文',53,I,W,-4)
  txt(im,534,513,str(round(200*smooth((j-13)/29)))+'個',216,Y,15,I,mw=916,ang=3);return im
 if i==3:
  im=view(0,i,j,u,'cold');clock(im,'12:00');return im
 if i==4:
  im=view(2,i,j,u,zoom=1.15);dust(im,j);return im
 if i in (6,10,72):
  im=view(4,i,j,u,zoom=1.17)
  if i in (6,72):
   d=Draw.Draw(im)
   for k in range(3):
    m=(j+12*k)%36/36; r=100+165*m;d.arc((1540-r,414-r,1540+r,414+r),213,311,Y,10)
   tag(im,343,174,'今朝の電話' if i==6 else '登録済みの番号',51,I,W)
  return im
 if i in (8,9,12,14,15,17):
  im=view(1,i,j,u,zoom=1)
  d=Draw.Draw(im);box(d,974,537,612,342,I,4)
  icon(im,975,476,'file' if i<13 else 'lock',145,G if i<13 else R)
  txt(im,974,632,'注文台帳' if i in (8,12) else '変更を保存' if i==9 else '開けません' if i==14 else ('写真' if u<.46 else '請求書') if i==15 else '警告',50,W)
  if i in (9,12):d.rectangle((744,681,744+454*clamp(j/33),688),G)
  if i==15:
   for k in range(3):d.line((735,410+23*k,775+13*k,410+23*k),R,6)
  if i in (8,14,17):actor(im,i,j,1,1588,120,1490,110)
  else:actor(im,i,j,0,310,87,1540,-110)
  return im
 if i in (18,48):
  im=view(9,i,j,u);d=Draw.Draw(im)
  for k in range(12):
   x=(k*139-j*4)%1920
   d.line((x,730+k*6,x+48,730+k*6),R,4)
  icon(im,960,220,'lock' if i==18 else 'file',180,Y)
  txt(im,960,445,'ファイルを元に戻したければ' if i==18 else '住所録を盗んだ。',85,W,6,J)
  if u>.34:txt(im,960,626,'金を払え。' if i==18 else '公開するぞ。',152,Y,9,J,sc=pop(j-t['frames']*.34))
  tag(im,289,99,'犯人からの要求' if i==18 else '犯人の主張',41,I,W)
  return im
 if i==24:
  im=view(0,i,j,u,'cold');burst(im,i,j,'#fbda62');txt(im,960,340,'正午までに、',142,Y,14,I,ang=4)
  txt(im,960,554,'餅を届けろ！',200,W,15,I,sc=pop(j+1),ang=4)
  if j>15:tag(im,1010,755,'ランサムウェアの恐怖',58,R,W,4)
  return im
 if i in (31,32,56,57,60,171,178):
  im=view(5 if i in (31,32) else 6,i,j,u,zoom=1.12)
  if i==31:tag(im,422,148,'有線LANを外す',62)
  if i==32:
   tag(im,475,158,'Wi-Fiも切断',62);d=Draw.Draw(im)
   for r in [90,160,230]:d.arc((961-r,571-r,961+r,571+r),220,320,W,30)
   dot(d,960,562,23,W);d.line((761,278,1158,661),I,36);d.line((761,278,1158,661),R,22)
  if i>=56:tag(im,600,160,{56:'昨日のバックアップ？',57:'外付けディスク',60:'感染した端末には接続しない',171:'別の安全な環境で確認',178:'保存したら、戻して確かめる'}[i],55,R if i==60 else Y,W if i==60 else I)
  return im
 if i in (37,40,42,43,44,45,49,73,74):
  im=view(4,i,j,u,'cold');d=Draw.Draw(im)
  if 42<=i<=45:
   actor(im,i,j,0,405,65,1630)
   tag(im,1260,161,'サポート窓口に電話',51,Y,I)
   for k,s in enumerate(['11時ごろ　レジ横のPC','台帳が開かない','金銭を求める表示','ネットワーク隔離済み','以降は操作を止める']):
    if i>=max(42,41+k) and (k!=1 or i!=42 or u>.45):
     y=302+k*107;icon(im,886,y,'check',84,G);txt(im,1300,y,s,57,W,5,I)
  else:
   actor(im,i,j,int(t['speaker']=='b'),1440,52,1680)
   icon(im,543,320,'person' if i not in (40,49) else 'shield',204,Y)
   txt(im,545,565,{37:'設置した業者へ',40:'起きたことを話す',49:'警察にも相談',73:'配達先の再確認',74:'体育館・200個'}[i],81,W,9,I,mw=916)
   for k in range(20):
    x=265+29*k;h=9+abs(sin(j*.16+k))*34+15*sin(j*.4+k/7);box(d,x,720,14,abs(h)*2,G,5)
  return im
 if i==54:return view(2,i,j,u)
 if i in (65,70,75,77,88):
  im=view(4 if i in [65,70,75] else 3 if i==88 else 2,i,j,u,'cold');d=Draw.Draw(im)
  if i==65:
   card(im,520,436,'昨日|市民ホール|夜の台帳',W,3)
   if j>15:card(im,1390,430+500*(1-pop(j-15)),'今朝|会場変更|電話あり',Y,-4)
  else:
   card(im,960,416+300*(1-z),{70:'今朝の電話|体育館|会場変更',75:'注文　200個|体育館|□ 配達済み',77:'配達記録|重複に注意|紙に残す',88:'注文　200個|体育館|配達済み'}[i],Y if i==70 else W,4)
   if i==88 and j>11:tag(im,1310,606,'完了',96,R,W,-9)
  return im
 if i==82 or i==191:
  im=view(2,i,j,u,'cold');txt(im,960,448,'200個' if i==82 else '100個',249,W,14,I,sc=z);return im
 if i==87:
  if u<.49:
   im=view(8,i,j,u);courier(im,u/.49);tag(im,960,178,'正午まで、あと少し！',68)
  else:
   im=view(3,i,j,u);clock(im,'11:58',True);tag(im,985,488,'200個　配達完了',105,Y,I,4);dust(im,j)
  return im
 if i==139:
  im=view(0,i,j,u);tag(im,960,407,'数日後',135,Y,I,-4);return im
 if i in [185,186,189]:
  im=view({185:2,186:3,189:0}[i],i,j,u);dust(im,j);return im
 if i==195 and j>=t['audioFrames']:
  im=view(2,i,j,u,'cold');txt(im,960,322,'ごちそうさまでした。',102,Y,9,I)
  txt(im,960,538,'VOICEVOX　ずんだもん ・ 四国めたん',56,W,5,I)
  txt(im,960,644,'立ち絵　坂本アヒル',52,W,5,I)
  txt(im,960,809,'ORPHEUS    /    NOON  03',46,G,4,I,'num');return im
 return None
def frame(i,j):
 t=S[i];u=j/max(1,t['frames']-1);im=pict(i,j,u)
 if im is None:
  from info import diagram
  im=diagram(i,j,u)
 if im is None:im=talking(i,j,u)
 if i==85:txt(im,1470,388,'199個',151,Y,12,I,sc=pop(j+1),ang=-9,mw=665)
 if i==193:txt(im,1510,439,'101個',133,W,11,I,sc=pop(j+1),ang=-8,mw=656)
 if i==52:clock(im,'11:32',True)
 if i==79:clock(im,'11:48',True)
 if i==5:tag(im,961,93,'架空の餅屋のお話',34,I,W)
 if i in sweep and j<10:
  x=2200*smooth((j+2)/11);d=Draw.Draw(im)
  for a,c in [(0,Y),(-65,I)]:d.polygon([(x-450+a,0),(x+300+a,0),(x-130+a,1080),(x-880+a,1080)],c)
 if j<t['audioFrames']+(12 if i in (19,64) else 0) and not (i==195 and j>=t['audioFrames']):
  v=caption(i);paste(im,v,960-v.width//2,1030-v.height+round(10*max(0,1-j/3)))
 if i==195 and t['frames']-j<=23:im=im.point(lambda v:v*(t['frames']-j-1)/22)
 return im
def one(i):frame(i,min(S[i]['audioFrames']*2//3,S[i]['frames']-1)).resize((512,288)).save('out/stills/%03d.jpg'%i,quality=91)
def block(b):
 dest='out/cuts/%03d.mp4'%b
 if Path(dest).exists():return
 cmd=['ffmpeg','-loglevel','error','-y','-f','rawvideo','-s','1920x1080','-pix_fmt','rgb24','-r','30','-i','-','-threads','2','-c:v','libx264','-preset','veryfast','-crf','17','-vf','scale=out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g','90',dest+'.temp.mp4']
 p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
 for i in range(b*4,min(len(S),b*4+4)):
  for j in range(S[i]['frames']):p.stdin.write(frame(i,j).tobytes())
 p.stdin.close();assert p.wait()==0;os.rename(dest+'.temp.mp4',dest);print('OK',b,flush=True)
if __name__=='__main__':
 for dir in ['out/cuts','out/stills']:Path(dir).mkdir(exist_ok=True)
 with ProcessPoolExecutor(int(os.environ.get('WORKERS',4))) as pool:list(pool.map(one if sys.argv[1]=='preview' else block,range(*map(int,sys.argv[2:]))))
