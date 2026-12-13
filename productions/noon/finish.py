import json,subprocess,hashlib
from pathlib import Path
T=json.load(open('out/stage-timeline.json'))
S=json.load(open('out/timeline.json'))['scenes']
n=T['durationInFrames']
clips=sorted(Path('out/conform').glob('*.mp4'))
assert len(clips)==31
lines=[]
for i,p in enumerate(clips):
 assert p.stem=='%03d'%i
 frames=int(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',p]))
 assert frames==sum(x['audioFrames']+x['gap'] for x in S[i*5:i*5+5])
 lines.append("file 'conform/"+p.name+"'\nduration %.9f\n"%(frames/30))
Path('out/list.txt').write_text(''.join(lines))
meta=';FFMETADATA1\ntitle=正午までに、餅を届けろ！｜ランサムウェア\nartist=ORPHEUS\ncomment=VOICEVOX:ずんだもん / VOICEVOX:四国めたん / 立ち絵：坂本アヒル\n'
chapters=[(l['from'],S[i]['chapter']) for i,l in enumerate(T['speech']) if S[i]['num']!=S[i-1]['num']]
for (start,title),end in zip(chapters,[x[0]for x in chapters[1:]]+[n]):
 meta+='[CHAPTER]\nTIMEBASE=1/30\nSTART=%d\nEND=%d\ntitle=%s\n'%(start,end,title)
Path('out/chapter.txt').write_text(meta)
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i','out/list.txt','-i','out/mix.m4a','-i','out/chapter.txt','-map','0:v:0','-map','1:a:0','-map_metadata','2','-map_chapters','2','-movflags','+faststart','-c','copy','out/stage.mp4'],check=True)
print(hashlib.sha256(Path('out/stage.mp4').read_bytes()).hexdigest())