import importlib.util
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest

spec=importlib.util.spec_from_file_location("assembly",Path(__file__).resolve().parents[1]/"scripts/assemble_chapters.py")
a=importlib.util.module_from_spec(spec);spec.loader.exec_module(a)

@unittest.skipUnless(shutil.which("ffmpeg") and shutil.which("ffprobe"),"FFmpeg required")
class AssemblyTest(unittest.TestCase):
    def test_two_chapters(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);chapters=[]
            for i,(color,freq,frames) in enumerate([("red",440,31),("blue",660,47)]):
                v=root/f"{i}.mp4";s=root/f"{i}.srt"
                duration=frames/30
                a.ff("-f","lavfi","-i",f"color={color}:s=320x180:r=30","-f","lavfi","-i",f"sine=frequency={freq}:sample_rate=48000","-map","0:v","-map","1:a","-frames:v",frames,"-t",f"{duration:.9f}","-c:v","libx264","-pix_fmt","yuv420p","-c:a","aac","-ac",2,v)
                s.write_text("1\n00:00:00,100 --> 00:00:00,800\n"+str(i)+"\n",encoding="utf-8")
                chapters.append({"id":f"c{i}","title":f"章 {i} #1","video":v.name,"srt":s.name})
            manifest=root/"manifest.json";manifest.write_text(json.dumps({"chapters":chapters}))
            out=root/"assembled";r=a.assemble(manifest,out)
            self.assertEqual(r["frames"],78)
            self.assertEqual(r["chapters"][1]["startFrame"],31)
            self.assertIn("00:00:01,133 --> 00:00:01,833",(out/"assembled.srt").read_text())
            self.assertEqual(a.probe(out/"assembled.mp4")["chapters"][1]["tags"]["title"],"章 1 #1")
            # Copy-mode proof: compare decoded source/output frames across the seam.
            def hashes(*paths):
                result=[]
                for path in paths:
                    raw=subprocess.check_output(["ffmpeg","-v","error","-i",str(path),"-map","0:v:0","-f","framemd5","-"],text=True)
                    result.extend(l.split(",")[-1].strip() for l in raw.splitlines() if l and not l.startswith("#"))
                return result
            self.assertEqual(hashes(root/"0.mp4",root/"1.mp4"),hashes(out/"assembled.mp4"))
            with self.assertRaisesRegex(ValueError,"already exists"): a.assemble(manifest,out)
            chapters[1]["id"]="c0";manifest.write_text(json.dumps({"chapters":chapters}))
            with self.assertRaisesRegex(ValueError,"duplicate"): a.assemble(manifest,root/"invalid")

    def test_subtitle_validation(self):
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)/"a.srt";p.write_text("1\n00:00:00,100 --> 00:00:02,000\nx\n")
            with self.assertRaisesRegex(ValueError,"outside"):a.read_srt(p,1000,0)

if __name__=="__main__":unittest.main()
