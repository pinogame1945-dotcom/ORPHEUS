import re,json
from pathlib import Path
d=Path(__file__).parent
raw=Path('out/input.md').read_text()
codes={'一時間':'1時間','二百個':'200個','十一時':'11時','二回':'2回','百一個':'101個','百個':'100個','一個':'1個','一つ':'1つ','二つ':'2つ','一軒':'1軒','一トン':'1トン'}
acts=['normal-neutral','normal-point','normal-think','happy-raise','happy-neutral','angry-point','surprised-raise','confused-think','panic-raise','confused-neutral','happy-whisper','surprised-neutral','angry-neutral','normal-whisper']
def role(n):
 e,p=acts[n].split('-');return dict(emotion=e,pose=p,motion='bounce' if n in (3,6) else 'shake' if n==8 else 'none')
s=[];script=[]
def indices(t):return set(map(int,t.split()))
a=[(3,'0 2 4 9 12 27 31 38 56 62 68 70 79 87 99 121 128 130 139 147 162 170 177 189 193 195'),(8,'16 20 50 52 60 66 86 101 149 166 174'),(6,'15 19 22 33 48 64 105 114 116 124 134 144 160 176'),(4,'1 3 5 7 10 54 58 72 74 78 82 88 103 108 119 140 158 164 172 179 181 187 191 194'),(10,'42 73 84 122 131 153'),(9,'13 14 17 18 21 23 35 46 49 51 61 63 65 80 83 85 90 107 123 135 142 148 163 173'),(2,'6 8 11 25 29 36 39 57 67 76 89 91 93 95 109 120 126 136 138 146 151 155 183 185 186 192')]
b=[(5,'21 28 59 85 148'),(6,'14 49 63 80 99 147 173'),(4,'1 5 11 54 68 71 87 94 102 108 115 125 137 143 150 161 175 182 188 190 194 195'),(7,'6 8 17 23 33 39 46 50 56 61 65 76 81 83 89 104 110 116 123 132 135 141 146 159 163 165 171 184 192'),(10,'3 60 74 82 101 122 164 172 191 193'),(12,'18 27 58 84 99 124 140 149 166'),(2,'9 13 16 19 20 29 48 52 62 64 67 70 79 86 109 134 142 152 170 176 183 185 187')]
def pick(c,deflt):return next((n for n,v in c if i in indices(v)),deflt)
for row in raw.splitlines():
 if row.startswith('## '):ch=row[3:];script.append('\n## '+ch+'\n');continue
 if not row.startswith(('ずんだもん：','めたん：')):continue
 name,line=row.split('：',1);i=len(s);z=name=='ずんだもん';text=line
 for x,y in codes.items():text=text.replace(x,y)
 script.append(name+'：'+text+'\n')
 read=line.replace('金を払','かねを払').replace('おかね','おかね').replace('VPN','ブイピーエヌ').replace('正午','しょうご').replace('一軒','いっけん').replace('開けなく','ひらけなく').replace('開かない','ひらかない').replace('保存','ほぞん').replace('最終版','さいしゅうばん').replace('一体','いったい').replace('被害','ひがい').replace('他人','たにん').replace('二重恐喝','にじゅうきょうかつ').replace('復元','ふくげん').replace('一個','いっこ').replace('百いっこ','ひゃくいっこ').replace('十一時','じゅういちじ').replace('二百個','にひゃっこ').replace('百個','ひゃっこ').replace('餅屋','もちや').replace('餅','もち').replace('台帳','だいちょう')
 slow=i in indices('13 19 24 50 64 67 80 83 84 85 113 123 148 165 166 173 184 187 193 194')
 fast=i in indices('2 4 9 12 16 20 27 52 58 62 66 68 79 86 99 101 122 124 140 149 162 174 189 195')
 gap=18 if i in indices('19 51 64 84 85 123 147 166 173 187 193') else 9 if i in indices('5 11 17 23 24 45 57 70 78 86 90 95 104 110 119 125 133 138 139 145 151 157 169 176 182 188') else 3
 if i==195:gap=110
 s.append(dict(text=text,reading=read,visual='intro',speaker='a' if z else 'b',part=ch,gap=gap,prosody=dict(speedScale=1.02 if slow else 1.21 if fast else 1.12 if z else 1.10,prePhonemeLength=.055,postPhonemeLength=.075,intonationScale=1.15 if z else 1.05,pitchScale=.015 if fast else -.018 if slow else 0),stage=dict(a=role(pick(a,7 if not z and i%3==0 else 0)),b=role(pick(b,0 if z or i%2 else 1)))))
assert len(s)==196
(d/'NOON-3.md').write_text('# 正午までに、餅を届けろ！　NOON-3\n'+'\n'.join(script))
Path('out/noon.json').write_text(json.dumps(dict(title='正午までに、餅を届けろ！',scenes=s),ensure_ascii=False))
