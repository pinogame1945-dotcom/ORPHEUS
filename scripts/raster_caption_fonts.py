"""Measured typography: shape explicit font glyphs, fit boxes, rasterize text before QA."""
import hashlib
import json
import math
from pathlib import Path
import subprocess
import sys
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont

PUBLIC = Path("public")
DEST = PUBLIC / "generated/captions"
S = 2
FONT_PATHS = {
    "keifont": PUBLIC / "generated/fonts/keifont.ttf",
    "roundedBlack": PUBLIC / "generated/fonts/rounded-black.ttf",
}
EXPECTED = {"keifont":"d5795bdff960c2b2ec5727ffeb79d836f8f11dac3015f6e16089a912e9cced6f"}

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

@lru_cache(maxsize=512)
def charset(path,index=0):
    raw=subprocess.check_output(["fc-query","-i",str(index),"--format=%{charset}",str(path)],text=True)
    ranges=[]
    for item in raw.split():
        a,_,b=item.partition("-")
        ranges.append((int(a,16),int(b or a,16)))
    if not ranges: raise ValueError("No font character coverage: "+str(path))
    return ranges

@lru_cache(maxsize=512)
def font(path,size,index=0):
    return ImageFont.truetype(str(path),size,index=index)

def has(path,index,ch):
    return any(a<=ord(ch)<=b for a,b in charset(path,index))

@lru_cache(maxsize=512)
def fallback(ch):
    result=subprocess.check_output(["fc-match","-f","%{file}\n%{index}","sans-serif:lang=ja:charset="+format(ord(ch),"x")],text=True).splitlines()
    path,index=Path(result[0]),int(result[1] or 0)
    if not has(path,index,ch): raise ValueError("No available glyph for "+repr(ch))
    return path,index

def shape(glyphs,preset,size,missing):
    path=FONT_PATHS[preset]
    primary=font(path,size)
    pos=0.
    left=0.;right=0.;top=0.;bottom=0.
    positioned=[]
    for g in glyphs:
        ch=g["text"]
        if has(path,0,ch) or ch.isspace():
            f=primary
        else:
            p,i=fallback(ch)
            f=font(p,size,i)
            missing[ch]=str(p.name)+":"+str(i)
        x0,y0,x1,y1=f.getbbox(ch,anchor="ls")
        # Trailing whitespace does not inflate the visible text box.
        if not ch.isspace():
            left=min(left,pos+x0)
            right=max(right,pos+x1)
            top=min(top,y0)
            bottom=max(bottom,y1)
            positioned.append((pos,ch,f,g["color"]))
        pos+=f.getlength(ch)
    return (positioned,math.floor(left),math.ceil(right),math.floor(top),math.ceil(bottom),glyphs)

def measured_width(shaped):
    return shaped[2]-shaped[1]

START_MARKS=set("、。，．・：；！？!?％%）)]｝}〕〉》」』】〗〙〛ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶー…‥々ヽヾゝゞ")
END_MARKS=set("「『【（([{｛〔〈《〖〘〚")

def bad_break(left,right):
    return left in END_MARKS or right in START_MARKS

def prefer(left,right):
    if left in "、。！？!?，．；：" or left.isspace(): return 3
    if left in "はがをにでとのもへや": return 1
    if left.isascii() and right.isascii() and left.isalnum() and right.isalnum(): return -2
    return 0

def wrap_measured(paragraph,measure,limit):
    rows=[]
    i=0
    while i<len(paragraph):
        n=len(paragraph)
        if measure(paragraph[i:])<=limit:
            rows.append(paragraph[i:])
            break
        end=i+1
        while end<n and measure(paragraph[i:end+1])<=limit: end+=1
        valid=[j for j in range(i+1,end+1) if j<n and not bad_break(paragraph[j-1]["text"],paragraph[j]["text"])]
        j=valid[-1] if valid else end
        if n-j==1 and len(valid)>1: j=valid[-2]
        for k in valid:
            if k>=i+max(1,int((end-i)*.8)) and n-k>1 and measure(paragraph[k:])<=limit:
                if prefer(paragraph[k-1]["text"],paragraph[k]["text"])>prefer(paragraph[j-1]["text"],paragraph[j]["text"]): j=k
        rows.append(paragraph[i:j])
        i=j
    return rows or [[]]

def split_lines(paragraphs,preset,size,limit,missing):
    result=[]
    for paragraph in paragraphs:
        # Cache candidate spans within each paragraph: font metrics are deterministic.
        @lru_cache(maxsize=256)
        def measured(key):
            return measured_width(shape([{"text":ch,"color":color} for ch,color in key],preset,size,missing))
        def measure(row):
            return measured(tuple((g["text"],g["color"]) for g in row))
        for row in wrap_measured(paragraph,measure,limit):
            result.append(shape(row,preset,size,missing))
    return result

def line_image(shaped):
    items,left,right,top,bottom,_=shaped
    im=Image.new("RGBA",(max(1,right-left),max(1,bottom-top)))
    d=ImageDraw.Draw(im)
    for x,ch,f,color in items:
        d.text((x-left,-top),ch,font=f,fill=color,anchor="ls")
    bounds=im.getbbox()
    return im.crop(bounds) if bounds else im

def padding(l,caption):
    base=l.get("padding",14 if caption else 12)
    border=l.get("borderWidth",4) if caption else (4 if l.get("borderColor") else 0)
    return tuple(l.get("padding"+k,base)+border for k in ("Left","Right","Top","Bottom"))

def raster(l,by_id):
    cap=bool(l.get("captionLines"))
    preset=l["fontPreset"]
    if cap:
        # Compiler passes original paragraphs (including explicit newlines) in measured mode.
        paragraphs=l["captionLines"]
    else:
        paragraphs=[[{"text":ch,"color":l.get("color","#111111")} for ch in line] for line in l["text"].split("\n")]
    pl,pr,pt,pb=padding(l,cap)
    maxw=l["maxWidth"] if cap else l["width"]
    limit=math.floor((maxw-pl-pr)*S)
    if limit<=0: raise ValueError("Text padding exceeds width: "+l["id"])
    requested=l.get("fontSize",48)
    size=max(1,round(requested*S))
    missing={}
    while True:
        shaped=split_lines(paragraphs,preset,size,limit,missing)
        ims=[line_image(line) for line in shaped]
        ink_width=max(im.width for im in ims)
        line_height=max(math.ceil(l.get("lineHeight",size/S*1.35)*S) if cap else math.ceil(size*1.35),max(im.height for im in ims))
        content_height=line_height*len(ims)
        if cap:
            if len(ims)>l["maxLines"] or ink_width>limit:
                raise ValueError("Measured caption exceeds configured width/lines: "+l["id"])
            break
        if ink_width<=limit and content_height<=(l["height"]-pt-pb)*S:
            break
        size-=2
        if size<min(round(requested*S),32):
            raise ValueError("Fixed text cannot fit: "+l["id"])
    before={"x":l["x"],"y":l["y"],"width":l["width"],"height":l["height"]}
    if cap:
        if l.get("fitWidth","auto")=="auto":
            l["width"]=math.ceil(ink_width/S+pl+pr)
        else: l["width"]=l["maxWidth"]
        l["height"]=math.ceil(content_height/S+pt+pb)
        origin=l.pop("captionMeasure",None)
        if origin:
            anchor=origin["x"]
            l["x"]=anchor-l["width"] if l.get("anchorX")=="right" else anchor-l["width"]/2 if l.get("anchorX")=="center" else anchor
            previous=by_id.get(origin["previous"])
            l["y"]=previous["y"]+previous["height"]+l.get("gap",10) if previous else origin["y"]
        # Preserve measured line breaks and highlights for QA. Reconstruct from actual shaped positions.
        l["captionLines"]=[line[5] for line in shaped]
    width,height=math.ceil(l["width"]*S),math.ceil(l["height"]*S)
    im=Image.new("RGBA",(width,height))
    align=l.get("align","center")
    available=width-round((pl+pr)*S)
    base_y=round(pt*S+((height-(pt+pb)*S)-content_height)/2)
    for i,row in enumerate(ims):
        x=round(pl*S+(0 if align=="left" else available-row.width if align=="right" else (available-row.width)/2))
        y=base_y+i*line_height+(line_height-row.height)//2
        if x<0 or y<0 or x+row.width>width or y+row.height>height: raise ValueError("Text raster overflow: "+l["id"])
        im.alpha_composite(row,(x,y))
    if im.getbbox() is None: raise ValueError("Empty text raster: "+l["id"])
    ident=hashlib.sha256(f"{width}x{height}:".encode()+im.tobytes()).hexdigest()
    DEST.mkdir(parents=True,exist_ok=True)
    dest=DEST/(ident+".png")
    im.save(dest)
    l["captionRaster" if cap else "textRaster"]=dest.relative_to(PUBLIC).as_posix()
    return {"id":l["id"],"kind":"caption" if cap else "text","fontPreset":preset,"fontSize":size/S,"pixels":ident,"before":before,"after":{k:l[k] for k in before},"inkWidth":ink_width/S,"fallbackGlyphs":missing}

def comparison(path, out):
    # Same text, same size, direct glyph rasterization; no font file in artifact.
    sample = "なんで誰もネットにつながらないのだ！？"
    noto = subprocess.check_output(["fc-match","-f","%{file}","Noto Sans CJK JP:weight=bold"],text=True)
    canvas = Image.new("RGB",(1600,360),"#ffffff")
    d=ImageDraw.Draw(canvas)
    label=font(noto,30)
    custom=font(path,52)
    regular=font(noto,52)
    d.text((30,20),"KEIFONT / direct font file",font=label,fill="#267845")
    d.text((30,72),sample,font=custom,fill="#111111")
    d.line((30,175,1570,175),fill="#b0b0b0",width=2)
    d.text((30,194),"NOTO SANS CJK JP / comparison",font=label,fill="#b34c69")
    d.text((30,245),sample,font=regular,fill="#111111")
    def pixels(f):
        im=Image.new("L",(1600,100))
        ImageDraw.Draw(im).text((10,10),sample,font=f,fill=255)
        return hashlib.sha256(im.tobytes()).hexdigest()
    a,b=pixels(custom),pixels(regular)
    if a == b:
        raise ValueError("Keifont and Noto raster unexpectedly identical")
    canvas.save(out)
    return {"sample":sample,"keifontPixels":a,"notoPixels":b,"different":True}


def main():
    p=Path(sys.argv[1])
    stage=json.loads(p.read_text())
    chosen=[l for l in stage["layers"] if l["type"]=="text" and l.get("fontPreset") in FONT_PATHS]
    report={"fonts":{},"text":[]}
    for preset in sorted({l["fontPreset"] for l in chosen}):
        path=FONT_PATHS[preset]
        digest=sha(path)
        if preset in EXPECTED and digest!=EXPECTED[preset]: raise ValueError("Font digest mismatch: "+preset)
        name=font(path,52).getname()
        if preset=="keifont" and not any("kei" in s.lower() or "けい" in s for s in name): raise ValueError("Unexpected font: "+str(name))
        report["fonts"][preset]={"name":name,"sha256":digest}
    by_id={l["id"]:l for l in stage["layers"]}
    # Caption stack dependencies are emitted in order; earlier caption geometry is finalized first.
    for l in sorted(chosen,key=lambda l:(l.get("order",0),l["from"])):
        report["text"].append(raster(l,by_id))
    if "keifont" in report["fonts"]:
        report["comparison"]=comparison(FONT_PATHS["keifont"],p.parent/"caption-font-comparison.png")
    p.write_text(json.dumps(stage,ensure_ascii=False,indent=2))
    (p.parent/"caption-font-report.json").write_text(json.dumps(report,ensure_ascii=False,indent=2))
    print("Measured typography:",len(chosen),"text layers;",sum(r["kind"]=="caption" for r in report["text"]),"captions")

if __name__=="__main__":
    main()
