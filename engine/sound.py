"""Voice + synthesized effects (cues.json) -> build/mix.wav at about -14 LUFS. No music bed: owner's choice.
cues.json: [{"k":"whoosh","t":3.7,"g":0.16}, {"k":"putt","t":0,"end":2.5,"r0":26,"r1":10,"f":85,"g":0.5}]  kinds: thump whoosh clank swish tick scratch putt"""
import sys,json,subprocess,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
D=sys.argv[1];B=D+'/build';sr=44100;T=json.load(open(D+'/story.json'))['duration'];N=int(T*sr);rng=np.random.default_rng(3);fx=np.zeros(N)
tt=lambda d:np.arange(int(d*sr))/sr
flt=lambda x,f:sosfilt(butter(2,f,'band',fs=sr,output='sos'),x)
def noise(d,lo,hi,dec):t=tt(d);return flt(rng.standard_normal(len(t)),[lo,hi])*np.exp(-t*dec)
def add(x,t,g):
    i=int(t*sr);n=min(len(x),N-i)
    if n>0:fx[i:i+n]+=x[:n]*g
def thump(f=90,d=.3):t=tt(d);return np.sin(2*np.pi*(f*t+f*.06*(1-np.exp(-t*30))))*np.exp(-t*14)+.4*noise(d,200,2500,50)
def whoosh(d=.35):t=tt(d);return flt(rng.standard_normal(len(t)),[400,3500])*np.sin(np.pi*t/d)**2
def clank():x=tt(.5);return sum(np.sin(2*np.pi*f*x) for f in(523,1177,1863))*np.exp(-x*9)/3
K=dict(thump=thump,whoosh=whoosh,clank=clank,swish=lambda:noise(.12,700,4000,22),tick=lambda:noise(.02,1500,5000,180),scratch=lambda:noise(.07,2500,7000,28))
for c in json.load(open(D+'/cues.json')):
    if c['k']=='putt':
        t=c['t']
        while t<c['end']:
            k=(t-c['t'])/(c['end']-c['t']);add(np.sin(2*np.pi*c['f']*tt(.07))*np.exp(-tt(.07)*55)+.5*noise(.07,150,900,60),t,c['g']*min(1,(c['end']-t)*4)*rng.uniform(.8,1.1));t+=1/(c['r0']+(c['r1']-c['r0'])*k)
    else: add(K[c['k']](),c['t'],c['g'])
wavfile.write(B+'/fx.wav',sr,(fx/max(1e-6,np.abs(fx).max())*.9*32767).astype('int16'))
subprocess.check_call(['ffmpeg','-y','-v','error','-i',D+'/voice.mp3','-i',B+'/fx.wav','-filter_complex',f'[0:a]highpass=f=70,apad=whole_dur={T}[v];[1:a]volume=0.26[f];[v][f]amix=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,volume=1.8dB,alimiter=limit=0.82:level=0[o]','-map','[o]','-t',str(T),'-ac','2',B+'/mix.wav'])
