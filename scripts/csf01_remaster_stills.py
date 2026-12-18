import json, subprocess
from pathlib import Path
t=json.load(open('out/timeline.json'))
s={v['id']:v for v in t['scenes']}
d=Path('out/csf01-stills');d.mkdir(exist_ok=True)
for k in ['L00-04','L01-03','L01-10','L01-16','L01-26','L01-29','L01-42','L02-13','L02-24','L02-30','L02-46','L02-49','L02-61','L02-75','L02-79','L02-83']:
    a=s[k];f=a['start']+max(0,a['audioFrames']-8)
    subprocess.run(['ffmpeg','-v','error','-ss',str(f/30),'-i','out/security-class-csf01-remaster.mp4','-frames:v','1','-y',str(d/(k+'.png'))],check=True)
