"""python3 engine/join.py stories/<id> plan.json   join several voice takes into voice.mp3 + words.json (+ ch.json), for long videos
plan.json: {"gap":0.9, "takes":[["raw/v0.mp3","raw/w0.json"],...], "chapters":[{"take":0,"first":"Go back to","name":"THE START","gap":3},...]}
  first = the first words of the chapter as transcribed; gap = silence before it (optional per chapter).
Word timestamps run a little late, so cutting on them leaves the start of the next word behind, which sounds like a stutter.
This cuts only in the middle of a real silence. `bad_cuts` is also run by preflight."""
import sys,os,json,re,subprocess
import numpy as np
SR=44100;H=SR//100
def load(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32)
def level(au): return 20*np.log10(np.array([np.sqrt(np.mean(au[i:i+H]**2)) for i in range(0,len(au)-H,H)])+1e-6)
def bad_cuts(au):
    """times where speech is chopped: full digital silence with sound right beside it"""
    db=level(au);o=[];s=None;n=len(db)
    for i in range(n+1):
        z=i<n and db[i]<-100
        if z and s is None: s=i
        if not z and s is not None:
            if i-s>=8 and ((s>3 and db[s-3:s].max()>-70) or (s>3 and i<n-3 and db[i:i+2].max()>-45)): o.append(round(s/100,2))
            s=None
    return o
def quiet_cut(db,t,back):
    """middle of the longest quiet stretch between `back` and just after t"""
    a,b=int(back*100),min(len(db),int((t+.06)*100));best=(0,0);s=None
    for i in range(a,b+1):
        q=i<b and db[i]<-62
        if q and s is None: s=i
        if not q and s is not None:
            if i-s>best[0]: best=(i-s,(s+i)/2/100)
            s=None
    if best[0]<8: sys.exit(f'no clean silence before {t:.2f}s; split the take somewhere else')
    return best[1]
if __name__=='__main__':
    D,P=sys.argv[1],json.load(open(sys.argv[2]));B=os.path.dirname(os.path.abspath(sys.argv[2]));N=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
    sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));T=[]
    for m,w in P['takes']:
        x=json.load(open(os.path.join(B,w)));x=x['words'] if isinstance(x,dict) else x;o=[];skip=False
        for v in x:
            t=v.get('text','').strip()
            if v.get('type')!='word' or not t: continue
            if t[0]=='[': skip=True
            if skip: skip=']' not in t;continue
            o.append(dict(w=t,a=v['start'],b=v['end']))
        au=load(os.path.join(B,m));T.append((au,level(au),o))
    C=P['chapters'];pts=[]
    for c in C:
        au,db,W=T[c['take']];k=[N(x) for x in c['first'].split()];j=[i for i in range(len(W)) if [N(x['w']) for x in W[i:i+len(k)]]==k]
        if len(j)!=1: sys.exit(f"'{c['first']}' found {len(j)} times in take {c['take']}")
        j=j[0];pts.append((j,0 if j==0 else quiet_cut(db,W[j]['a'],W[j-1]['a'])))
    out=[];words=[];ch=[];pos=0
    for n,c in enumerate(C):
        au,db,W=T[c['take']];j,c0=pts[n];last=n+1==len(C) or C[n+1]['take']!=c['take'];j1,c1=(len(W),len(au)/SR) if last else pts[n+1]
        seg=au[int(c0*SR):int(c1*SR)].copy();f=int(.01*SR);seg[:f]*=np.linspace(0,1,f);seg[-f:]*=np.linspace(1,0,f);d=level(seg);on=np.where(d>-50)[0];lead,tail=on[0]/100,len(d)/100-on[-1]/100
        if n:
            g=c.get('gap',P.get('gap',.9));pad=g-ptail-lead
            if pad>0: out.append(np.zeros(int(pad*SR),np.float32));pos+=len(out[-1])
        ch.append(dict(i=n,name=c.get('name',''),t=round(pos/SR+lead,3)))
        words+=[dict(w=w['w'],a=round(w['a']-c0+pos/SR,3),b=round(w['b']-c0+pos/SR,3),c=n) for w in W[j:j1]];out.append(seg);pos+=len(seg);ptail=tail
    au=np.concatenate(out);bad=bad_cuts(au)
    if bad: sys.exit(f'chopped speech at {bad}')
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',D+'/voice.mp3'],input=au.tobytes(),check=True)
    json.dump(words,open(D+'/words.json','w'));json.dump(ch,open(D+'/ch.json','w'));print(f'{len(C)} chapters, {len(words)} words, {len(au)/SR:.1f}s, no chopped speech')
