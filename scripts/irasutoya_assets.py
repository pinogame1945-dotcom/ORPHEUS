"""Project-specific Irasutoya asset acquisition; no crawling or redistribution."""
import argparse
import hashlib
import json
import re
import tempfile
import time
import urllib.request
import urllib.robotparser
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, urljoin, quote
from import_asset_packs import probe, require

TERMS="https://www.irasutoya.com/p/terms.html"
FAQ="https://www.irasutoya.com/p/faq.html"
UA="ORPHEUS-AssetFetcher/0.16.1"
SITE={"www.irasutoya.com","irasutoya.com"}
CDN={"blogger.googleusercontent.com","1.bp.blogspot.com","2.bp.blogspot.com","3.bp.blogspot.com","4.bp.blogspot.com"}
KINDS={"background","character","prop","evidence","image"}

def safe_url(url,hosts):
    p=urlsplit(url)
    require(p.scheme=="https" and p.hostname in hosts and p.netloc==p.hostname and not p.fragment,"Unapproved URL")
    return p

def page_url(url):
    p=safe_url(url,SITE)
    require(re.fullmatch(r"/[0-9]{4}/[0-9]{2}/[A-Za-z0-9_-]+\.html",p.path) is not None,"Use official article URL")
    return "https://www.irasutoya.com"+p.path

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):
        return None
OPENER=urllib.request.build_opener(NoRedirect())
def get(url,hosts,limit):
    safe_url(url,hosts)
    with OPENER.open(urllib.request.Request(url,headers={"User-Agent":UA}),timeout=25) as r:
        require(r.status==200,"Unexpected response")
        data=r.read(limit+1)
        require(len(data)<=limit,"Response too large")
        return data,r.headers.get_content_type()

def permitted(url,hosts):
    p=safe_url(url,hosts)
    data,_=get("https://"+p.hostname+"/robots.txt",hosts,512*1024)
    robot=urllib.robotparser.RobotFileParser()
    robot.parse(data.decode("utf-8").splitlines())
    require(robot.can_fetch(UA,url),"Request disallowed by robots.txt")
    time.sleep(max(1,robot.crawl_delay(UA) or 0))

class Article(HTMLParser):
    def __init__(self,url):
        super().__init__(convert_charrefs=True)
        self.url=url;self.depth=0;self.stack=[];self.images=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=="div":
            self.stack.append(self.depth)
            if self.depth or "post-body" in a.get("class","").split():self.depth+=1
        if tag=="img" and self.depth:
            url=urljoin(self.url,a.get("src",""))
            try:
                p=safe_url(url,CDN)
                if not re.search(r"\.(png|jpe?g|webp)(?:$|[?=])",p.path+"?"+p.query,re.I):return
            except ValueError:return
            if url not in self.images:self.images.append(url)
    def handle_endtag(self,tag):
        if tag=="div" and self.stack:self.depth=self.stack.pop()
    def handle_startendtag(self,tag,attrs):
        self.handle_starttag(tag,attrs);self.handle_endtag(tag)

def parse_article(html,url):
    p=Article(page_url(url));p.feed(html)
    return p.images

def inspect(url):
    url=page_url(url)
    permitted(url,SITE)
    data,mime=get(url,SITE,3*1024**2)
    require(mime=="text/html","Expected article HTML")
    images=parse_article(data.decode("utf-8",errors="replace"),url)
    require(images,"No supported article images; inspect manually")
    return {"source":url,"images":[{"index":i,"url":v} for i,v in enumerate(images)]}

def search(query,manifest):
    require(0<len(query.strip())<=100,"Invalid keyword")
    found=[]
    for a in manifest.get("assets",[]):
        hay=" ".join(str(a.get(k,"")) for k in ("id","name","description","usage","tags")).casefold()
        score=sum(t.casefold() in hay for t in query.split())
        if score:found.append((score,a))
    return {"query":query,"localMatches":[a for _,a in sorted(found,key=lambda x:(-x[0],x[1]["id"]))[:12]],
            "officialSearch":"https://www.irasutoya.com/search?q="+quote(query),"webSearchQuery":"site:irasutoya.com "+query}

def prepare(source,data,kind,description,tags,project,original_url=None,root=Path("assets-local/external")):
    source=page_url(source)
    require(kind in KINDS and 0<len(data)<=8*1024**2,"Invalid image")
    require(re.fullmatch(r"[A-Za-z0-9_-]{1,64}",project) is not None,"Invalid project ID")
    require(0<len(description.strip())<=100 and len(tags)<=30 and all(0<len(t)<=100 for t in tags),"Invalid metadata")
    digest=hashlib.sha256(data).hexdigest()
    if data.startswith(b"\x89PNG\r\n\x1a\n"):ext=".png"
    elif data.startswith(b"\xff\xd8\xff"):ext=".jpg"
    elif data.startswith(b"RIFF") and data[8:12]==b"WEBP":ext=".webp"
    else:raise ValueError("Unsupported image")
    aid="irasutoya-"+digest[:24]
    dest=root/project/aid
    require(not dest.exists(),"Image already prepared")
    with tempfile.TemporaryDirectory() as tmp:
        f=Path(tmp)/("image"+ext);f.write_bytes(data);probe(f,kind)
    file="files/"+aid+ext
    record={"id":aid,"kind":kind,"file":file,"name":description,"description":description,"tags":tags,"source":source,
            "license":"Irasutoya terms: "+TERMS+" ; FAQ: "+FAQ,"credit":"いらすとや / みふねたかし",
            "provider":"irasutoya","sourceAssetKey":digest,"sha256":digest,"original":{"url":original_url,"sha256":digest}}
    (dest/"files").mkdir(parents=True)
    (dest/file).write_bytes(data)
    (dest/"pack.json").write_text(json.dumps({"version":1,"packId":aid,"revision":1,"assets":[record]},ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    return {"assetId":aid,"metadata":str(dest/"pack.json"),"project":project}

def main():
    p=argparse.ArgumentParser()
    sub=p.add_subparsers(dest="action",required=True)
    s=sub.add_parser("search");s.add_argument("query");s.add_argument("--manifest",type=Path,default=Path("assets-local/library-manifest.json"))
    s=sub.add_parser("inspect");s.add_argument("url")
    for action in ("fetch","register"):
        s=sub.add_parser(action);s.add_argument("url");s.add_argument("--project",required=True);s.add_argument("--description",required=True)
        s.add_argument("--kind",choices=sorted(KINDS),default="image");s.add_argument("--tag",action="append",default=[]);s.add_argument("--ack-terms",action="store_true")
        if action=="fetch":s.add_argument("--index",type=int,required=True)
        else:s.add_argument("image",type=Path)
    a=p.parse_args()
    if a.action=="search":
        m=a.manifest if a.manifest.exists() else Path("assets/manifest.json")
        result=search(a.query,json.loads(m.read_bytes()))
    elif a.action=="inspect":result=inspect(a.url)
    else:
        require(a.ack_terms,"Review official terms and confirm project-specific use")
        if a.action=="fetch":
            c=inspect(a.url);require(0<=a.index<len(c["images"]),"Invalid selected index")
            url=c["images"][a.index]["url"];permitted(url,CDN)
            data,mime=get(url,CDN,8*1024**2);require(mime in ("image/png","image/jpeg","image/webp"),"Unexpected image MIME")
        else:url=None;data=a.image.read_bytes()
        result=prepare(a.url,data,a.kind,a.description,a.tag,a.project,url)
    print(json.dumps(result,ensure_ascii=False,indent=2))
if __name__=="__main__":main()
