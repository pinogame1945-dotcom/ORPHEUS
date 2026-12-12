"""Rasterize custom caption glyphs from explicit font files, never browser fallback.
Preserve caption geometry, timing, boxes, highlights and layer ordering."""
import hashlib
import json
import math
from pathlib import Path
import subprocess
import sys
from PIL import Image, ImageDraw, ImageFont

PUBLIC = Path("public")
DEST = PUBLIC / "generated/captions"
FONT_PATHS = {
    "keifont": PUBLIC / "generated/fonts/keifont.ttf",
    "roundedBlack": PUBLIC / "generated/fonts/rounded-black.ttf",
}
EXPECTED = {
    "keifont": "d5795bdff960c2b2ec5727ffeb79d836f8f11dac3015f6e16089a912e9cced6f",
}
def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def charset(path):
    raw = subprocess.check_output(["fc-query","--format=%{charset}",str(path)],text=True)
    ranges = []
    for item in raw.split():
        a, _, b = item.partition("-")
        ranges.append((int(a,16),int(b or a,16)))
    if not ranges:
        raise ValueError("No font character coverage: " + str(path))
    return ranges

def font(path, size):
    return ImageFont.truetype(str(path), size)

def require_glyphs(text, ranges, name):
    missing = sorted({c for c in text if not c.isspace() and not any(a <= ord(c) <= b for a,b in ranges)})
    if missing:
        raise ValueError(f"{name} lacks glyphs: {missing}")

def raster(layer, path, ranges):
    border = layer.get("borderWidth",4)
    pad = layer["padding"] + border
    width, height = math.ceil(layer["width"]), math.ceil(layer["height"])
    scale = 2
    f = font(path, round(layer["fontSize"]*scale))
    image = Image.new("RGBA",(width*scale,height*scale))
    draw = ImageDraw.Draw(image)
    lh = layer["lineHeight"]*scale
    content_w = (width-2*pad)*scale
    for i, line in enumerate(layer["captionLines"]):
        text = "".join(g["text"] for g in line)
        require_glyphs(text,ranges,layer["fontPreset"])
        length = f.getlength(text)
        bbox = f.getbbox(text,anchor="lt")
        if length > content_w+1 or bbox[2]-bbox[0] > content_w+1 or bbox[3]-bbox[1] > lh:
            raise ValueError("Custom font caption exceeds compiled box: "+text)
        x = pad*scale
        align = layer.get("align","center")
        if align == "center": x += (content_w-length)/2
        elif align == "right": x += content_w-length
        # Shared baseline within the line; apply highlight runs without splitting glyph positioning.
        asc, desc = f.getmetrics()
        baseline = pad*scale+i*lh+(lh-asc-desc)/2+asc
        prefix = ""
        for g in line:
            ch=g["text"]
            draw.text((x+f.getlength(prefix),baseline),ch,font=f,fill=g["color"],anchor="ls")
            prefix += ch
    if image.getbbox() is None:
        raise ValueError("Empty raster: "+layer["id"])
    identity = hashlib.sha256(image.tobytes()).hexdigest()
    DEST.mkdir(parents=True,exist_ok=True)
    dest = DEST / (identity+".png")
    image.save(dest)
    layer["captionRaster"] = dest.relative_to(PUBLIC).as_posix()
    return identity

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
    stage_path=Path(sys.argv[1])
    stage=json.loads(stage_path.read_text())
    chosen=[l for l in stage["layers"] if l.get("captionLines") and l.get("fontPreset") in FONT_PATHS]
    if not chosen:
        print("No custom caption fonts");return
    report={"fonts":{},"captions":[]}
    coverage={}
    for preset in sorted({l["fontPreset"] for l in chosen}):
        path=FONT_PATHS[preset]
        digest=sha(path)
        if preset in EXPECTED and digest != EXPECTED[preset]:
            raise ValueError("Font digest mismatch: "+preset)
        name=font(path,52).getname()
        if preset=="keifont" and not any("kei" in s.lower() or "けい" in s for s in name):
            raise ValueError("Unexpected Keifont family: "+str(name))
        coverage[preset]=charset(path)
        report["fonts"][preset]={"name":name,"sha256":digest}
    for l in chosen:
        digest=raster(l,FONT_PATHS[l["fontPreset"]],coverage[l["fontPreset"]])
        report["captions"].append({"id":l["id"],"fontPreset":l["fontPreset"],"pixels":digest})
    if "keifont" in coverage:
        report["comparison"]=comparison(FONT_PATHS["keifont"],stage_path.parent/"caption-font-comparison.png")
    stage_path.write_text(json.dumps(stage,ensure_ascii=False,indent=2))
    (stage_path.parent/"caption-font-report.json").write_text(json.dumps(report,ensure_ascii=False,indent=2))
    print("Direct font rasters:",len(chosen),report["fonts"])

if __name__=="__main__":
    main()
