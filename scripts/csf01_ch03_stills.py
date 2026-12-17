import json, subprocess
from pathlib import Path
t=json.load(open('out/timeline.json'))
s={v['id']:v for v in t['scenes']}
d=Path('out/ch03-stills');d.mkdir(exist_ok=True)
for k in ['L03-09','L03-18','L03-25','L03-38','L03-45','L03-46','L03-48','L03-49','L03-53','L03-54','L03-60','L03-63','L03-69']:
    a=s[k];f=a['start']+max(0,a['frames']-2)
    subprocess.run(['ffmpeg','-v','error','-ss',str(f/30),'-i','out/security-class-csf01-ch03.mp4','-frames:v','1','-y',str(d/(k+'.png'))],check=True)
