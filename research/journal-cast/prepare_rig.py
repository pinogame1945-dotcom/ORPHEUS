from pathlib import Path
from PIL import Image, ImageDraw, ImageChops
import numpy as np, cv2 as cv, zipfile, argparse, io
from acting_layers import gaze_layers, limb_layers
cv.setNumThreads(2)
NAMES=('face_base','eye_L','eye_R','mouth','eye_L_closed','eye_R_closed','mouth_closed')
FEATURES={
'eye_L':{'poly':[(241,299),(252,292),(266,284),(265,280),(277,283),(293,279),(310,274),(325,271),(338,273),(345,276),(339,280),(348,288),(343,290),(346,303),(346,315),(341,322),(327,328),(309,334),(293,336),(282,335),(267,328),(260,318),(256,307),(249,309),(251,302)],'closed':[(258,297),(273,302),(291,302),(310,297),(329,287),(338,283)],'pivot':[298,302],'slope':-.24},
'eye_R':{'poly':[(392,261),(407,252),(422,248),(440,244),(458,242),(463,239),(473,242),(484,246),(499,244),(494,251),(502,256),(492,258),(490,269),(487,281),(480,292),(466,300),(451,303),(437,305),(424,303),(411,298),(404,289),(403,279),(405,270),(393,273),(398,266)],'closed':[(405,263),(420,270),(437,271),(453,267),(471,257),(484,254)],'pivot':[446,273],'slope':-.14},
'mouth':{'poly':[(384,362),(391,361),(398,367),(401,374),(397,380),(390,381),(383,378),(381,371)],'closed':[(383,371),(388,374),(394,374),(399,371)],'pivot':[391,371],'slope':0.0}}

def soften_brows(path):
 im=np.array(Image.open(path).convert('RGBA'));rgb=im[:,:,:3].copy();h,w=rgb.shape[:2]
 assert (w,h)==(770,800)
 paths=[[(329,252),(341,266),(359,280),(380,294),(397,304),(408,310),(414,307)],[(487,319),(501,314),(517,305),(535,292),(548,280)]]
 mask=np.zeros((h,w),np.uint8)
 for pts in paths: cv.polylines(mask,[np.array(pts,np.int32)],False,255,7,cv.LINE_8)
 # Interpolate along the local hair contour instead of across it.
 yy,xx=np.where(mask>0)
 for y,x in zip(yy,xx):
  if x<450: slope=-.64 if x<366 else .37
  else: slope=-.32 if x<512 else .48
  values=[]
  for sign in (-1,1):
   for step in range(1,32):
    sy=y+sign*step;sx=x+sign*step*slope
    ix=int(np.floor(sx));frac=sx-ix
    if not(mask[sy,ix] or mask[sy,ix+1]):
     values.append((step,rgb[sy,ix].astype(float)*(1-frac)+rgb[sy,ix+1]*frac));break
  if len(values)==2:
   a,b=values;im[y,x,:3]=np.round((a[1]*b[0]+b[1]*a[0])/(a[0]+b[0])).astype(np.uint8)
 layer=np.zeros((h*3,w*3,4),np.uint8)
 for pts in [[(346,279),(355,278),(366,279),(377,282),(387,287)],[(505,307),(514,301),(525,298),(534,298)]]:
  cv.polylines(layer,[np.array(pts,np.int32)*3],False,(74,55,42,255),5,cv.LINE_AA)
 result=Image.fromarray(im)
 brows=cv.resize(layer,(w,h),interpolation=cv.INTER_AREA)
 for name,sl in [('brow_L',slice(0,450)),('brow_R',slice(450,w))]:
  q=np.zeros_like(brows);q[:,sl]=brows[:,sl];Image.fromarray(q).save(path.parent/(name+'.png'))
 result.save(path)

def clean_metan_mouth(path):
 im=np.array(Image.open(path).convert('RGBA'));rgb=im[:,:,:3].astype(np.float32)
 h,w=rgb.shape[:2];assert (w,h)==(768,702)
 yy,xx=np.mgrid[:h,:w];dx=xx-391;dy=yy-371
 radius=np.sqrt((dx/23)**2+(dy/22)**2)
 sample=(radius>=1.1)&(radius<=1.6)&(rgb[:,:,0]>220)&(rgb[:,:,1]>175)&(rgb[:,:,2]>145)
 design=np.stack([np.ones_like(dx),dx,dy],axis=-1)
 coef=np.linalg.lstsq(design[sample],rgb[sample],rcond=None)[0]
 plane=np.clip(design@coef,0,255)
 weight=np.clip((1-radius)/.35,0,1)[:,:,None]
 im[:,:,:3]=np.uint8(np.round(rgb*(1-weight)+plane*weight))
 Image.fromarray(im).save(path)


def remove_head_ribbon(path):
 # Keep the approved v0.5 facial artwork and rig coordinates. Only alpha
 # changes, along the two exposed ribbon silhouettes behind the hair.
 im=Image.open(path).convert('RGBA')
 assert im.size==(770,800)
 polys=[
 [(75,169),(175,172),(190,178),(208,182),(230,184),(242,181),(227,194),(216,205),(204,219),(193,233),(183,247),(174,260),(167,276),(160,294),(154,310),(149,328),(147,345),(148,358),(152,373),(158,385),(166,392),(174,399),(154,440),(40,438),(40,170)],
 [(587,193),(600,197),(618,197),(639,194),(660,187),(680,178),(731,180),(750,497),(620,501),(620,453),(628,437),(636,426),(645,411),(650,395),(652,377),(652,359),(650,343),(646,325),(642,310),(636,294),(631,280),(623,264),(616,250),(608,234),(600,218),(594,207)]
 ]
 scale=4;mask=Image.new('L',(im.width*scale,im.height*scale));draw=ImageDraw.Draw(mask)
 for poly in polys: draw.polygon([(x*scale,y*scale) for x,y in poly],fill=255)
 mask=mask.resize(im.size,Image.Resampling.LANCZOS)
 before=np.array(im)
 im.putalpha(ImageChops.multiply(im.getchannel('A'),ImageChops.invert(mask)))
 after=np.array(im)
 assert np.array_equal(before[:,:,:3],after[:,:,:3]),'RGB unexpectedly changed'
 assert np.array_equal(before[:,285:580],after[:,285:580]),'Face or torso unexpectedly changed'
 assert np.array_equal(before[510:],after[510:]),'Costume unexpectedly changed'
 assert np.count_nonzero(before[:,:,3]!=after[:,:,3])>1000
 im.save(path)


def main(assets,out):
 out.mkdir(parents=True,exist_ok=True)
 zd=out/'a';zd.mkdir(exist_ok=True);md=out/'b';md.mkdir(exist_ok=True)
 with zipfile.ZipFile(assets/'journal-rig-v02.zip') as z:
  for name in NAMES:
   (zd/(name+'.png')).write_bytes(z.read('journal_rig_v02/'+name+'.png'))
  source=Image.open(io.BytesIO(z.read('journal_rig_v02/original.png'))).convert('RGBA');source.thumbnail((800,800),Image.Resampling.LANCZOS);source.save(zd/'original.png')
 im=Image.open(assets/'journal-metan-original.png').convert('RGBA');im.thumbnail((768,768),Image.Resampling.LANCZOS)
 assert im.size==(768,702),im.size
 im.save(md/'original.png');original=np.array(im);rgb=original[:,:,:3].copy();base=rgb.copy();h,w=rgb.shape[:2]
 for name,f in FEATURES.items():
  mask=np.zeros((h,w),np.uint8);cv.fillPoly(mask,[np.asarray(f['poly'],np.int32)],255)
  expanded=cv.dilate(mask,np.ones((3,3),np.uint8));inp=cv.inpaint(base,expanded,5,cv.INPAINT_TELEA)
  yy,xx=np.mgrid[:h,:w];x,y=f['pivot']
  sample=(abs(xx-x)<70)&(abs(yy-y)<55)&(expanded==0)&(rgb[:,:,0]>220)&(rgb[:,:,1]>175)&(rgb[:,:,2]>145)&(rgb[:,:,0]>rgb[:,:,1])&(rgb[:,:,1]>rgb[:,:,2]-5)
  coords=np.column_stack([np.ones(sample.sum()),xx[sample]-x,yy[sample]-y]);colours=rgb[sample]
  if len(colours)>30:
   coef=np.linalg.lstsq(coords,colours,rcond=None)[0];plane=np.clip(coef[0]+(xx-x)[:,:,None]*coef[1]+(yy-y)[:,:,None]*coef[2],0,255)
   weight=np.clip((cv.distanceTransform(mask,cv.DIST_L2,5)-1)/5,0,1)[:,:,None];inp=np.uint8(inp*(1-weight)+plane*weight)
  alpha=cv.GaussianBlur(mask.astype(np.float32)/255,(3,3),.5)
  rr,gg,bb=rgb.astype(np.float32).transpose(2,0,1);hair=(rr>gg*1.22)&(bb>gg*1.08)&(gg<185)&(rr>145);alpha[hair]=0
  a=alpha[:,:,None];base=np.uint8(np.round(base*(1-a)+inp*a))
  layer=np.dstack([rgb,np.uint8(alpha*original[:,:,3])]);Image.fromarray(layer).save(md/(name+'.png'))
  curve=np.zeros((h*2,w*2,4),np.uint8);p=np.asarray(f['closed'],np.int32)*2
  cv.polylines(curve,[p],False,(53,34,51,255) if name.startswith('eye') else (143,77,83,255),5 if name.startswith('eye') else 3,cv.LINE_AA)
  Image.fromarray(cv.resize(curve,(w,h),interpolation=cv.INTER_AREA)).save(md/(name+'_closed.png'))
 Image.fromarray(np.dstack([base,original[:,:,3]])).save(md/'face_base.png')
 soften_brows(zd/'face_base.png')
 remove_head_ribbon(zd/'face_base.png')
 clean_metan_mouth(md/'face_base.png')
 gaze_layers(out)
 limb_layers(out)
 for s in ('a','b'):
  for n in (*NAMES,'original'):
   assert Image.open(out/s/(n+'.png')).mode=='RGBA'
 print('Prepared journal rig layers',out)
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('assets',type=Path);p.add_argument('out',type=Path);a=p.parse_args();main(a.assets,a.out)
