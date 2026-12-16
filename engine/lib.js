// Drawing kit: palette P, easings, shapes, big() and cub() generic bikes, rider(), rays, dots, smoke, paper grain.
const W=STORY.w||1080,H=STORY.h||1920,cv=document.getElementById('c');cv.width=W;cv.height=H;const g=cv.getContext('2d');
const P={paper:'#F4E7CC',ink:'#1D2330',red:'#D6412B',teal:'#2E7D84',deep:'#153C45',mus:'#EBAE34',sky:'#A5D0C6',steel:'#8C949B',lite:'#CDD0CB',brown:'#8A5232',skin:'#E8B48C',skin2:'#9C6240'};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),pr=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const eo=x=>1-Math.pow(1-x,3),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const back=x=>{const c=1.9;return x<=0?0:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const pop=(t,a,d=.32)=>t<a?0:back(pr(t,a,a+d));
const lerpC=(a,b,k)=>{const f=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=f(a),B=f(b);return`rgb(${A.map((v,i)=>Math.round(mix(v,B[i],k))).join()})`};
function bg(c){g.fillStyle=c;g.fillRect(-200,-200,W+400,H+400)}
function pa(d,f,s,w){const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(p)}}
function ci(x,y,r,f,s,w){g.beginPath();g.arc(x,y,Math.max(0,r),0,7);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}}
function rr(x,y,w,h,r,f,s,lw){g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw;g.stroke()}}
function ln(pts,c,w){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()}
function tx(s,x,y,size,c,font='Anton',al='center'){g.font=`${size}px "${font}"`;g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=c;g.fillText(s,x,y)}
function at(x,y,s,r,fn,sy){g.save();g.translate(x,y);g.rotate(r||0);g.scale(s,sy===undefined?s:sy);fn();g.restore()}
function rays(x,y,c,rot,n=18){g.fillStyle=c;for(let i=0;i<n;i++){const a=rot+i*2*Math.PI/n,b=a+Math.PI/n;g.beginPath();g.moveTo(x,y);g.lineTo(x+2400*Math.cos(a),y+2400*Math.sin(a));g.lineTo(x+2400*Math.cos(b),y+2400*Math.sin(b));g.fill()}}
function dots(x0,y0,x1,y1,c,rad,step=26){g.fillStyle=c;g.beginPath();let r=0;for(let y=y0;y<y1;y+=step*.5,r++)for(let x=x0+(r%2)*step/2;x<x1;x+=step){const q=rad((x-x0)/(x1-x0),(y-y0)/(y1-y0))*step*.5;if(q>.8){g.moveTo(x+q,y);g.arc(x,y,q,0,7)}}g.fill()}
function smoke(x,y,t,c,n=6,sp=1,spread=1){for(let i=0;i<n;i++){const k=((t*.55*sp+i/n)%1+1)%1;g.globalAlpha=cl((1-k)*1.6)*cl(k*8);ci(x+Math.sin(i*7.3+t)*36*k*spread+(i%2?60:-40)*k*spread,y-320*k,16+70*k,c)}g.globalAlpha=1}
function wheel(x,y,r,rot,tw){ci(x,y,r-tw/2,null,P.ink,tw);ci(x,y,r-tw-3,null,P.lite,8);g.save();g.translate(x,y);g.rotate(rot);g.strokeStyle=P.steel;g.lineWidth=3;g.beginPath();for(let i=0;i<14;i++){const a=i*Math.PI/7,b=a+(i%2?.35:-.35);g.moveTo(14*Math.cos(a),14*Math.sin(a));g.lineTo((r-tw-5)*Math.cos(b),(r-tw-5)*Math.sin(b))}g.stroke();g.restore();ci(x,y,r*.2,P.steel);ci(x,y,r*.09,P.ink)}
function arc(x,y,r,a,b,c,w){g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke()}
function shadow(w){g.globalAlpha=.28;g.beginPath();g.ellipse(0,4,w,16,0,0,7);g.fillStyle=P.ink;g.fill();g.globalAlpha=1}
// generic big roadster, ground at y=0, faces right
function big(rot,col,flat){const K=flat;const c=x=>K||x;shadow(340);
 ln([[-95,-135],[-215,-125]],c(P.ink),20);
 if(K){ci(-215,-125,112,null,K,26);ci(215,-125,112,null,K,26)}else{wheel(-215,-125,125,rot,26);wheel(215,-125,125,rot,26)}
 ln([[140,-350],[60,-105],[-115,-105],[-95,-300],[140,-350]],c(P.ink),16);
 ln([[-140,-285],[-212,-135]],c(P.steel),18);
 pa('M60 -95C40 -60 0 -62 -60 -66L-320 -78',null,c(P.lite),26);pa('M-150 -70L-325 -80',null,c(P.lite),36);
 rr(-100,-205,165,110,34,c(P.steel));ci(-55,-150,38,c(P.lite));ci(22,-150,28,c(P.ink));
 g.save();g.translate(-12,-200);g.rotate(.12);rr(-38,-120,76,124,8,c(P.steel));for(let i=0;i<6;i++)rr(-62,-112+i*18,124,9,4,c(i%2?P.lite:P.ink));rr(-46,-138,92,24,10,c(P.lite));g.restore();
 ln([[148,-385],[215,-125]],c(P.lite),22);ln([[160,-340],[192,-215]],c(P.ink),32);
 arc(-215,-125,138,-2.95,-.75,c(col),22);arc(215,-125,138,-2.5,-.45,c(col),20);
 pa('M140 -362C90 -440 -40 -425 -72 -322L112 -312Z',c(col));if(!K)pa('M118 -372C70 -415 -10 -405 -40 -360L60 -352Z',P.paper);
 pa('M-62 -340C-110 -366 -230 -362 -272 -332L-256 -298L-60 -304Z',c(P.ink));
 ci(188,-385,42,c(P.ink));ci(202,-385,32,c(P.paper));ln([[146,-395],[104,-470],[52,-462]],c(P.ink),14);rr(-300,-285,26,34,6,c(P.red))}
// generic little step-through
function cub(rot,col='#2E7D84',sh=P.paper){shadow(290);
 wheel(-180,-95,95,rot,22);wheel(180,-95,95,rot,22);
 pa('M60 -84L-70 -70L-262 -78',null,P.lite,22);
 rr(-62,-150,100,74,28,P.steel);rr(20,-140,74,48,8,P.lite);for(let i=0;i<4;i++)rr(30+i*16,-146,7,60,3,P.ink);ci(-25,-112,20,P.lite);
 ln([[152,-350],[182,-95]],col,26);arc(180,-95,108,-2.75,-.35,col,24);
 pa('M0 -262C-110 -285 -240 -268 -292 -140L-262 -128C-240 -200 -120 -215 -92 -118L-40 -112C10 -120 70 -130 100 -170L168 -330L128 -345C100 -230 70 -190 30 -196C10 -205 0 -230 0 -262Z',col);
 pa('M172 -330C120 -300 104 -210 78 -150L22 -86L80 -72C128 -110 150 -200 182 -300Z',sh);
 pa('M20 -276C20 -316 -170 -316 -182 -282C-178 -258 10 -256 20 -276Z',P.ink);
 pa('M128 -362C120 -420 190 -432 206 -388L196 -345Z',col);ci(196,-384,27,P.lite);ci(201,-384,20,'#FFF6DF');
 ln([[150,-400],[112,-432],[84,-428]],P.ink,13);rr(-304,-168,24,32,6,P.red)}
// seated rider on cub coords
function rider(o){const x=o.x||0,s=o.s||1;g.save();g.translate(-70+x,-292);g.scale(s,s);const L=(a,c,w)=>ln(a,c,w);
 const f=o.foot||[92,168];if(o.skirt){L([[70,60],[f[0],f[1]-8]],o.skin,26);pa('M-40 -30L40 -40C80 -30 108 20 104 78L30 92C10 50 -44 40 -52 8Z',o.bot)}else L([[0,-8],[78,18],[f[0]-6,f[1]-8]],o.bot,40);
 L([[f[0]-4,f[1]],[f[0]+24,f[1]+2]],P.ink,24);
 pa('M-38 6C-48 -60 -30 -140 8 -160C44 -150 50 -60 36 4Z',o.top);
 const h=o.hand||[176,-132];L([[10,-128],[70,-84],h],o.top,28);ci(h[0],h[1],16,o.skin);
 L([[14,-160],[18,-180]],o.skin,26);
 if(o.hair=='long')pa('M-34 -216C-40 -260 40 -280 56 -232C40 -210 10 -216 0 -200C0 -160 -60 -130 -66 -160C-40 -170 -34 -190 -34 -216Z',o.hc);
 ci(24,-214,38,o.skin);ci(62,-210,7,o.skin);
 if(o.hair=='short')pa('M-16 -204C-28 -262 50 -282 62 -232C30 -240 8 -232 2 -200Z',o.hc);
 if(o.hair=='long')pa('M-16 -196C-28 -262 50 -280 62 -234C36 -240 14 -230 8 -196Z',o.hc);
 if(o.hair=='scarf'){pa('M-18 -186C-34 -262 50 -284 60 -236C36 -236 24 -220 26 -176Z',o.hc);pa('M-14 -196L-62 -176L-52 -212Z',o.hc)}
 ci(44,-218,4.5,P.ink);arc(44,-202,11,.2,1.5,P.ink,4);g.restore()}
// paper grain
const gr=document.createElement('canvas');gr.width=W+160;gr.height=H+160;{const q=gr.getContext('2d'),im=q.createImageData(gr.width,gr.height);let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<im.data.length;i+=4){const r=R();im.data[i]=im.data[i+1]=im.data[i+2]=r<.5?20:255;im.data[i+3]=r<.012?70:R()*15}q.putImageData(im,0,0)}
