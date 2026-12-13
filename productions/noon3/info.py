from lens import *
def board(i,j,u,title,n=8):
 im=view(n,i,j,u,zoom=1.035);d=Draw.Draw(im)
 d.line((74,87,74,161),Y,10);txt(im,119+label(title,65).width/2,122,title,65,W)
 for k in range(6):
  x=1600+40*k
  d.line((x,120,x+20,85),G if k<=((j//5)%7) else '#4c7078',9)
 return im,d
def node(im,x,y,n,t,c=G,r=135):
 d=Draw.Draw(im);dot(d,x,y,r+6,J);dot(d,x,y,r,c,I,6);icon(im,x,y,n,round(1.14*r),I)
 txt(im,x,y+r+79,t,60,W,5,I,mw=520)
def wire(d,x1,x2,y,j,c=G):
 d.line((x1,y,x2,y),J,19);d.line((x1,y,x2,y),c,7)
 for k in range(3):dot(d,x1+((j+20*k)%60)*(x2-x1)/60,y,16,W,I,3)
def diagram(i,j,u):
 if i in (29,30):
  im,d=board(i,j,u,'ネットワークを切り離す理由')
  for y in [295,522,741]:
   d.line((483,486,960,486,960,y,1445,y),G,9)
   n=['server','folder','computer'][[295,522,741].index(y)]
   icon(im,1480,y,n,147,W)
   if i==30:
    a=clamp(j/67);x=483+min(1,a*2)*477+max(0,(a-.5)*2)*440
    if y!=522:d.line((960,486,960,y),R if a>.5 else G,9)
    dot(d,x,486+(y-486)*smooth((a-.47)*6),26,R)
  node(im,483,486,'computer','レジ横のPC',R)
  if i==30 and u>.6:tag(im,942,280,'広がるおそれ',50,R,W)
  return im
 if i in [34,35,51]:
  im,d=board(i,j,u,{34:'電源を切る前に',35:'隔離できないとき',51:'今、分かっていること'}[i])
  actor(im,i,j,1,1570,130,1340)
  x=657
  icon(im,x,351,'computer' if i==34 else 'person' if i==35 else 'file',214,Y)
  txt(im,x,562,{34:'調査の手がかりが',35:'状況を伝えて',51:'「盗んだ」は犯人の主張'}[i],68,W,mw=1150)
  if j>12:txt(im,x,707,{34:'消えることもある',35:'担当者の指示に従う',51:'流出の有無は調査中'}[i],84,Y,4,I,mw=1140,sc=pop(j-12))
  return im
 return later(i,j,u)
def later(i,j,u):
 from lesson import lesson
 return lesson(i,j,u)
