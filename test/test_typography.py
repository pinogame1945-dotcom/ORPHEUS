import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from PIL import ImageFont
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"scripts"))
import raster_caption_fonts as r

class TypographyTest(unittest.TestCase):
    def test_measured_width_and_fixed_text(self):
        # Use local fixture font, no network dependency.
        f=ImageFont.truetype("DejaVuSans.ttf",52)
        p=Path(f.path)
        with tempfile.TemporaryDirectory() as d, patch.object(r,"PUBLIC",Path(d)), patch.object(r,"DEST",Path(d)/"generated/captions"), patch.dict(r.FONT_PATHS,{"keifont":p}):
            def cap(id,text,previous=None):
                return dict(id=id,type="text",text=text,captionLines=[[dict(text=c,color="#111111") for c in text]],fontPreset="keifont",fontSize=52,lineHeight=68,padding=12,borderWidth=7,x=80,y=750,width=800,height=106,maxWidth=1000,maxLines=2,gap=10,align="left",anchorX="left",captionMeasure={"x":80,"y":750,"previous":previous})
            a,b=cap("a","iiii"),cap("b","WWWW","a")
            lookup={"a":a,"b":b}
            ra=r.raster(a,lookup)
            rb=r.raster(b,lookup)
            self.assertLess(a["width"],b["width"])
            self.assertEqual(a["width"],__import__("math").ceil(ra["inkWidth"]+38))
            self.assertEqual(b["y"],a["y"]+a["height"]+10)
            fixed=dict(id="card",type="text",text="A short title",fontPreset="keifont",fontSize=38,x=0,y=0,width=400,height=100)
            r.raster(fixed,lookup)
            self.assertEqual(fixed["width"],400)
            self.assertIn("textRaster",fixed)
    def test_kinsoku_with_measured_width(self):
        glyphs=[dict(text=c,color="#111111") for c in "あいうえお。かきくけこ"]
        rows=r.wrap_measured(glyphs,len,5)
        self.assertEqual("".join(g["text"] for row in rows for g in row),"あいうえお。かきくけこ")
        self.assertTrue(all(not r.bad_break(a[-1]["text"],b[0]["text"]) for a,b in zip(rows,rows[1:])))
        self.assertTrue(all(len(row)<=5 for row in rows))
if __name__=="__main__":unittest.main()
