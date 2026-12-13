"""Decode the actual deliverable and compare every spoken cue against its source."""
import wave,subprocess,json,numpy as np,hashlib
from pathlib import Path
t=json.load(open('out/stage-timeline.json'));s=json.load(open('out/timeline.json'))['scenes']
caps=sorted([x for x in t['layers'] if 'captionLines'in x],key=lambda x:x['speechRef'])
f='out/stage.mp4'
meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_chapters','-show_format','-of','json',f]))
assert len(meta['chapters'])==7
pcm=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-map','0:a:0','-ar','24000','-ac','1','-f','s16le','-']),'<i2').astype('f')
sync=[];frames=[]
sub=Path('out/stage.srt').read_text().strip().split('\n\n')
assert len(sub)==len(t['speech'])==len(s)==len(caps)==154
timeline=json.load(open('out/exposure.json'))
for i,l in enumerate(t['speech']):
 cap=caps[i];assert cap['from']==l['from'] and cap['to']>=l['to']
 assert s[i]['text']==l['text']==cap['text']==sub[i].splitlines()[2]==''.join(g['text']for row in cap['captionLines']for g in row)
 for row in timeline[i]:
  assert row[0][0]=='image'
  for layer in row:
   if layer[0]=='portrait' and layer[1][0]!=l['speaker']:assert layer[1].endswith('closed')
 with wave.open('public/'+l['audio']) as w:v=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype('f')
 a=pcm[l['from']*800:l['to']*800]
 cc=float(v@a/np.linalg.norm(v)/np.linalg.norm(a))
 assert cc>.80,(i,cc)
 sync.append(cc);frames.append((l['from']+l['to'])//2)
print('corr',min(sync),sum(sync)/len(sync),flush=True)
out=Path('out/review');out.mkdir(exist_ok=True)
expr='+'.join('eq(n\\,%s)'%x for x in frames)
terms=expr.split('+');expr='+'.join('('+'+'.join(terms[i:i+12])+')' for i in range(0,len(terms),12))
subprocess.run(['ffmpeg','-v','error','-xerror','-threads','4','-i',f,'-an','-vf','select='+expr+',scale=480:270','-fps_mode','vfr','-q:v','2','-start_number','0','-y','out/review/%03d.jpg'],check=True)
from PIL import Image
assert len(list(out.glob('*.jpg')))==154
diffs=[]
for i in range(154):
 a=Image.open(out/('%03d.jpg'%i));b=Image.open('out/frames/%03d.jpg'%i).resize(a.size)
 diffs.append(float(np.mean(np.abs(np.asarray(a).astype(float)-np.asarray(b)))))
print('image mean abs error',np.mean(diffs),sorted(enumerate(diffs),key=lambda p:-p[1])[:7])
report=dict(sha256=hashlib.sha256(Path(f).read_bytes()).hexdigest(),chapters=meta['chapters'],samples=len(sync),maxCaptionLines=max(len(l['captionLines']) for l in caps),minCorrelation=min(sync),meanCorrelation=sum(sync)/len(sync),pictureMAE=diffs,correlations=sync,frameSamples=frames)
Path('out/audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=1))
