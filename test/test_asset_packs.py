import hashlib
import json
from pathlib import Path
import struct
import sys
import tempfile
import unittest
import wave
import zipfile
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"scripts"))
from import_asset_packs import import_packs, read_pack

class TestPacks(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root=Path(self.tmp.name)
        (self.root/"assets").mkdir()
        (self.root/"assets/manifest.json").write_text('{"version":1,"assets":[],"actors":[]}')
        wav=self.root/"fixture.wav"
        with wave.open(str(wav),"wb") as w:
            w.setparams((1,2,8000,800,"NONE","not compressed"))
            w.writeframes(b"".join(struct.pack("<h",1000 if i%16<8 else -1000) for i in range(800)))
        self.data=wav.read_bytes()
    def pack(self,name,aid,mutate=None,extra=None):
        p=self.root/(name+".zip")
        doc={"version":1,"packId":name,"revision":1,"assets":[{"id":aid,"kind":"sfx","file":"files/test.wav","sha256":hashlib.sha256(self.data).hexdigest(),"name":"Test","source":"fixture","license":"original","credit":"ORPHEUS","description":"Test audio","tags":["test"]}]}
        if mutate:mutate(doc)
        with zipfile.ZipFile(p,"w") as z:
            z.writestr("pack.json",json.dumps(doc));z.writestr("files/test.wav",self.data)
            if extra:z.writestr(extra,b"x")
        return p
    def test_multiple_packs_and_repeat(self):
        a=self.pack("one","tone-one");b=self.pack("two","tone-two")
        r=import_packs([a,b],self.root)
        self.assertEqual(len(r),2);self.assertAlmostEqual(r[0]["duration"],.1,places=2)
        self.assertTrue((self.root/"assets-local/asset-catalog.html").exists())
        self.assertEqual(import_packs([a,b],self.root),r)
        with self.assertRaises(ValueError):import_packs([a],self.root)
    def test_reject_duplicates(self):
        a=self.pack("one","tone");b=self.pack("two","tone")
        with self.assertRaises(ValueError):import_packs([a,b],self.root)
        self.assertFalse((self.root/"assets-local/library-manifest.json").exists())
    def test_bad_zip_and_checksum(self):
        for extra in ["../evil","unexpected.txt"]:
            p=self.pack("one","tone",extra=extra)
            with self.assertRaises(ValueError):import_packs([p],self.root)
        p=self.pack("one","tone",lambda d:d["assets"][0].update(sha256="bad"))
        with self.assertRaises(ValueError):import_packs([p],self.root)
    def test_pack_metadata_validation(self):
        for patch in [{"id":"../bad"},{"kind":"character"},{"license":""},{"file":"../test.wav"}]:
            p=self.pack("one","tone",lambda d:d["assets"][0].update(patch))
            with self.assertRaises(ValueError):import_packs([p],self.root)
if __name__=="__main__":unittest.main()
