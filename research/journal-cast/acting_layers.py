from PIL import Image
import numpy as np, cv2 as cv
EYES={
 'a':{'eye_L':[(306,325),(327,315),(350,317),(371,323),(391,338),(391,350),(380,372),(367,382),(347,384),(326,377),(312,361)],'eye_R':[(476,350),(492,341),(518,345),(540,355),(549,370),(543,386),(530,401),(510,405),(493,400),(479,391)]},
 'b':{'eye_L':[(267,302),(282,290),(309,282),(328,281),(336,290),(340,312),(334,322),(312,331),(291,333),(274,322)],'eye_R':[(408,268),(426,260),(450,253),(475,254),(484,264),(481,279),(473,292),(452,300),(432,302),(416,293)]}}
def remap_rgba(a,mx,my):
 a=a.astype(np.float32)/255; a[:,:,:3]*=a[:,:,3:4]
 q=cv.remap(a,mx.astype(np.float32),my.astype(np.float32),cv.INTER_LINEAR,borderMode=cv.BORDER_CONSTANT)
 q[:,:,:3]/=np.maximum(q[:,:,3:4],1e-6)
 return np.uint8(np.clip(np.round(q*255),0,255))
def gaze_layers(root):
 for actor,eyes in EYES.items():
  for name,poly in eyes.items():
   path=root/actor/(name+'.png');a=np.array(Image.open(path).convert('RGBA'));h,w=a.shape[:2];yy,xx=np.mgrid[:h,:w].astype(np.float32)
   mask=np.zeros((h,w),np.uint8);cv.fillPoly(mask,[np.array(poly,np.int32)],255)
   weight=np.clip(cv.distanceTransform(mask,cv.DIST_L2,5)/13,0,1);weight=weight*weight*(3-2*weight)
   for ix in range(-3,4):
    for iy in range(0,3):
     if ix==iy==0:continue
     q=remap_rgba(a,xx-ix*2.2*weight,yy-iy*1.9*weight);q[:,:,3]=a[:,:,3];q[weight==0]=a[weight==0];q[q[:,:,3]==0,:3]=0
     assert np.array_equal(q[:,:,3],a[:,:,3])
     assert np.array_equal(q[(weight==0)&(a[:,:,3]>0)],a[(weight==0)&(a[:,:,3]>0)])
     Image.fromarray(q).save(root/actor/f'{name}_g{ix}_{iy}.png')
def limb_layers(root):
 p=root/'a'/'face_base.png';base=np.array(Image.open(p).convert('RGBA'));h,w=base.shape[:2];clean=base.copy()
 regions={'ears':(0,0,770,215),'hand':(0,425,300,770)}
 for name,(x,y,X,Y) in regions.items():
  a=base[y:Y,x:X].copy();yy,xx=np.mgrid[y:Y,x:X].astype(np.float32);lx=xx-x;ly=yy-y
  if name=='ears':
   weight=np.clip((190-yy)/100,0,1)*np.clip((abs(xx-420)-65)/80,0,1)*np.clip(yy/12,0,1)
   dx=weight*np.sign(xx-420)*2.1;dy=weight*1.5
  else:
   limit=155+100*np.clip((yy-500)/65,0,1)
   weight=np.clip((limit-xx)/90,0,1)*np.clip((yy-425)/22,0,1)*np.clip((770-yy)/30,0,1)
   dx=weight*.75;dy=weight*3
  weight0=(dx==0)&(dy==0)
  for k in range(-4,5):
   q=a.copy() if k==0 else remap_rgba(a,lx-k*dx,ly-k*dy)
   q[weight0]=a[weight0];q[q[:,:,3]==0,:3]=0
   assert np.array_equal(q[weight0&(a[:,:,3]>0)],a[weight0&(a[:,:,3]>0)])
   Image.fromarray(q).save(root/'a'/f'{name}_{k}.png')
  clean[y:Y,x:X,3]=0
 Image.fromarray(clean).save(root/'a'/'face_base_motion.png')
 check=Image.fromarray(clean)
 for name,(x,y,X,Y) in regions.items():check.alpha_composite(Image.open(root/'a'/f'{name}_0.png'),(x,y))
 q=np.array(check)
 assert np.array_equal(q[:,:,3],base[:,:,3]) and np.array_equal(q[base[:,:,3]>0],base[base[:,:,3]>0]),'Neutral layer composite differs'
