"""Mobile-readable contact sheets; original composed PNGs remain separate."""
import json,sys
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
root=Path(sys.argv[1])
doc=json.loads((root/"index.json").read_text())
rows=doc["frames"]
w,h=480,270
for start in range(0,len(rows),8):
    page=rows[start:start+8]
    canvas=Image.new("RGB",(2*w+36,((len(page)+1)//2)*(h+32)+24),"#171b22")
    d=ImageDraw.Draw(canvas)
    for k,r in enumerate(page):
        im=Image.open(root/r["file"]).convert("RGB")
        im.thumbnail((w,h),Image.Resampling.LANCZOS)
        x=12+(k%2)*(w+12);y=12+(k//2)*(h+32)
        canvas.paste(im,(x+(w-im.width)//2,y+(h-im.height)//2))
        d.text((x+4,y+h+4),f'{start+k+1:02d} | {r["scene"]} | frame {r["frame"]}',fill="white",font=ImageFont.load_default(size=16))
    canvas.save(root/f'sheet-{start//8+1:02d}.jpg',quality=91)
print("Storyboard sheets:",(len(rows)+7)//8)
