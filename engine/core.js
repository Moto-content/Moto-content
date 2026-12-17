// Captions, scene list and the per-frame draw(t). Scenes live in stories/<id>/scenes.js.
const S=[],SHAKES=[],CX=STORY.cx||W/2,CY=STORY.cy||H*.417,CAPY=STORY.capY||H*.729,CAPW=STORY.capW||W*.713,CAPS=STORY.capSize||84;
const ground=(y,c)=>{g.fillStyle=c;g.fillRect(-200,y,W+400,H)};
// words.json: [{w,a,b,hide?,brk?}]. hide = shown in the art, not as a caption. brk = end the caption group after this word.
const CH=[];{let c=[];const end=()=>{if(c.length)CH.push({c,a:c[0].a-.04});c=[]};WORDS.forEach((o,i)=>{if(o.hide){end();return}const len=c.reduce((n,x)=>n+x.w.length+1,0);if(c.length&&((c.length>=3&&!(o.brk&&c.length<4&&len+o.w.length<=22))||len+o.w.length>22||o.a-c[c.length-1].b>.25))end();c.push(o);if(o.brk||/[.,!?…:;]$/.test(o.w))end()});end();CH.forEach((h,i)=>{const l=h.c[h.c.length-1].b+.2,n=CH[i+1];h.b=n?Math.min(n.a,Math.max(l,n.a-l<.3?n.a:l)):l})}
if(CH[0]&&CH[0].a<.3)CH[0].a=-1;
const clean=w=>w.replace(/[.;:…"“”]+$/,'').replace(/^["“]/,'');
function caps(t){const h=CH.find(h=>t>=h.a&&t<h.b);if(!h)return;let sz=CAPS;const sp=24,F=()=>{g.font=`${sz}px "Archivo Black"`;return h.c.map(o=>g.measureText(clean(o.w)).width)};let ws=F(),w=ws.reduce((a,b)=>a+b,0)+sp*(h.c.length-1);if(w>CAPW){sz*=CAPW/w;ws=F();w=ws.reduce((a,b)=>a+b,0)+sp*(h.c.length-1)}
 const k=h.a<0?1:.88+.12*back(pr(t,h.a,h.a+.14));at(CX,CAPY,k,-.015,()=>{rr(-w/2-34,-74,w+68,132,14,P.ink);let x=-w/2;h.c.forEach((o,i)=>{tx(clean(o.w),x,sz*.28,sz,t>=o.a-.03&&t<o.b+.03?P.mus:P.paper,'Archivo Black','left');x+=ws[i]+sp})})}
function draw(t){g.setTransform(1,0,0,1,0,0);const s=S.find(s=>t>=s[0]&&t<s[1])||S[S.length-1];const k=t<.3?1:1+.05*(1-eo(pr(t,s[0],s[0]+.28)));g.save();g.translate(CX,CY);g.scale(k,k);g.translate(-CX,-CY);let q=0;for(const a of SHAKES)if(t>a&&t<a+.22)q=12*(1-(t-a)/.22);g.translate(Math.sin(t*95)*q,Math.cos(t*80)*q);s[2](t);g.restore();caps(t);const f=STORY.long?0:Math.floor(t*8);g.drawImage(gr,-(f*53%160),-(f*97%160))}
