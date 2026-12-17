"""python3 engine/preflight.py stories/<id>  -> must print PASS before anything is uploaded."""
import sys,os,re,json,glob,subprocess
D=os.path.abspath(sys.argv[1]);R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));bad=[]
def need(ok,m):
    if not ok: bad.append(m)
rd=lambda p:open(p).read() if os.path.exists(p) else ''
m=json.loads(rd(D+'/meta.json') or '{}');st=json.loads(rd(D+'/story.json') or '{}');de=m.get('description','')
need(0<len(m.get('title',''))<=70,'title missing or over 70 characters')
need('made with ai' in de.lower(),'description must say "Made with AI."')
need(1<=len(re.findall(r'#\w+',de))<=5 and '#madewithai' in de.lower(),'1-5 hashtags including #madewithai')
need(8<=len(m.get('tags',[]))<=12,'8-12 tags')
need(m.get('disclosure_review')=='animated-nonrealistic','disclosure_review must be "animated-nonrealistic"; realistic or real-person AI content cannot be posted by this system')
need(len(m.get('takeaway',''))>30,'takeaway: say what a viewer learns that is our own point, not a retelling')
f=rd(D+'/facts.md');rows=[l for l in f.splitlines() if l.startswith('|')][2:]
need(len(rows)>=4 and len(set(re.findall(r'https?://([^/\s)]+)',f)))>=2,'facts.md needs 4+ claims and 2+ different source sites')
# legal and terms review: each answer is a real finding about THIS video
rv=m.get('review',{})
for k in ('defamation','trademark_copyright','likeness_quotes','youtube_terms','title_honest'): need(len(str(rv.get(k,'')))>=25,f'meta.json review.{k}: write what was checked and found')
need(rv.get('risk')=='low','review.risk must honestly be "low"; otherwise change the story or drop it')
norm=lambda s:re.findall(r"[a-z0-9']+",re.sub(r'\[.*?\]','',s).lower())
def grams(s,n=5): w=norm(s);return {tuple(w[i:i+n]) for i in range(len(w)-n+1)}
lines=lambda s:{l.strip() for l in s.splitlines() if len(l.strip())>60}
a,b=grams(rd(D+'/script.txt')),lines(rd(D+'/scenes.js'));need(len(a)>60,'script.txt missing or very short');need(len(b)>5,'scenes.js missing')
for o in glob.glob(R+'/stories/*'):
    if os.path.abspath(o)==D: continue
    x=len(a&grams(rd(o+'/script.txt')))/max(1,len(a));y=len(b&lines(rd(o+'/scenes.js')))/max(1,len(b))
    need(x<.05,f'script repeats {os.path.basename(o)} ({x:.0%})');need(y<.15,f'scenes reuse {os.path.basename(o)} ({y:.0%})')
# voice, captions and script must agree
import difflib,numpy as np
w=json.loads(rd(D+'/words.json') or '[]')
if w and os.path.exists(D+'/voice.mp3'):
    sc=norm(rd(D+'/script.txt'));cp=norm(' '.join(x['w'] for x in w));r=difflib.SequenceMatcher(None,sc,cp,autojunk=False).ratio();need(r>.85,f'captions differ from the script ({r:.0%} match)')
    au=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',D+'/voice.mp3','-ac','1','-ar','16000','-f','s16le','-']),np.int16)/32768;T=len(au)/16000
    on=[np.sqrt(np.mean(au[int(x['a']*16000):max(int(x['b']*16000),int(x['a']*16000)+800)]**2) or 0)>.012 if x['a']<T else False for x in w];need(np.mean(on)>.92,f'only {np.mean(on):.0%} of captions fall on speech')
    from join import load,bad_cuts
    bc=bad_cuts(load(D+'/voice.mp3'));need(not bc,f'speech is chopped at {bc} s (sounds like a stutter); rejoin the takes with engine/join.py')
    need(w[-1]['b']<=T+.3 and 0<=st.get('duration',0)-T<1.5,f'video length {st.get("duration")} does not fit the voice {T:.1f}s')
else: need(False,'voice.mp3 or words.json missing')
v=D+'/build/video.mp4'
if os.path.exists(v):
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',v]));need(abs(d-st.get('duration',0))<.3,'length differs from story.json');need(os.path.getsize(v)<95e6,'over 95 MB')
else: need(False,'build/video.mp4 missing')
print('\n'.join('FAIL: '+x for x in bad) or 'PASS');sys.exit(bool(bad))
