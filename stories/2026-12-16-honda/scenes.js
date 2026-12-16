// Honda / Super Cub pilot. Each S.push([start,end,draw]) is one scene; times come from words.json.
SHAKES.push(4.75,16.87,26.46,28.21,29.21);
// A hook
S.push([0,3.86,t=>{bg(P.mus);rays(540,800,'#F3C35C',t*.12);ground(1090,P.red);dots(0,1090,1080,1290,P.ink,(x,y)=>.55*(1-y));
 const die=eo(pr(t,2.35,3.2)),sh=Math.sin(t*70)*(3+9*pr(t,2.2,2.6))*(1-die);const x=mix(470,560,eo(pr(t,0,2.4)));
 for(let i=0;i<6;i++){const X=1200-((t*900*(1-die*.9)+i*260)%1500);g.globalAlpha=1-die;rr(X,1130+i%3*34,130,10,5,P.paper);g.globalAlpha=1}
 at(x,1095+sh*.5,1.22,.02*die,()=>big(t*16-die*8,P.red));
 if(t>2.2)smoke(x-10,760,t,P.ink,9,1.5,1.3*pr(t,2.2,3));
 if(t>2.4)for(let i=0;i<7;i++){const k=pr(t,2.4,3);const a=-2.7+i*.38;ln([[x+Math.cos(a)*(180+200*k),820+Math.sin(a)*(180+200*k)],[x+Math.cos(a)*(230+260*k),820+Math.sin(a)*(230+260*k)]],P.ink,14*(1-k)+.1)}
 }]);
S.push([3.86,5.95,t=>{bg(P.sky);const k=t-3.86;ci(760,470,170,P.red);dots(590,300,930,640,P.mus,(x,y)=>Math.hypot(x-.5,y-.5)<.46?.7*(y):0);
 const x=mix(690,430,k/2.1),b=Math.sin(t*3)*10;at(x,930+b,1,Math.sin(t*2.4)*.018,()=>{
  rr(300,-360,90,200,8,P.red);rr(300,-330,90,34,0,P.paper);smoke(345,-370,t,P.ink,5,.7);rr(220,-190,220,200,10,P.paper);for(let i=0;i<3;i++)ci(270+i*60,-130,16,P.deep);
  const cr=(X,Y,w,h)=>{rr(X,Y,w,h,4,P.brown);for(let i=1;i<4;i++)ln([[X+w*i/4,Y+6],[X+w*i/4,Y+h-6]],'#6E3E24',5);rr(X+6,Y+6,w-12,h-12,2,null,'#C98B55',10)};
  cr(-390,-200,290,210);cr(-90,-200,290,210);cr(-250,-400,300,200);at(-100,-268,.22,0,()=>big(0,P.ink,P.paper));
  pa('M-520 0L500 0L440 190L-420 190Z',P.ink);g.fillStyle=P.red;g.fillRect(-432,150,880,44);});
 for(let j=0;j<4;j++){g.beginPath();g.moveTo(-50,H);for(let X=-50;X<=1130;X+=20)g.lineTo(X,1055+j*95+Math.sin(X/70+t*(2+j*.4)+j*2)*16);g.lineTo(1130,H);g.fillStyle=[P.teal,'#256970',P.deep,'#0F2E36'][j];g.fill()}
 const s=t<4.72?0:mix(2.2,1,eo(pr(t,4.72,4.88)));if(s)at(440,395,s,-.13,()=>{g.globalAlpha=pr(t,4.72,4.82);rr(-300,-110,600,190,16,P.paper,P.red,16);tx('SENT BACK',0,42,134,P.red);g.globalAlpha=1})}]);
// B 1959 LA
S.push([5.95,11.6,t=>{bg('#F0B98C');ci(540,800,mix(330,380,pr(t,6,11)),P.red);dots(160,420,920,1060,P.mus,(x,y)=>Math.hypot(x-.5,(y-.58)*.85)<.49?.75*y:0);
 const p=(t-5.95)*9;pa(`M-100 1000L${120-p} 850L${330-p} 940L${560-p} 800L${800-p} 930L${1010-p} 840L1300 980L1300 1200L-100 1200Z`,'#C9653F');
 ground(1090,P.deep);g.fillStyle=P.ink;g.fillRect(-100,1160,1300,800);for(let i=0;i<7;i++)rr(((i*240-(t*60))%1680+1680)%1680-240,1235,120,12,4,P.mus);
 const palm=(x,h,s)=>{const w=Math.sin(t*1.6+x)*12;pa(`M${x-14} 1095Q${x+10} ${1095-h/2} ${x+w} ${1095-h}`,null,P.ink,20*s);for(let i=0;i<7;i++){const a=-2.95+i*.47;const X=x+w,Y=1095-h;pa(`M${X} ${Y}Q${X+Math.cos(a)*110*s} ${Y+Math.sin(a)*110*s-34} ${X+Math.cos(a)*190*s} ${Y+Math.sin(a)*90*s+66*s}Q${X+Math.cos(a)*90*s} ${Y+Math.sin(a)*60*s+12} ${X} ${Y}`,P.ink)}};
 palm(120,560,1);palm(975,640,1.05);palm(880,420,.8);
 const k=pop(t,7.8,.4);if(k>0)at(520,1095,1,0,()=>{g.save();g.scale(1,k);rr(-290,-330,580,330,6,P.paper);g.fillStyle=P.teal;g.fillRect(-310,-350,620,96);tx('MOTORCYCLES',0,-278,66,P.paper);for(let i=0;i<10;i++){g.fillStyle=i%2?P.paper:P.red;g.beginPath();g.roundRect(-290+i*58,-254,58,50,[0,0,26,26]);g.fill()}rr(-262,-186,350,150,4,P.sky);rr(120,-186,130,186,4,P.deep);ci(232,-92,8,P.mus);at(-88,-38,.36,0,()=>big(0,P.red));g.restore()});
 const n=pop(t,6.5,.35),q=io(pr(t,9.35,9.7));if(n>0)at(540,mix(600,480,pr(t,7.6,8)),n*mix(1,.78,pr(t,7.6,8)),-.03,()=>{if(q<.5){at(0,0,1-q*2,0,()=>{tx('1959',8,8,330,P.ink);tx('1959',0,0,330,P.paper)},1)}else at(0,0,q*2-1,0,()=>{tx('GOAL',0,-205,84,P.ink);tx('1,000',8,48,260,P.ink);tx('1,000',0,40,260,P.paper);tx('A MONTH',0,178,84,P.ink)},1)})}]);
// C grid: 3,000 vs 170
S.push([11.6,14.52,t=>{bg(P.paper);const x0=135,y0=470,sx=16.4,sy=12.6;const a=pr(t,11.6,12.5);g.fillStyle='#CDBE9F';for(let r=0;r<60;r++)for(let c=0;c<50;c++){const i=r*50+c;if(i/3000<a)g.fillRect(x0+c*sx,y0+r*sy,11.5,8.6)}
 const n=Math.round(170*eo(pr(t,13.02,13.9)));g.fillStyle=P.red;for(let i=0;i<n;i++)g.fillRect(x0+(i%50)*sx-1,y0+Math.floor(i/50)*sy-1,13.5,10.6);
 tx('GOAL: 3,000',135,330,96,P.ink,'Anton','left');tx('3 MONTHS, ONE BLOCK PER BIKE',137,396,38,P.ink,'Archivo Black','left');
 const k=pop(t,13.02,.3);if(k>0)at(560,880,k,-.04,()=>{rr(-330,-190,660,330,18,P.red);tx('SOLD',0,-80,84,P.mus);tx(String(n),0,114,220,P.paper)})}]);
// D engine
S.push([14.52,17.86,t=>{const h=pr(t,14.9,16.8),dead=t>=16.87;bg(lerpC(P.deep,'#B52F1E',h));rays(500,800,lerpC('#1A4852','#C93B26',h),t*.1,16);
 const ph=dead?16.87*13+.2*eo(pr(t,16.87,17)):t*13,j=dead?Math.sin(t*90)*16*(1-pr(t,16.87,17.25)):Math.sin(t*60)*4*h;
 at(470+j,0,1,0,()=>{const py=560+(1-Math.cos(ph))*95;const fc=lerpC(P.lite,'#FF8A4A',h);
  for(let i=0;i<9;i++)rr(-270,430+i*47,540,24,10,fc);rr(-180,390,360,480,10,lerpC(P.steel,'#E25A34',h));rr(-210,350,420,70,20,fc);rr(-135,420,270,460,0,P.ink);
  ci(0,1010,205,lerpC(P.steel,'#D2512F',h));ci(0,1010,165,P.ink);const cx=Math.sin(ph)*95,cy=1010-Math.cos(ph)*-95;ci(0,1010,135,P.steel);ln([[0,py+60],[cx,Math.min(cy,1105)]],P.lite,40);ci(cx,cy,26,P.mus);
  rr(-130,py,260,120,12,P.paper);for(let i=0;i<3;i++)rr(-130,py+16+i*20,260,8,0,P.ink);ci(0,py+86,18,P.steel);
  if(!dead){g.globalAlpha=.3+.7*(.5+.5*Math.cos(ph));pa(`M-110 425L110 425L60 ${py-8}L0 ${py-36}L-60 ${py-8}Z`,P.mus);g.globalAlpha=1}});
 smoke(470,370,t,dead?P.ink:P.paper,8,1.2,2*h+.3);
 rr(815,390,90,620,45,P.paper);rr(838,414,44,490,22,P.ink);const f=dead?1:h*.95;rr(838,904-480*f,44,480*f+30,22,P.red);ci(860,955,62,P.paper);ci(860,955,46,P.red);for(let i=0;i<6;i++)ln([[915,430+i*90],[940,430+i*90]],P.paper,8);
 if(dead){const k=pr(t,16.87,17.1);ln([[330,520],[420,610],[370,700],[480,800],[430,880]].slice(0,2+Math.floor(k*3)),P.mus,18);for(let i=0;i<10;i++){const a=i*.63;const d=420*eo(k);rr(470+Math.cos(a)*d,700+Math.sin(a)*d,26,26,4,P.mus)}}}]);
// E reveal
S.push([17.86,24.08,t=>{bg(P.deep);pa('M300 -50L780 -50L1000 1100L80 1100Z','#22606A');ground(1090,'#0F2E36');g.fillStyle='#22606A';g.beginPath();g.ellipse(540,1110,460,62,0,0,7);g.fill();
 const z=io(pr(t,21.75,22.35));const r=pr(t,20.08,20.5);
 if(z>0){at(mix(-500,170,z),1070,1.05,0,()=>big(0,P.ink,'#0B232A'));at(mix(1600,935,z),1070,1.05,0,()=>big(0,P.ink,'#0B232A'))}
 const s=mix(1.32,.62,z);if(t>20.0)at(540,1112,s*(1+.08*Math.sin(pr(t,20.1,20.7)*9)*(1-pr(t,20.1,20.7))),0,()=>cub(0,P.red));
 if(r<1)at(540+900*eo(r),1112-700*eo(r),1.32,.5*r,()=>{const w=Math.sin(t*5)*8*(1-r);pa(`M-330 6C-300 -120 -300 -290 -190 -320C-100 -345 0 -330 60 -340C110 -370 110 -470 170 -465C235 -450 250 -330 280 -200C300 -110 ${320+w} -40 330 6C260 -14 230 14 170 0C110 -14 60 12 0 0C-70 -12 -120 14 -190 0C-250 -10 -290 10 -330 6Z`,P.paper);for(const q of[-200,-60,90,210])pa(`M${q} -10Q${q+20+w} -120 ${q+6} -250`,null,'#D8C7A3',10)});
 const k=pop(t,20.75,.32)*(1-pr(t,21.7,21.95));if(k>0)at(540,470,k,-.03,()=>{tx('50cc',9,9,330,P.ink);tx('50cc',0,0,330,P.mus)});
 const q=pop(t,18.9,.3)*(1-pr(t,20,20.15));if(q>0)at(540,460,q,0,()=>tx('?',0,90,330,P.mus));
 if(z>.6)for(let i=0;i<3;i++){const k=pop(t,22.35+i*.12,.25);at(540,590-i*0,k,0,()=>{});}
 }]);
// F street
const camx=t=>1080*(io(pr(t,25.72,26.1))+io(pr(t,27.6,27.9))+io(pr(t,28.56,28.86)));
function shop(x,wall,sign,name,trim,t,ta,deco){g.save();g.translate(x,0);rr(90,400,900,700,0,wall);dots(90,900,990,1100,P.ink,(a,b)=>.35*b);g.fillStyle=trim;g.fillRect(70,370,940,50);rr(140,450,800,130,10,sign);let s=94;g.font=`${s}px Anton`;const w=g.measureText(name).width;if(w>740)s*=740/w;tx(name,540,515+s*.37,s,P.paper);for(let i=0;i<12;i++){g.fillStyle=i%2?P.paper:trim;g.beginPath();g.roundRect(120+i*70,605,70,78,[0,0,34,34]);g.fill()}rr(140,710,560,350,6,'#FBF3DE');rr(140,710,560,350,6,null,P.ink,12);rr(745,710,195,390,6,P.ink);rr(770,740,145,190,4,P.sky);ci(772,975,11,P.mus);deco();
 if(ta){const k=pr(t,ta,ta+.26);if(k>0){const y=mix(300,1150,k*k),b=t>ta+.26?Math.sin(pr(t,ta+.26,ta+.6)*9)*.09*(1-pr(t,ta+.26,ta+.6)):0;g.save();g.translate(430,y);g.scale(1.02*(1+b),1.02*(1-b));cub(0,P.red);g.restore();if(t>ta+.26)for(let i=0;i<6;i++){const q=pr(t,ta+.26,ta+.6);ci(430+(i-2.5)*110*(1+q),1150-30*q,24*(1-q),P.paper)}}}g.restore()}
function biker(x,s,b){at(x,1100,s,0,()=>{shadow(80);ln([[-34,-10],[-28,-190]],'#31476B',56);ln([[34,-10],[28,-190]],'#31476B',56);rr(-70,-26,62,28,10,P.ink);rr(10,-26,62,28,10,P.ink);pa('M-88 -190C-96 -300 -84 -400 0 -404C84 -400 96 -300 88 -190Z',P.ink);pa('M0 -400L-30 -330L0 -196L30 -330Z',P.paper);ln([[-76,-366],[-104,-270],[-20,-264]],P.ink,42);ln([[76,-366],[104,-270],[16,-250]],P.ink,42);for(let i=0;i<4;i++)ci(40,-340+i*36,5,P.lite);rr(-18,-430,36,40,6,P.skin);ci(0,-462,48,P.skin);if(b)pa('M-46 -456C-44 -380 44 -380 46 -456C20 -436 -20 -436 -46 -456Z',P.brown);rr(-40,-480,36,22,8,P.ink);rr(4,-480,36,22,8,P.ink);pa('M-54 -486C-52 -530 52 -530 54 -486L70 -478L-54 -480Z',P.ink)})}
S.push([24.08,30.1,t=>{bg(P.sky);const c=camx(t);for(let i=0;i<6;i++){const X=i*620-c*.35;pa(`M${X} 1100L${X} 330L${X+140} 330L${X+140} 250L${X+330} 250L${X+330} 1100Z`,'#8BBDB4')}
 g.save();g.translate(-c,0);g.fillStyle=P.ink;g.fillRect(-100,1100,4700,900);g.fillStyle='#CDBE9F';g.fillRect(-100,1100,4700,100);for(let i=0;i<23;i++)ln([[i*210,1104],[i*210-30,1196]],'#A89A7C',5);
 shop(0,'#7A3B2A',P.ink,'BIKERS',P.red,t,0,()=>{});at(340,1150,.92,0,()=>big(0,P.ink));biker(690,.95,1);biker(865,1,0);
 shop(1080,P.mus,P.teal,'SPORTING GOODS',P.teal,t,26.2,()=>{ci(230,800,44,P.red);arc(230,800,44,-.5,.5,P.paper,5);ln([[186,800],[274,800]],P.paper,5);ln([[830,1090],[900,730]],P.brown,12)});
 shop(2160,P.teal,P.deep,"MEN'S SHOP",P.deep,t,27.95,()=>{at(240,830,.62,0,()=>{pa('M-80 90L-90 -60L-30 -90L0 -60L30 -90L90 -60L80 90Z',P.ink);pa('M-30 -90L0 30L30 -90L0 -60Z',P.paper);pa('M-8 -60L8 -60L12 10L0 28L-12 10Z',P.red)})});
 shop(3240,P.paper,P.red,'BARBER SHOP',P.red,t,28.95,()=>{g.save();g.beginPath();g.roundRect(950,700,74,300,20);g.fillStyle='#fff';g.fill();g.clip();for(let i=-3;i<9;i++){const y=700+i*60+(t*110)%120;g.fillStyle=i%2?P.red:P.teal;g.beginPath();g.moveTo(950,y);g.lineTo(1024,y-50);g.lineTo(1024,y-22);g.lineTo(950,y+28);g.fill()}g.restore();rr(940,680,94,30,10,P.ink);rr(940,995,94,30,10,P.ink)});
 g.restore();if(t<26.1){const k=pr(t,25,25.25);if(k>0)at(-c,0,1,0,()=>{ln([[170,440],[170+740*k,440+640*k]],P.red,44);const q=pr(t,25.2,25.45);if(q>0)ln([[910,440],[910-740*q,440+640*q]],P.red,44)})}}]);
// G homework
S.push([30.1,34.22,t=>{bg(P.teal);rays(540,800,'#35898F',.1+t*.05,14);const k=eo(pr(t,30.1,30.5));at(530,mix(1800,740,k),1,-.05+.01*Math.sin(t),()=>{g.globalAlpha=.3;rr(-360,-430,760,950,10,P.ink);g.globalAlpha=1;rr(-385,-455,760,950,10,'#FFF8E6');for(let i=0;i<11;i++)ln([[-375,-290+i*72],[365,-290+i*72]],'#A9CFD3',4);ln([[-270,-450],[-270,490]],P.red,4);for(let i=0;i<3;i++)ci(-330,-330+i*330,17,P.teal);
  const h=pr(t,31.95,32.3);if(h>0){g.save();g.beginPath();g.rect(-250,-440,640*h,130);g.clip();tx('HOMEWORK',-240,-330,92,P.ink,'Anton','left');g.restore()}
  const rows=[[560,-218],[480,-146],[590,-74],[300,-2]];const d=pr(t,32.1,34)*4;let tip=[-240,-218];rows.forEach(([w,y],i)=>{const f=cl(d-i);if(f<=0)return;g.beginPath();for(let x=0;x<=w*f;x+=5){const gap=(Math.floor(x/(95+i*9))*(95+i*9)+78)<x;const yy=y-14+Math.sin(x*.2)*13*Math.sin(x*.047+i*2);if(gap||x==0)g.moveTo(-240+x,yy);else g.lineTo(-240+x,yy);tip=[-240+x,yy]}g.strokeStyle='#2B3F73';g.lineWidth=7;g.lineCap='round';g.stroke()});
  const pk=pop(t,31.4,.35);if(pk>0)at(tip[0]+(1-pk)*500,tip[1],1.1,.6,()=>{pa('M0 0L-22 -62L22 -62Z','#F0CFA4');pa('M0 0L-8 -22L8 -22Z',P.ink);rr(-22,-330,44,270,0,P.mus);rr(-22,-360,44,34,0,P.lite);rr(-22,-400,44,44,10,P.red)})});
 }]);
// H line
const Q=WORDS.filter(o=>o.hide);
S.push([34.22,36.86,t=>{bg(P.red);rays(540,780,'#E0543C',t*.15);const L=[['You meet',0,2],['the nicest',2,4],['people',4,5],['on a Honda',5,8]];L.forEach(([s,a,b],i)=>{const sz=[190,200,300,190][i],y=[470,690,985,1200][i];g.font=`${sz}px Anton`;const ws=s.split(' '),sp=sz*.22,ww=ws.map(w=>g.measureText(w).width);let x=540-(ww.reduce((p,q)=>p+q,0)+sp*(ws.length-1))/2;ws.forEach((w,j)=>{const o=Q[a+j],k=pop(t,o.a-.03,.2);if(k>0)at(x+ww[j]/2,y-sz*.4,k,0,()=>{tx(w,7,sz*.4+7,sz,P.ink);tx(w,0,sz*.4,sz,i==2?P.mus:P.paper)});x+=ww[j]+sp})})}]);
// I nicest people
function cross(x,y,r,t,a){const k=pr(t,a,a+.1),q=pr(t,a+.09,a+.19);if(k>0)ln([[x-r,y-r],[x-r+2*r*k,y-r+2*r*k]],P.red,46);if(q>0)ln([[x+r,y-r],[x+r-2*r*q,y-r+2*r*q]],P.red,46)}
S.push([36.86,38.9,t=>{if(t<37.88){bg(P.paper);dots(0,300,1080,1900,'#E2D0A8',(x,y)=>.7*y);at(540,800,pop(t,36.86,.25)*1.05,0,()=>{ln([[-170,-240],[-300,60],[-270,290]],P.ink,130);ln([[170,-240],[300,60],[270,290]],P.ink,130);pa('M-110 -340L110 -340L220 -270L210 300L-210 300L-220 -270Z',P.ink);pa('M-70 -340L0 -200L70 -340Z',P.brown);pa('M-110 -350L-20 -160L-110 -60L-170 -230Z','#39415A');pa('M110 -350L20 -160L110 -60L170 -230Z','#39415A');ln([[30,-150],[50,290]],P.lite,10);for(let i=0;i<9;i++)ln([[26+i*2.2,-130+i*48],[46+i*2.2,-130+i*48]],P.lite,6);rr(-170,60,110,18,6,P.lite);rr(90,60,100,18,6,P.lite);rr(-212,262,424,40,6,'#39415A')});cross(540,800,310,t,37.36)}
 else{bg(P.brown);for(let i=0;i<7;i++)ln([[0,330+i*170],[1080,330+i*170]],'#74432A',8);at(540,790,mix(1.25,1,eo(pr(t,37.88,38.02))),.03,()=>{rr(-330,-440,660,880,6,'#EBD6A6');tx('WANTED',0,-280,170,P.ink);rr(-250,-240,500,520,4,'#CDB27A');ci(0,20,130,P.skin);pa('M-130 30C-140 290 140 290 130 30C60 90 -60 90 -130 30Z',P.ink);rr(-112,-40,104,62,22,P.ink);rr(8,-40,104,62,22,P.ink);pa('M-150 -60C-150 -180 150 -180 150 -60C60 -90 -60 -90 -150 -60Z',P.red);for(let i=0;i<5;i++)ci(-90+i*45,-108-(i%2)*18,8,P.paper);rr(-200,320,400,26,4,P.ink);rr(-140,365,280,20,4,P.ink)});cross(540,790,330,t,38.22)}}]);
S.push([38.9,41.4,t=>{bg(P.sky);ci(850,420,110,P.mus);for(let i=0;i<4;i++){const X=((i*420-t*70)%1680+1680)%1680-300;ci(X,480+i%2*90,50,P.paper);ci(X+60,460+i%2*90,68,P.paper);ci(X+130,485+i%2*90,48,P.paper)}
 pa('M-50 900Q250 720 560 860T1200 820L1200 1400L-50 1400Z','#6FAE97');
 const en=a=>eo(pr(t,a,a+.45)),bob=i=>Math.sin(t*9+i*2)*5,w=t*11;
 g.fillStyle=P.ink;g.fillRect(-50,770,1200,26);g.fillRect(-50,1010,1200,26);
 at(mix(-500,360,en(39.2))+t%1*8,775+bob(1)*.5,.78,0,()=>{rider({x:-92,s:.97,skin:P.skin,hc:P.brown,hair:'long',top:P.mus,bot:P.ink,hand:[92,-92],foot:[70,180]});cub(w,P.red);rider({skin:P.skin,hc:P.ink,hair:'short',top:P.teal,bot:'#31476B'})});
 at(mix(1500,770,en(39.75)),1015+bob(2)*.5,.78,0,()=>{rider({x:-95,s:.72,skin:P.skin2,hc:P.ink,hair:'short',top:P.red,bot:P.ink,hand:[110,-80],foot:[70,180]});cub(w,P.deep);rider({skin:P.skin2,hc:P.ink,hair:'short',top:P.mus,bot:P.ink})});
 g.fillStyle=P.deep;g.fillRect(-50,1262,1200,900);
 at(mix(-500,330,en(40.3)),1266+bob(3)*.5,.8,0,()=>{cub(w,P.red);rider({skin:P.skin,hc:P.teal,hair:'scarf',top:P.paper,bot:P.mus,skirt:1});pa('M196 -352L300 -352L284 -262L212 -262Z',P.brown);ci(224,-362,20,P.red);ci(262,-366,22,'#6FAE97')});
 }]);
// J TV
S.push([41.4,45.1,t=>{bg(P.ink);rays(540,820,'#272F40',t*.06,20);const n=pop(t,41.62,.3);if(n>0)at(540,440,n,0,()=>{tx('1964',7,7,240,P.red);tx('1964',0,0,240,P.paper)});
 const z=mix(.94,1.04,pr(t,41.4,45.1));at(540,860,z,0,()=>{ln([[-300,300],[-350,400]],P.brown,30);ln([[300,300],[350,400]],P.brown,30);ln([[0,-310],[-130,-400]],P.lite,8);ln([[0,-310],[110,-395]],P.lite,8);rr(-430,-310,860,630,50,P.brown);rr(-400,-280,800,570,40,'#6E3E24');g.save();g.beginPath();g.roundRect(-365,-250,570,500,70);g.clip();g.fillStyle='#7F1F1A';g.fillRect(-400,-300,700,600);for(let i=0;i<14;i++){g.fillStyle=i%2?'#A92E22':'#8E251C';g.fillRect(-380+i*44,-260,30,460)}const s=io(pr(t,42.9,43.4));g.fillStyle='#FFF1C9';g.globalAlpha=.4*s;pa('M-190 -260L30 -260L150 190L-310 190Z','#FFF1C9');g.globalAlpha=1;g.fillStyle=P.ink;g.fillRect(-400,165,700,120);g.fillStyle=P.mus;for(let i=0;i<15;i++)ci(-355+i*40,188,(Math.floor(t*6)+i)%2?9:6,P.mus);
  at(mix(-640,-80,eo(pr(t,42.95,43.6))),166,.66,0,()=>{cub(eo(pr(t,42.95,43.6))*9,P.red);rider({skin:P.skin,hc:P.brown,hair:'long',top:P.paper,bot:P.mus,skirt:1})});
  g.fillStyle='rgba(0,0,0,.14)';for(let y=-250;y<250;y+=10)g.fillRect(-400,y+(t*40)%10,700,4);if(t<41.7){g.globalAlpha=1-pr(t,41.4,41.7);g.fillStyle='#fff';g.fillRect(-400,-300,700,600);g.globalAlpha=1}g.restore();
  ci(305,-160,52,P.mus);ln([[305,-160],[305+36*Math.cos(t),-160+36*Math.sin(t)]],P.ink,10);ci(305,-30,34,P.lite);for(let i=0;i<6;i++)rr(255,60+i*28,100,12,6,P.ink)})}]);
// K chart
S.push([45.1,49.56,t=>{bg(P.paper);dots(0,1000,1080,1920,'#E2D0A8',(x,y)=>.7*y);const base=1190,H5=650;const k=eo(pr(t,45.15,45.5)),q=io(pr(t,46.4,48));
 tx('HONDA BIKES SOLD IN THE U.S.',130,300,62,P.ink,'Anton','left');tx('PER YEAR',130,360,44,P.red,'Anton','left');
 const b1=H5*40/500*k;rr(170,base-b1,250,b1,0,P.teal);if(k>.5){tx('40,000+',295,base-b1-28,76,P.ink)}
 const b2=H5*q;rr(560,base-b2,310,b2+1,0,P.red);g.save();g.beginPath();g.rect(560,base-b2,310,b2);g.clip();dots(560,base-H5,870,base,P.mus,(x,y)=>.75*cl((y*H5-(H5-b2)-170)/(H5-170)));g.restore();
 ln([[130,base],[950,base]],P.ink,12);
 if(t>45.3)tx('1970',715,base+78-0,0.1,P.ink);
 if(q>0){at(715,base-b2-4,.5,0,()=>{cub(t*12,P.teal)});}
 if(q>.12)tx((Math.floor(500*q)*1000).toLocaleString()+(q==1?'+':''),715,Math.min(base-30,base-b2+110),q==1?74:72,P.paper);
 rr(195,base-0+18,200,0,0,P.ink);tx('1962',295,base+74,58,P.ink);tx('1970',715,base+74,58,P.ink)}]);
// L payoff, rhymes with the opening
S.push([49.56,54,t=>{bg(P.mus);rays(540,800,'#F3C35C',t*.12);ground(1090,P.red);dots(0,1090,1080,1290,P.ink,(x,y)=>.55*(1-y));for(let i=0;i<6;i++)rr(1200-((t*900+i*260)%1500),1130+i%3*34,130,10,5,P.paper);
 const x=mix(-420,500,eo(pr(t,49.56,50.3)))+Math.sin(t*2)*14,hop=Math.abs(Math.sin(t*8))*7;
 at(x,1095-hop,1.36,-.03*(1-pr(t,50.1,50.5)),()=>{cub(t*18,P.red);rider({skin:P.skin,hc:P.deep,hair:'scarf',top:P.teal,bot:P.ink});if(1){const f=Math.sin(t*14)*12;pa(`M-70 -508Q-130 ${-530+f} -190 ${-505-f}L-180 ${-470+f}Q-120 ${-490-f} -70 -488Z`,P.deep)}});}]);
