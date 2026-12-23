// The island race that exists because of a speed limit. Every scene starts from a spoken phrase in WORDS.
const ph=p=>{const q=p.toLowerCase().split(' '),n=w=>w.toLowerCase().replace(/[^a-z0-9'-]/g,'');for(let i=0;i<WORDS.length;i++)if(q.every((x,j)=>WORDS[i+j]&&n(WORDS[i+j].w)===x))return WORDS[i].a;throw new Error('phrase missing: '+p)};
const B1=0,B2=ph('because britain'),B3=ph('on british'),B4=ph('racing on them'),B5=ph('but just'),B6=ph('the isle'),B7=ph('cars raced'),B8=ph('then came'),B9=ph('the rules'),B10=ph('and the winner'),B11=ph('a rival'),B12=ph('the next year'),B13=ph('the race moved'),B14=ph('the bikes got'),B15=ph('and it still'),B16=ph('all because'),END=STORY.duration;
const tFast=ph('go fast'),tTwenty=ph('twenty'),tOut=ph('out of'),tIsland=ph('an island'),tParl=ph('parliament'),tClose=ph('close its'),tDid=ph('it did'),tPedals=ph('allowed pedals'),tWinner=ph('winner'),tHills=ph('up the hills'),tMag=ph('a magazine'),tBarred=ph('be barred'),tWas=ph('it was'),tMount=ph('mountain'),tPublic=ph('public roads'),tLaw=ph('the law'),tHome=ph('back home');
SHAKES.push(tOut+.05,tDid+.1,tWas+.05,tLaw+.05);
const fit=(s,x,y,mw,sz,c,al)=>{g.font=`${sz}px Anton`;const w=g.measureText(s).width;tx(s,x,y,w>mw?sz*mw/w:sz,c,'Anton',al)};
const sh2=(s,x,y,sz,c,d=P.ink,o=8)=>{tx(s,x+o,y+o,sz,d);tx(s,x,y,sz,c)};
const SEA='#3F7F8F',SEA2='#4D90A0',GRASS='#7FA05A',MOSS='#5E7F45',STONE='#B8AE9C',CREAM='#FBF3E1',HEATH='#8E6C8A',ROSE='#E7A08C',NIGHT='#24344F';
const lbl=(s,y,c=P.ink,fc=CREAM,w=600,k=1,r=-.02)=>{if(k>0)at(540,y,k,r,()=>{rr(-w/2-20,-80,w+40,130,14,c);fit(s,0,25,w,92,fc)})};
// generic early racing motorcycle, ground y=0, faces right; crank angle a; no badges
function oldbike(rot,a,col=P.red,o={}){shadow(230);wheel(-175,-82,82,rot,14);wheel(175,-82,82,rot,14);
 ln([[-175,-82],[-30,-92],[120,-262],[-70,-262],[-30,-92]],P.ink,11);ln([[-175,-82],[-70,-262]],P.ink,9);ln([[120,-262],[175,-82]],P.steel,12);
 rr(-62,-262,170,46,18,col);rr(-60,-200,70,90,12,P.steel);for(let i=0;i<4;i++)rr(-70,-190+i*20,90,8,3,P.ink);
 ln([[-25,-120],[-175,-82]],'#59606A',5);rr(-118,-292,96,22,10,P.brown);ln([[110,-280],[150,-305],[175,-300]],P.ink,9);
 arc(-175,-82,96,-2.9,-1.2,col,10);arc(175,-82,96,-2.2,-.6,col,10);
 if(!o.noPedal){const px=-30+38*Math.cos(a),py=-92+38*Math.sin(a);ln([[-30,-92],[px,py]],P.ink,8);rr(px-18,py-6,36,12,4,P.ink);ci(-30,-92,12,P.steel)}}
// generic faceless rider in cap and goggles, sits on oldbike; pedals with crank angle a when pedalling
function oldrider(a,col=NIGHT,ped=1){const hip=[-70,-300],sh=[40,-420];
 for(const s of[0,Math.PI]){const aa=a+s,f=ped?[-30+38*Math.cos(aa),-92+38*Math.sin(aa)]:[-10+s*.0,-150],kn=[mix(hip[0],f[0],.5)+70,mix(hip[1],f[1],.5)-30];ln([hip,kn,f],s?'#1A2538':P.ink,26)}
 ln([hip,sh],col,58);ln([sh,[110,-350],[150,-305]],col,22);ci(78,-470,40,P.skin);pa('M38 -478C40 -530 120 -530 122 -476Z',P.brown);rr(60,-485,66,22,10,P.ink);ci(112,-474,12,P.mus)}
// generic veteran car, ground 0, faces right
function oldcar(rot,col){shadow(300);wheel(-200,-80,80,rot,16);wheel(210,-80,80,rot,16);
 pa('M-300 -110L-300 -230L-130 -230L-110 -170L120 -170L150 -230L300 -200L300 -110Z',col);rr(150,-250,140,90,14,P.steel);for(let i=0;i<5;i++)rr(165+i*24,-240,10,70,3,P.ink);
 rr(-280,-300,130,80,20,P.brown);ln([[60,-170],[20,-290]],P.ink,10);ci(20,-290,26,null,P.ink,8);
 ci(-60,-260,34,P.skin);pa('M-94 -268C-92 -310 -28 -310 -26 -266Z',P.ink);rr(-100,-240,80,70,18,'#26354F');ln([[-130,-80],[180,-80]],P.ink,10)}
// UK-style round speed-limit sign (generic), centre 0,0
function sign(n,r=150){ln([[0,r],[0,r+420]],P.steel,22);ci(0,0,r,CREAM);ci(0,0,r-14,null,P.red,30);fit(String(n),0,r*.33,r*1.1,r*.95,P.ink)}
function chequer(t,s=1){g.save();g.scale(s,s);ln([[0,0],[0,-420]],P.ink,14);for(let i=0;i<5;i++)for(let j=0;j<4;j++){const w=Math.sin(t*6+i*.8)*14;rr(i*50,-420+j*50+w,50,50,0,(i+j)%2?P.ink:CREAM)}g.restore()}
function nope(x,y,r,k){g.save();g.globalAlpha=k;ci(x,y,r,null,P.red,30);ln([[x-r*.7,y+r*.7],[x+r*.7,y-r*.7]],P.red,30);g.restore()}
function stamp(s,x,y,k,w=560,c=P.red,r=-.18){if(k<=0)return;at(x,y,mix(2.2,1,eo(k)),r,()=>{g.globalAlpha=.94*cl(k*3);rr(-w/2-20,-85,w+40,160,12,null,c,16);fit(s,0,40,w,120,c);g.globalAlpha=1})}
function waves(y,t,c,amp=14,sp=1){g.fillStyle=c;g.beginPath();g.moveTo(-200,H+200);for(let x=-200;x<=W+200;x+=20)g.lineTo(x,y+Math.sin(x*.02+t*2*sp)*amp);g.lineTo(W+200,H+200);g.fill()}
function hills(y,c,t,sh=0){g.fillStyle=c;g.beginPath();g.moveTo(-200,H);for(let x=-200;x<=W+200;x+=30)g.lineTo(x,y-120*Math.sin(x*.004+sh)-60*Math.sin(x*.011+sh*2));g.lineTo(W+200,H);g.fill()}
function wall(y,t,sp){const o=(t*sp)%120;for(let i=-1;i<11;i++){const x=i*120-o;rr(x,y,116,50,8,STONE);rr(x+60,y+52,116,50,8,'#A79D8A')}}
function house(x,y,c,s=1){at(x,y,s,0,()=>{rr(-110,-200,220,200,0,c);pa('M-130 -200L0 -300L130 -200Z',P.brown);rr(-70,-150,50,60,4,NIGHT);rr(20,-150,50,60,4,NIGHT);rr(-25,-80,50,80,4,P.ink)})}

// 1 hook: an early racer on an island road
S.push([B1,B2,t=>{bg(P.sky);for(let i=0;i<3;i++){const x=((i*420-t*60)%1400+1400)%1400-200;ci(x,330+i*70,60,CREAM);ci(x+70,320+i*70,72,CREAM);ci(x+140,335+i*70,52,CREAM)}
 hills(900,MOSS,t,1);hills(1010,GRASS,t,2.3);ground(1180,'#C9B58E');wall(1180,t,700);
 const b=Math.sin(t*16)*4;at(560,1180+b,1.35,-.05,()=>{oldbike(t*22,0,P.red,{noPedal:1});oldrider(0,NIGHT,0)});
 for(let i=0;i<6;i++){const y=880+i*45,k=((t*3+i*.37)%1);ln([[mix(300,-100,k),y],[mix(300,-100,k)-140,y]],CREAM,10)}
 at(540,330,pop(t,.0,.3),-.03,()=>{rr(-340,-100,680,170,14,P.ink);fit('A FAMOUS RACE',0,35,620,120,P.mus)})}]);
// 2 Britain wouldn't let anyone go fast: a horse and cart overtakes the motorbike
S.push([B2,B3,t=>{bg('#E9C98A');dots(0,150,1080,1180,'#DDB975',(x,y)=>.7*y);ground(1180,'#B9A27A');
 const k=pr(t,B2,B3);at(mix(380,520,k),1180,.95,0,()=>{oldbike(t*2,0,P.teal,{noPedal:1});oldrider(0,NIGHT,0)});
 const hx=mix(-150,1250,eo(pr(t,B2,tFast+.3)));at(hx,1180,.9,0,()=>{shadow(200);const l=Math.sin(t*14)*30;for(const d of[-1,1]){ln([[100+d*30,-170],[100+d*30+l*d,0]],P.brown,20);ln([[230+d*20,-170],[230+d*20-l*d,0]],P.brown,20)}rr(70,-280,200,120,50,P.brown);ln([[250,-260],[320,-350]],P.brown,44);ci(330,-360,40,P.brown);
  ln([[70,-220],[-40,-200]],P.ink,8);wheel(-130,-90,90,t*8,14);rr(-260,-230,240,110,10,'#8A5232');ci(-150,-280,32,P.skin);pa('M-182 -290C-180 -330 -120 -330 -118 -288Z',P.ink)});
 const p=pop(t,tFast,.3);if(p>0)at(540,360,p,.03,()=>{rr(-300,-95,600,160,14,P.red);fit('TOO FAST?',0,35,540,120,CREAM)});
 if(t<tFast)lbl('BRITAIN',360,P.ink,CREAM,360,pop(t,B2,.3))}]);
// 3 the limit was 20 mph: sign and speedometer
S.push([B3,B4,t=>{bg(CREAM);rays(540,760,'#F1E3C4',t*.08,22);ground(1300,'#C9B58E');
 const s=pop(t,tTwenty-.25,.4);if(s>0)at(300,700,s,Math.sin(t*3)*.03,()=>sign(20,170));
 at(760,900,1,0,()=>{ci(0,0,210,P.ink);ci(0,0,190,CREAM);for(let i=0;i<=6;i++){const a=Math.PI*(.85+i*.217);ln([[150*Math.cos(a),150*Math.sin(a)],[180*Math.cos(a),180*Math.sin(a)]],P.ink,8);fit(String(i*10),118*Math.cos(a),118*Math.sin(a)+16,60,40,P.ink)}
  const v=mix(5,20,eo(pr(t,B3,tTwenty+.3)))+Math.sin(t*9)*.6,a=Math.PI*(.85+v/10*.217);ln([[0,0],[160*Math.cos(a),160*Math.sin(a)]],P.red,12);ci(0,0,20,P.ink);fit('MPH',0,110,90,46,P.ink)});
 lbl('BRITISH ROADS',330,P.ink,CREAM,560,pop(t,B3+.05,.3));
 const k=pop(t,tTwenty+.6,.3);if(k>0)at(540,1210,k,.02,()=>{rr(-200,-70,400,110,14,P.red);fit('THE LIMIT',0,20,360,80,CREAM)})}]);
// 4 racing? out of the question
S.push([B4,B5,t=>{bg(NIGHT);rays(540,820,'#2C3E5C',-t*.1,16);ground(1250,'#1A2538');
 at(440,1250,1.4,0,()=>chequer(t));nope(540,860,330,eo(pr(t,tOut,tOut+.15)));
 lbl('RACING?',330,P.mus,P.ink,360,pop(t,B4,.3),.03)}]);
// 5 an island with its own parliament
S.push([B5,B6,t=>{bg(SEA);waves(700,t,SEA2,10);waves(1100,t,'#5AA0AE',12,1.3);
 at(1040,mix(900,800,eo(pr(t,B5,B5+.6))),1,0,()=>{pa('M-220 -700C-120 -600 -160 -420 -100 -300C-40 -160 -140 -40 -60 80C0 180 -40 340 40 500L300 500L300 -700Z',GRASS);});at(845,1180,1,-.1,()=>{rr(-80,-40,160,64,10,P.ink);fit('BRITAIN',0,12,130,44,CREAM)});
 const i=pop(t,tIsland-.2,.4);if(i>0)at(420,880,i,-.2,()=>{pa('M-60 -200C0 -240 60 -180 70 -100C90 0 60 120 20 190C-20 230 -70 200 -70 140C-80 40 -110 -120 -60 -200Z',GRASS);pa('M-60 -200C0 -240 60 -180 70 -100C90 0 60 120 20 190C-20 230 -70 200 -70 140C-80 40 -110 -120 -60 -200Z',null,P.ink,6)});
 for(let k=0;k<3;k++){const q=((t*.8+k/3)%1);g.globalAlpha=(1-q)*.6*cl(i);ci(420,880,120+q*260,null,CREAM,6)}g.globalAlpha=1;
 const p=pop(t,tParl-.1,.35);if(p>0)at(560,560,p,0,()=>{rr(-170,-60,340,140,6,CREAM);for(let c=0;c<5;c++)rr(-145+c*64,-50,26,120,4,STONE);pa('M-200 -60L0 -170L200 -60Z',P.red);rr(-200,80,400,24,4,P.ink);ci(0,-120,24,P.mus)});
 lbl(p>0?'ITS OWN PARLIAMENT':'AN ISLAND',330,P.ink,CREAM,560,pop(t,p>0?tParl-.1:B5+.05,.3))}]);
// 6 the island closes its own roads
S.push([B6,B7,t=>{bg(P.sky);hills(950,MOSS,t,4);ground(1150,GRASS);pa('M380 1150L700 1150L1100 1920L-20 1920Z','#C9B58E');wall(1110,0,0);
 house(170,1110,'#E9DCC0',.8);house(910,1110,ROSE,.8);
 const d=eo(pr(t,tClose,tClose+.6));at(240,1300,1,0,()=>{rr(-30,-200,60,260,8,P.ink);g.save();g.translate(0,-170);g.rotate(mix(-1.45,0,d));for(let i=0;i<8;i++)rr(0,-18,90,36,0,i%2?P.red:CREAM),g.translate(90,0);g.restore()});
 const k=pop(t,tClose+.3,.35);if(k>0)at(820,1300,k,Math.sin(t*4)*.05,()=>{ln([[0,0],[0,200]],P.steel,18);rr(-150,-110,300,120,12,P.red);fit('ROAD CLOSED',0,-28,260,64,CREAM)});
 lbl('THE ISLE OF MAN',330,P.ink,CREAM,520,pop(t,B6,.3));stamp('FOR RACING',540,620,pr(t,tDid,tDid+.15),460)}]);
// 7 cars raced there first
S.push([B7,B8,t=>{bg('#F0D9A8');hills(950,'#D8B478',t,5);ground(1180,'#C9B58E');wall(1180,t,900);
 const x=mix(-400,1400,pr(t,B7,B8+.3));at(x,1180,1.05,0,()=>oldcar(t*20,P.red));smoke(x-360,1150,t,'#D9C9A6',6,1.5,1.4);
 lbl('CARS FIRST',330,P.ink,P.mus,400,pop(t,B7,.3))}]);
// 8 then came the motorcycles
S.push([B8,B9,t=>{bg(P.mus);rays(540,900,'#F0BE52',t*.1,20);ground(1220,'#B9A27A');
 for(let i=0;i<2;i++){const k=eo(pr(t,B8+.15*i,B8+.6+.15*i));at(mix(-300,320+i*420,k),1220,.85,0,()=>{oldbike(t*(1-k)*20,0,i?P.teal:P.red,{noPedal:1});oldrider(0,i?'#5B2A3A':NIGHT,0)})}
 at(540,560,1,0,()=>{rr(-360,-90,720,120,10,CREAM);for(let i=0;i<14;i++)rr(-360+i*52,-90,26,26,0,P.ink);fit('1907',0,15,300,90,P.red)});
 lbl('MOTORCYCLES',330,P.ink,CREAM,480,pop(t,B8+.05,.3),.02)}]);
// 9 the rules allowed pedals
S.push([B9,B10,t=>{bg(CREAM);dots(0,0,1080,1920,'#EFE0BF',(x,y)=>.6+.3*Math.sin(x*5+t));
 at(560,820,1,-.04,()=>{rr(-330,-420,660,760,16,'#E9DCC0');rr(-330,-420,660,760,16,null,P.ink,8);fit('RACE RULES',0,-300,480,90,P.ink);for(let i=0;i<3;i++)rr(-260,-220+i*70,520,18,8,'#C9BBA0');
  const k=pr(t,tPedals-.1,tPedals+.3);if(k>0){g.globalAlpha=k;fit('PEDALS: ALLOWED',0,60,520,86,P.teal);ln([[-120,180],[-40,250],[140,110]],P.teal,26);g.globalAlpha=1}});
 at(820,1300,1.6,0,()=>{const a=t*5;ci(0,0,60,P.steel);ci(0,0,60,null,P.ink,8);for(const s of[0,Math.PI]){const px=120*Math.cos(a+s),py=120*Math.sin(a+s);ln([[0,0],[px,py]],P.ink,18);rr(px-40,py-12,80,24,6,P.ink)}})}]);
// 10 the winner pedals up the hills
S.push([B10,B11,t=>{bg(P.sky);const sl=-.32;g.save();g.translate(540,1200);g.rotate(sl);ground(0,GRASS);rr(-1400,-20,2800,60,0,'#C9B58E');
 const m=((t*80)%240);for(let i=-6;i<8;i++)rr(i*240-m,40,120,40,8,STONE);
 const a=t*(t>tHills?9:6);at(0,-20,1.25,0,()=>{oldbike(t*6,a,P.red);oldrider(a,NIGHT,1)});
 if(t>tHills-.3)for(let i=0;i<3;i++){const k=((t*1.5+i/3)%1);g.globalAlpha=1-k;ci(-10+i*30,-640-k*80,10,CREAM);g.globalAlpha=1}g.restore();
 lbl('THE WINNER',330,P.ink,P.mus,440,pop(t,tWinner-.1,.3));
 const k=pop(t,tHills-.1,.3);if(k>0)at(760,560,k,.08,()=>{ci(0,0,110,P.mus);fit('PEDAL!',0,25,170,70,P.ink)})}]);
// 11 a rival writes in
S.push([B11,B12,t=>{bg(ROSE);dots(0,0,1080,1920,'#DD8F7B',(x,y)=>.4+.3*y);
 at(540,860,1,.05,()=>{rr(-320,-430,640,820,10,CREAM);rr(-320,-430,640,820,10,null,P.ink,6);fit('DEAR EDITOR,',-260,-330,360,60,P.ink,'left');
  const n=Math.floor(mix(0,7,pr(t,B11,tMag+1)));for(let i=0;i<n;i++){const w=i==n-1?mix(80,460,pr(t*3%1,0,1)):460;ln([[-260,-240+i*60],[-260+w,-240+i*60]],'#5B5A66',10)}
  const q=pop(t,tBarred-.2,.3);if(q>0)at(0,250,q,0,()=>fit('BAR PEDALLING?',0,30,500,110,P.red))});
 const qx=mix(-60,460,pr(t,B11,tMag+1)%1);at(280+qx,640+Math.sin(t*20)*10,1,-.6,()=>{pa('M0 0L20 -200C60 -260 90 -200 40 -40Z',P.teal);ln([[0,0],[30,-200]],P.ink,4)});
 lbl('A RIVAL WRITES',330,P.ink,CREAM,500,pop(t,B11,.3))}]);
// 12 next year: banned
S.push([B12,B13,t=>{bg(NIGHT);rays(540,860,'#2C3E5C',t*.1,16);
 const f=pr(t,B12,B12+.8);at(540,560,1,0,()=>{rr(-200,-110,400,220,16,CREAM);rr(-200,-110,400,50,16,P.red);fit(f<.5?'1907':'1908',0,85,300,120,P.ink)});
 at(540,1060,1.5,0,()=>{ci(0,0,60,P.steel);ln([[0,0],[120,40]],P.ink,18);rr(80,28,80,24,6,P.ink);ln([[0,0],[-120,-40]],P.ink,18);rr(-160,-52,80,24,6,P.ink)});
 stamp('BANNED',540,1060,pr(t,tWas,tWas+.15),420)}]);
// 13 the race moved to a mountain
S.push([B13,B14,t=>{bg('#F0D9A8');const r=eo(pr(t,B13,tMount+.4));pa(`M-100 1500L${mix(300,240,r)} ${mix(900,560,r)}L420 ${mix(980,700,r)}L${mix(620,640,r)} ${mix(900,430,r)}L1200 1500Z`,HEATH);pa(`M${mix(620,640,r)-60} ${mix(900,430,r)+90}L${mix(620,640,r)} ${mix(900,430,r)}L${mix(620,640,r)+70} ${mix(900,430,r)+100}Z`,CREAM);
 ground(1400,GRASS);pa('M0 1400C200 1300 700 1320 500 1150C320 1000 760 960 640 820',null,'#C9B58E',34);
 const k=pr(t,B13,B14);const pts=[[0,1400],[350,1310],[560,1220],[420,1080],[600,940],[640,820]];const s=Math.min(4.999,k*5),i=Math.floor(s),u=s-i;at(mix(pts[i][0],pts[i+1][0],u),mix(pts[i][1],pts[i+1][1],u),.22,0,()=>{oldbike(t*20,0,P.red,{noPedal:1});oldrider(0,NIGHT,0)});
 lbl('A MOUNTAIN COURSE',330,P.ink,CREAM,540,pop(t,tMount-.1,.3))}]);
// 14 the bikes got faster
S.push([B14,B15,t=>{bg(P.red);for(let i=0;i<14;i++){const y=250+i*80,k=((t*4+i*.29)%1);ln([[mix(1300,-300,k),y],[mix(1300,-300,k)+300,y]],'#E35F4A',16)}ground(1200,P.ink);
 const k=eo(pr(t,B14,B14+.4));at(mix(-200,560,k),1200,1.2,-.08,()=>{shadow(260);wheel(-170,-85,85,t*40,18);wheel(170,-85,85,t*40,18);pa('M-200 -130C-200 -260 -40 -300 120 -280L220 -230C240 -180 200 -130 160 -110L-160 -110Z',P.mus);pa('M120 -280C150 -330 210 -320 220 -230Z',P.sky);ci(30,-330,46,CREAM);rr(-40,-320,140,50,24,NIGHT)});
 lbl('FASTER',330,P.ink,P.mus,300,pop(t,B14+.05,.3),.03)}]);
// 15 and it still runs on public roads
S.push([B15,B16,t=>{bg(P.sky);const o=(t*500)%800;for(let i=-1;i<3;i++){house(i*800-o+150,1120,'#E9DCC0',1);house(i*800-o+520,1120,ROSE,1)}
 for(let i=-1;i<4;i++){const x=i*400-((t*500)%400)+300;ln([[x,1120],[x,780]],P.ink,12);ci(x,770,26,P.mus)}
 ground(1120,'#9C998E');rr(-200,1120,W+400,20,0,CREAM);wall(1250,t,900);
 at(540,1250,1.1,-.06,()=>{shadow(260);wheel(-170,-85,85,t*40,18);wheel(170,-85,85,t*40,18);pa('M-200 -130C-200 -260 -40 -300 120 -280L220 -230C240 -180 200 -130 160 -110L-160 -110Z',P.mus);pa('M120 -280C150 -330 210 -320 220 -230Z',P.sky);ci(30,-330,46,CREAM);rr(-40,-320,140,50,24,NIGHT)});
 lbl('PUBLIC ROADS',330,P.ink,CREAM,480,pop(t,tPublic-.1,.3))}]);
// 16 echo: the 20 sign again, and the law
S.push([B16,END+.1,t=>{bg(CREAM);rays(540,760,'#F1E3C4',-t*.08,22);ground(1300,'#C9B58E');
 at(260,880,.8,0,()=>sign(20,170));
 const k=pr(t,tHome,tHome+1.2);at(mix(700,640,k),1300,.95,0,()=>{oldbike(t*mix(10,1,k),0,P.red,{noPedal:1});oldrider(0,NIGHT,0)});
 lbl('BACK HOME',330,P.ink,CREAM,400,pop(t,tHome-.1,.3));stamp('AGAINST THE LAW',540,640,pr(t,tLaw-.1,tLaw+.05),560)}]);
