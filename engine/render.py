"""python3 engine/render.py stories/<id> still 0 2.5 9   -> stories/<id>/build/sheet.png (always look at it)
   python3 engine/render.py stories/<id> full            -> stories/<id>/build/video.mp4 (needs voice.mp3 for sound)
"""
import sys,os,json,base64,subprocess,glob
from playwright.sync_api import sync_playwright
E=os.path.dirname(os.path.abspath(__file__)); D=os.path.abspath(sys.argv[1]); B=D+'/build'; os.makedirs(B,exist_ok=True)
st=json.load(open(D+'/story.json')); words=json.load(open(D+'/words.json')); FPS=30; N=round(st['duration']*FPS)
def page(p):
    exe=next((x for x in (os.environ.get('CHROME_PATH'),'/usr/bin/google-chrome') if x and os.path.exists(x)),None)
    b=p.chromium.launch(executable_path=exe,args=['--no-sandbox']); pg=b.new_page(); err=[]
    pg.on('pageerror',lambda e:err.append(str(e)))
    f=lambda n:base64.b64encode(open(f'{E}/fonts/{n}','rb').read()).decode()
    css=''.join(f'@font-face{{font-family:"{k}";src:url(data:font/ttf;base64,{f(v)})}}' for k,v in (('Anton','Anton-Regular.ttf'),('Archivo Black','ArchivoBlack-Regular.ttf')))
    js='\n'.join(open(x).read() for x in (E+'/lib.js',E+'/core.js',D+'/scenes.js'))
    pg.set_content(f'<style>{css}</style><canvas id=c></canvas>')
    pg.evaluate("async()=>{for(const f of ['Anton','Archivo Black'])await document.fonts.load('50px \"'+f+'\"')}")
    pg.add_script_tag(content=f'const STORY={json.dumps(st)},WORDS={json.dumps(words)};\n{js}')
    if err: sys.exit('JS error: '+'; '.join(err))
    gap=pg.evaluate("()=>{const s=[...S].sort((a,b)=>a[0]-b[0]);let t=0;for(const x of s){if(x[0]-t>.02)return 'no scene between '+t+' and '+x[0];t=Math.max(t,x[1])}return t<STORY.duration-.02?'no scene after '+t:''}")
    if gap: sys.exit('Scene gap: '+gap)
    return b,pg
J="t=>{draw(t);return cv.toDataURL('image/jpeg',.93).slice(23)}"
m=sys.argv[2]
with sync_playwright() as p:
    if m=='still':
        import cv2,numpy as np
        b,pg=page(p); im=[]
        for t in map(float,sys.argv[3:]):
            x=cv2.imdecode(np.frombuffer(base64.b64decode(pg.evaluate(J,t)),np.uint8),1); s=720/max(x.shape[:2]); im.append(cv2.resize(x,None,fx=s,fy=s,interpolation=3))
        while len(im)%5: im.append(im[0]*0)
        cv2.imwrite(B+'/sheet.png',np.vstack([np.hstack(im[i:i+5]) for i in range(0,len(im),5)])); b.close()
    elif m=='part':
        a,z,o=int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]; b,pg=page(p)
        f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','veryfast','-b:v',st.get('bitrate','6M'),'-maxrate','9M','-bufsize','12M','-threads','1',o+'.tmp.mp4'],stdin=subprocess.PIPE)
        for n in range(a,z): f.stdin.write(base64.b64decode(pg.evaluate(J,n/FPS)))
        f.stdin.close(); assert f.wait()==0; os.rename(o+'.tmp.mp4',o); b.close()
if m=='full':
    K=min(os.cpu_count() or 2,4); c=[N*i//K for i in range(K+1)]
    ps=[subprocess.Popen([sys.executable,__file__,D,'part',str(c[i]),str(c[i+1]),f'{B}/p{i}.mp4']) for i in range(K)]
    assert all(x.wait()==0 for x in ps),'render failed'
    open(B+'/l.txt','w').write(''.join(f'file p{i}.mp4\n' for i in range(K)))
    subprocess.check_call(['ffmpeg','-y','-v','error','-f','concat','-i',B+'/l.txt','-c','copy',B+'/silent.mp4'])
    subprocess.check_call([sys.executable,E+'/sound.py',D])
    subprocess.check_call(['ffmpeg','-y','-v','error','-i',B+'/silent.mp4','-i',B+'/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',B+'/video.mp4'])
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',B+'/video.mp4'])); mb=os.path.getsize(B+'/video.mp4')/1e6
    assert abs(d-st['duration'])<.2 and mb<95,(d,mb); print(f'OK {d:.1f}s {mb:.0f}MB')
