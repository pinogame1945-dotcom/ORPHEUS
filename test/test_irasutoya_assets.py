import sys,unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"scripts"))
from irasutoya_assets import page_url,parse_article,search
class TestExternal(unittest.TestCase):
    def test_article(self):
        u="https://www.irasutoya.com/2021/09/blog-post_757.html"
        h='<img src="https://blogger.googleusercontent.com/logo.png"><div class="post-body"><div><img src="https://blogger.googleusercontent.com/asset.png"><img src="https://other.example/ad.png"></div></div><img src="https://blogger.googleusercontent.com/other.png">'
        self.assertEqual(parse_article(h,u),["https://blogger.googleusercontent.com/asset.png"])
    def test_invalid(self):
        for u in ["http://www.irasutoya.com/2021/09/a.html","https://www.irasutoya.com.evil.test/2021/09/a.html","https://www.irasutoya.com/search?q=x"]:
            with self.assertRaises(ValueError):page_url(u)
    def test_local(self):
        self.assertEqual(search("米袋",{"assets":[{"id":"rice","tags":["米袋"]},{"id":"other"}]})["localMatches"][0]["id"],"rice")
if __name__=="__main__":unittest.main()
