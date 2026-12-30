// John Britten: a shed in New Zealand against the world's factories. Scene starts come from spoken phrases in WORDS.
const at0=p=>{const want=p.toLowerCase().split(' '),nm=w=>w.toLowerCase().replace(/[^a-z0-9'-]/g,'');for(let i=0;i<WORDS.length;i++){if(want.every((x,j)=>WORDS[i+j]&&nm(WORDS[i+j].w)===x))return WORDS[i].a}throw new Error('spoken phrase not found: '+p)};
const tShed=at0('from a shed'),B2=at0('no factory'),tBud=at0('a small budget'),tFr=at0('a group of'),B3=at0('so he started'),tOut=at0('throwing things out'),
 B4=at0('the frame'),tGone=at0('gone'),tHeld=at0('the engine itself'),B5=at0('the radiator'),tSeat=at0('under the seat'),B6=at0('he shaped'),tGlue=at0('hot glue'),tCarb=at0('carbon fibre'),
 B7=at0('even the wheels'),B8=at0('and the engine'),tScr=at0('from scratch'),B9=at0('one of his'),tRec=at0('speed records'),B10=at0('and at daytona'),tWon=at0('a britten won'),
 B11=at0('then john britten'),B12=at0('his team finished'),tTen=at0('only ten'),B13=at0('the factories had'),tEng=at0('full of engineers'),tHad=at0('britten had a shed'),tFriends=at0('and his friends'),END=STORY.duration;
SHAKES.push(tGone+.02,tWon+.05);
const MOSS='#5F7F5A',FERN='#3F6B4A',SAND='#EADFC4',CARB='#2B2E36',WEAVE='#41475A',AMBER='#F2B441',DUSK2='#E58F6B',NAVY='#1E2B47',CLAY='#C9653E',MINT='#BFE0D2',PAPR='#FAF1DE',ASH='#9097A3',PINKG='#E9C9B8';
const fit=(s,x,y,mw,sz,c)=>{g.font=`${sz}px Anton`;const w=g.measureText(s).width;tx(s,x,y,w>mw?sz*mw/w:sz,c,'Anton','center')};
const label=(s,y,k,bgc=P.ink,fg=PAPR,w=560,r=-.025)=>{if(k>0)at(540,y,k,r,()=>{rr(-w/2-26,-80,w+52,130,18,bgc);fit(s,0,24,w,92,fg)})};
const stamp=(s,x,y,k,w=520,c=P.red,r=-.1)=>{if(k<=0)return;at(x,y,mix(2.2,1,eo(k)),r,()=>{g.globalAlpha=cl(k*3);rr(-w/2-22,-86,w+44,160,12,PAPR,c,14);fit(s,0,40,w,120,c);g.globalAlpha=1})};
// carbon disc wheel: dark disc with a woven hatch that turns
function cwheel(x,y,r,rot){ci(x,y,r,P.ink);ci(x,y,r-18,CARB);g.save();g.translate(x,y);g.rotate(rot);g.beginPath();g.arc(0,0,r-20,0,7);g.clip();
 for(let i=-r;i<r;i+=22){rr(i,-r,10,2*r,2,WEAVE)}for(let j=-r;j<r;j+=44)rr(-r,j,2*r,8,2,'rgba(0,0,0,.25)');g.restore();ci(x,y,r*.18,ASH);ci(x,y,r*.08,P.ink)}
// generic faired race bike, ground at 0, faces right. o: frame(0..1 shown), rad (0 front, 1 under seat), carb (disc wheels), fair (0..1), col, eng glow
function racer(rot,o={}){const col=o.col||P.red;shadow(330);
 if(o.carb){cwheel(-210,-112,112,rot);cwheel(210,-112,112,rot)}else{wheel(-210,-112,112,rot,24);wheel(210,-112,112,rot,24)}
 ln([[-210,-112],[-60,-150]],P.ink,22);ln([[210,-112],[150,-340]],P.lite,20);
 // V-twin
 at(-10,-175,1,0,()=>{rr(-70,-30,140,80,22,ASH);at(-30,-20,1,-.5,()=>rr(-28,-120,56,120,10,o.glow?lerpC('#8C949B',AMBER,o.glow):P.steel));at(30,-20,1,.5,()=>rr(-28,-120,56,120,10,o.glow?lerpC('#8C949B',AMBER,o.glow):P.steel));
  for(let i=0;i<4;i++){at(-30,-20,1,-.5,()=>rr(-36,-110+i*24,72,8,3,P.ink));at(30,-20,1,.5,()=>rr(-36,-110+i*24,72,8,3,P.ink))}});
 if(o.frame>0){g.globalAlpha=cl(o.frame);ln([[150,-345],[-80,-300],[-100,-150],[60,-130],[150,-345],[-100,-150]],'#6F8A3A',14);ln([[-80,-300],[-250,-300]],'#6F8A3A',12);g.globalAlpha=1}
 const rx=mix(130,-150,eo(cl(o.rad||0))),ry=mix(-250,-270,eo(cl(o.rad||0)));rr(rx-34,ry-46,68,92,6,'#B9C2C8',P.ink,5);for(let i=0;i<5;i++)ln([[rx-24,ry-34+i*17],[rx+24,ry-34+i*17]],P.ink,3);
 const f=o.fair===undefined?1:o.fair;if(f>0){g.globalAlpha=f;pa('M215 -385C245 -310 230 -215 160 -180L-20 -175C-40 -230 -50 -290 -40 -330C40 -410 160 -430 215 -385Z',col);
  pa('M-40 -330L-300 -360L-290 -300L-60 -262Z',col);pa('M205 -380C215 -350 205 -330 180 -325L120 -330C130 -360 160 -390 205 -380Z','#CFE6EE');pa('M-60 -338C-110 -352 -200 -358 -240 -350L-238 -330L-62 -318Z',P.ink);g.globalAlpha=1}
 rr(-310,-340,22,30,5,P.red)}
// faceless friend, feet at 0
function mate(t,suit,arm=0,hair=P.ink){ln([[-15,-140],[-18,0]],P.ink,22);ln([[15,-140],[18,0]],P.ink,22);rr(-42,-280,84,150,28,suit);ln([[-34,-252],[-56,-170]],suit,20);
 const a=-.5-arm*1.7;ln([[34,-252],[34+74*Math.cos(a),-252+74*Math.sin(a)]],suit,20);ci(34+80*Math.cos(a),-252+80*Math.sin(a),11,P.skin);ci(0,-318,37,P.skin);pa('M-37 -326C-35 -366 35 -366 37 -326C18 -338 -18 -338 -37 -326Z',hair)}
// little timber shed with a lit doorway, bottom centre 0,0
function shed(w,h,lit){rr(-w/2,-h,w,h,4,'#9B6A43');for(let i=0;i<w/40;i++)ln([[-w/2+i*40,-h],[-w/2+i*40,0]],'rgba(0,0,0,.18)',4);pa(`M${-w/2-30} ${-h}L0 ${-h-h*.45}L${w/2+30} ${-h}Z`,'#5C4033');
 rr(-w*.18,-h*.75,w*.36,h*.75,4,lit?lerpC('#3A2A20',AMBER,lit):'#3A2A20');rr(w*.24,-h*.7,w*.16,h*.2,3,lit?lerpC('#3A2A20','#F8D98A',lit):'#3A2A20')}
// a big factory block with chimneys and many lit windows
function works(w,h,c,n){rr(-w/2,-h,w,h,4,c);for(let r=0;r<n;r++)for(let k=0;k<6;k++)rr(-w/2+30+k*(w-60)/6,-h+30+r*(h-60)/n,(w-60)/6-20,(h-60)/n-20,3,'#F3E2A6');for(let i=0;i<3;i++)rr(-w/2+40+i*120,-h-200,50,200,4,'#5B5F6B')}
function hills(t,c1,c2){pa('M-200 1100C100 900 300 980 540 920C780 860 900 960 1280 900L1280 1300L-200 1300Z',c1);pa('M-200 1160C200 1060 500 1120 700 1060C900 1000 1100 1080 1280 1050L1280 1300L-200 1300Z',c2)}
function clouds(t,c){for(let i=0;i<3;i++){const x=((i*440+t*26)%1500)-220,y=420+i*80;ci(x,y,44,c);ci(x+54,y-16,58,c);ci(x+112,y+4,38,c)}}

// 1 hook: huge factories on the left, one small lit shed in New Zealand hills on the right
S.push([0,B2,t=>{bg('#9CC6CF');clouds(t,PAPR);const k=eo(pr(t,0,tShed));
 at(mix(300,120,k),1180,1,0,()=>works(560,640,'#7C808C',6));for(let i=0;i<3;i++)smoke(mix(300,120,k)-240+i*120,340,t+i,'rgba(240,240,240,.7)',4,.8);
 hills(t,MOSS,FERN);const s=eo(pr(t,0,tShed+.5));at(mix(1050,780,s),1150,1,0,()=>shed(300,240,.5+.5*Math.sin(t*3)**2));
 at(mix(1100,820,s),1290+Math.sin(t*14)*3,.5,0,()=>racer(t*16,{col:P.teal}));rr(-200,1300,W+400,400,0,FERN);
 label('JOHN BRITTEN',330,pop(t,.05,.3),P.ink,AMBER,420);if(t>tShed-.2)label('FROM A SHED IN NEW ZEALAND',500,pop(t,tShed-.2,.3),P.red,PAPR,620,.02)}]);
// 2 no factory, a small budget, a group of friends: three cards stamp in
S.push([B2,B3,t=>{bg(SAND);dots(0,180,1080,1500,'#E0D2B0',(x,y)=>.35+.3*y);
 const c1=pop(t,B2,.3);if(c1>0)at(300,850,c1,-.06,()=>{rr(-190,-170,380,340,20,PAPR,P.ink,8);at(0,10,.32,0,()=>works(560,520,'#7C808C',4));ln([[-150,-130],[150,140]],P.red,22);ln([[150,-130],[-150,140]],P.red,22)});
 const c2=pop(t,tBud,.3);if(c2>0)at(780,800,c2,.05,()=>{rr(-170,-170,340,340,20,PAPR,P.ink,8);rr(-80,-90,160,190,30,'#CFE6EE',P.ink,6);rr(-90,-110,180,30,8,P.ink);for(let i=0;i<2;i++)ci(-10+i*24,mix(60,70,i),26+Math.sin(t*4)*1,AMBER,P.ink,4)});
 const c3=pr(t,tFr-.1,tFr+.9);for(let i=0;i<5;i++){const p=pop(t,tFr-.1+i*.13,.3);if(p>0)at(240+i*150,1320,p*.7,0,()=>mate(t,[P.teal,CLAY,NAVY,MOSS,P.red][i],.3*Math.abs(Math.sin(t*4+i)),i%2?P.brown:P.ink))}
 label('NO FACTORY',330,pop(t,B2,.3),P.ink,PAPR,380);if(t>tBud-.1)label('A SMALL BUDGET',490,pop(t,tBud-.1,.3),P.teal,PAPR,440,.03)}]);
// 3 so he started throwing things out: parts tumble out of the shed door
S.push([B3,B4,t=>{bg(NAVY);rays(540,980,'#24355A',t*.08,20);ground(1160,'#2C3A2E');at(540,1160,1.6,0,()=>shed(360,300,1));
 const parts=[[0,'bolt'],[1,'tube'],[2,'plate'],[3,'spring'],[4,'tube'],[5,'bolt'],[6,'plate']];
 parts.forEach(([i,ty])=>{const k=((t-B3)*1.1+i*.17)%1.2;if(k<0||k>1.1)return;const x=540+mix(0,(i%2?1:-1)*(260+i*40),k),y=900-mix(0,520,Math.sin(Math.min(k,1)*Math.PI))+k*160;
  at(x,y,1,k*7+i,()=>{if(ty=='bolt'){rr(-12,-50,24,100,6,ASH);rr(-26,-60,52,22,4,P.lite)}else if(ty=='tube')rr(-90,-12,180,24,12,'#6F8A3A');else if(ty=='plate')rr(-50,-40,100,80,8,P.steel,P.ink,4);else for(let j=0;j<5;j++)ln([[-30,-40+j*18],[30,-32+j*18]],AMBER,8)})});
 label('SO HE STARTED',330,pop(t,B3+.05,.3),AMBER,P.ink,400);if(t>tOut-.15)stamp('THROWING THINGS OUT',540,520,pr(t,tOut-.1,tOut+.08),620,P.red,-.06)}]);
// 4 the frame? gone: the frame lifts off, then the engine glows as the backbone
S.push([B4,B5,t=>{bg(MINT);dots(0,200,1080,1300,'#AED3C3',(x,y)=>.6-.4*y);rr(-200,1180,W+400,500,0,'#7FA89A');
 const lift=eo(pr(t,tGone-.3,tGone+.6)),gl=pr(t,tHeld-.1,tHeld+.6);
 at(540,1180,1.25,0,()=>{racer(0,{frame:0,fair:0,glow:gl*(.7+.3*Math.sin(t*8))});at(0,-mix(0,900,lift),1,mix(0,-.6,lift),()=>{g.globalAlpha=1-lift*.6;ln([[150,-345],[-80,-300],[-100,-150],[60,-130],[150,-345],[-100,-150]],'#6F8A3A',16);ln([[-80,-300],[-250,-300]],'#6F8A3A',14);g.globalAlpha=1})});
 label('THE FRAME?',330,pop(t,B4,.3),P.ink,PAPR,360);stamp('GONE',780,560,pr(t,tGone-.05,tGone+.12),240,P.red,.1);
 if(t>tHeld-.1)label('THE ENGINE HOLDS IT ALL',1250,pop(t,tHeld-.1,.3),AMBER,P.ink,600,.02)}]);
// 5 the radiator moves under the seat
S.push([B5,B6,t=>{bg('#F3E4C9');for(let i=0;i<14;i++)ln([[0,260+i*90],[1080,260+i*90]],'#E5D2AE',3);for(let i=0;i<12;i++)ln([[i*90,200],[i*90,1500]],'#E5D2AE',3);
 const m=eo(pr(t,B5+.4,tSeat+.3));at(540,1150,1.3,0,()=>{racer(0,{fair:.18,rad:m});if(m>0&&m<1){g.save();g.setLineDash([18,14]);pa('M130 -320C60 -420 -80 -420 -150 -330',null,P.red,6);g.restore()}});
 const ax=mix(710,345,m);at(ax,600+Math.sin(t*5)*10,1,0,()=>pa('M-30 0L30 0L0 50Z',P.red));
 label('THE RADIATOR?',330,pop(t,B5,.3),P.ink,PAPR,420);if(t>tSeat-.15)label('UNDER THE SEAT',490,pop(t,tSeat-.15,.3),P.teal,PAPR,440,.02)}]);
// 6 wire and hot glue, then carbon fibre: the body shape is drawn, dotted, then woven
S.push([B6,B7,t=>{bg(PINKG);rr(-200,1200,W+400,500,0,'#8A6A55');rr(60,1180,960,30,6,'#5C4033');
 const wire=pr(t,B6+.1,tGlue),glue=pr(t,tGlue-.1,tCarb),carb=eo(pr(t,tCarb-.1,tCarb+.6)),body='M860 680C900 820 880 960 760 1020L360 1030C320 940 300 830 320 760C460 600 720 560 860 680Z';
 g.save();g.beginPath();g.rect(0,0,mix(0,1080,wire),H);g.clip();pa(body,null,'#8C949B',8);ln([[320,760],[160,720],[170,850],[340,880]],'#8C949B',8);g.restore();
 for(let i=0;i<22;i++){const p=pop(t,tGlue-.1+i*.05,.25);if(p>0){const a=i/22*Math.PI*2;ci(590+Math.cos(a)*mix(250,270,i%2),820+Math.sin(a)*190,12*p,'#F7F3E6',P.ink,2)}}
 if(carb>0){g.save();g.globalAlpha=carb;const p=new Path2D(body);g.clip(p);rr(0,500,1080,600,0,CARB);for(let x=300;x<900;x+=26)rr(x,560,12,500,2,WEAVE);for(let y=560;y<1060;y+=52)rr(300,y,600,10,2,'rgba(0,0,0,.3)');g.restore();g.globalAlpha=1}
 const gx=glue>0&&glue<1?590+Math.cos(glue*Math.PI*2)*300:900,gy=glue>0&&glue<1?820+Math.sin(glue*Math.PI*2)*220:1120;at(gx,gy,1,.5,()=>{rr(-30,-30,120,60,14,AMBER,P.ink,5);rr(-50,-12,30,24,4,P.ink);rr(40,20,40,90,10,AMBER,P.ink,5)});
 label('WIRE AND HOT GLUE',330,pop(t,B6+.05,.3),P.ink,PAPR,520);if(t>tCarb-.15)label('THEN CARBON FIBRE',500,pop(t,tCarb-.15,.3),CARB,AMBER,520,.02)}]);
// 7 even the wheels: two big carbon discs spin
S.push([B7,B8,t=>{bg(NAVY);rays(540,820,'#27365A',-t*.2,16);const k=pop(t,B7,.4);
 at(540,820,k,0,()=>{cwheel(-220,0,200,t*4);cwheel(220,0,200,-t*4)});for(let i=0;i<6;i++){const a=t*2+i;ci(540+Math.cos(a)*420,820+Math.sin(a)*300,8,AMBER)}
 label('EVEN THE WHEELS',330,pop(t,B7+.05,.3),AMBER,P.ink,460)}]);
// 8 and the engine? made from scratch: metal is poured and two cylinders rise
S.push([B8,B9,t=>{bg('#3B2A26');for(let i=0;i<5;i++){const k=((t*.5+i/5)%1);g.globalAlpha=(1-k)*.5;ci(200+i*170,1100-k*700,30+k*40,'#6A4A3E');g.globalAlpha=1}
 const tip=eo(pr(t,B8+.1,B8+.6));at(330,560,1,mix(0,.8,tip),()=>{pa('M-120 -60L120 -60L90 80L-90 80Z','#555A63',P.ink,6);rr(-110,-60,220,30,8,'#F28C28')});ln([[300,450],[160,330]],P.ink,12);
 if(tip>.6){const p=pr(t,B8+.5,tScr+.6);ln([[440,640],[mix(440,520,p),mix(640,900,p)]],'#F8A23A',26);for(let i=0;i<6;i++)ci(520+Math.sin(t*20+i)*30,900,6,'#FFD27A')}
 rr(300,900,480,160,10,'#6B5A4E',P.ink,6);const rise=eo(pr(t,tScr-.3,tScr+.6));at(540,900,1,0,()=>{at(-60,0,1,-.45,()=>rr(-50,-mix(0,260,rise),100,mix(0,260,rise),12,lerpC('#F8A23A','#9097A3',rise)));at(60,0,1,.45,()=>rr(-50,-mix(0,260,rise),100,mix(0,260,rise),12,lerpC('#F8A23A','#9097A3',rise)))});
 label('THE ENGINE?',330,pop(t,B8,.3),P.ink,PAPR,360);if(t>tScr-.2)stamp('MADE FROM SCRATCH',540,1200,pr(t,tScr-.15,tScr+.05),580,'#F28C28',-.05)}]);
// 9 world speed records for its class: the bike streaks, a dial needle sweeps
S.push([B9,B10,t=>{bg('#F6E2A8');rays(540,1000,'#F0D58A',0,24);rr(-200,1180,W+400,500,0,'#C8B48A');for(let i=0;i<10;i++){const x=((i*150-t*1600)%1500+1500)%1500-200;rr(x,1250,90,14,4,PAPR)}
 for(let i=0;i<8;i++){const x=((i*170-t*900)%1400+1400)%1400-160;ln([[x,820+i*40],[x+220,820+i*40]],'rgba(29,35,48,.35)',6)}
 at(mix(-300,560,eo(pr(t,B9,B9+.8))),1180+Math.sin(t*30)*2,.9,0,()=>racer(t*40,{col:P.teal,carb:1,rad:1}));
 const nd=mix(-2.6,-.4,eo(pr(t,B9+.3,tRec+.4)))+Math.sin(t*40)*.02;at(800,640,1,0,()=>{ci(0,0,150,PAPR,P.ink,10);for(let i=0;i<9;i++){const a=-2.6+i*.275;ln([[Math.cos(a)*112,Math.sin(a)*112],[Math.cos(a)*134,Math.sin(a)*134]],P.ink,6)}ln([[0,0],[Math.cos(nd)*120,Math.sin(nd)*120]],P.red,10);ci(0,0,16,P.ink)});
 label('ONE OF HIS BIKES',330,pop(t,B9+.05,.3),P.ink,PAPR,440);if(t>tRec-.15)label('WORLD SPEED RECORDS',900,pop(t,tRec-.15,.3),P.red,PAPR,560,.02)}]);
// 10 at Daytona a Britten won: a banked track, a chequered flag, the bike crosses first
S.push([B10,B11,t=>{bg('#8EC5E8');clouds(t,PAPR);pa('M-200 1000C200 820 880 820 1280 1000L1280 1400L-200 1400Z','#6C7380');pa('M-200 1060C200 900 880 900 1280 1060L1280 1400L-200 1400Z','#4A505C');
 for(let i=0;i<16;i++)ci(30+i*68,880+Math.abs(i-7.5)*10+Math.sin(t*7+i)*5,20,['#E9C27A','#D6412B','#2E7D84','#F4E7CC'][i%4]);rr(-200,1300,W+400,400,0,'#5A9A4E');
 const fl=Math.sin(t*8)*.15;at(860,700,1,0,()=>{ln([[0,0],[0,460]],P.ink,10);at(0,0,1,fl,()=>{for(let r=0;r<4;r++)for(let c=0;c<5;c++)rr(c*36,r*36,36,36,0,(r+c)%2?P.ink:PAPR)})});
 const k=eo(pr(t,B10+.2,tWon+.2));at(mix(-300,620,k),1250+Math.sin(t*30)*2,.7,0,()=>racer(t*30,{col:CLAY,carb:1,rad:1}));for(let i=1;i<3;i++)at(mix(-300,620,k)-i*420,1250,.6,0,()=>racer(t*30,{col:i==1?ASH:'#7C808C'}));
 label('DAYTONA',330,pop(t,B10+.05,.3),P.ink,PAPR,320);if(t>tWon-.1)stamp('A BRITTEN WON',540,540,pr(t,tWon-.05,tWon+.12),480,P.red,-.07)}]);
// 11 then John Britten died of cancer, still young: a quiet bench, the lamp dims, leaves fall
S.push([B11,B12,t=>{const d=pr(t,B11,B12);bg(lerpC('#5B6478','#2E3446',d));ground(1180,'#3A3F4E');rr(220,980,640,30,6,'#6B4E3A');ln([[260,1010],[260,1180]],'#6B4E3A',16);ln([[820,1010],[820,1180]],'#6B4E3A',16);
 for(let i=0;i<4;i++)rr(300+i*120,920,60,60,8,'#7B8290');ln([[540,300],[540,600]],P.ink,4);pa('M470 600L610 600L580 660L500 660Z','#4A505C');g.globalAlpha=mix(.5,.15,d);pa('M500 660L580 660L760 980L320 980Z','#F8D98A');g.globalAlpha=1;
 for(let i=0;i<6;i++){const k=((t*.18+i/6)%1);at(150+i*150+Math.sin(t+i)*40,300+k*900,1,t+i,()=>pa('M0 -18C14 -6 14 6 0 18C-14 6 -14 -6 0 -18Z',i%2?'#C9653E':'#B08A3E'))}
 label('JOHN BRITTEN',330,pop(t,B11+.3,.4),PAPR,P.ink,400,0)}]);
// 12 his team finished the bikes: ten bikes appear one by one in a row
S.push([B12,B13,t=>{bg(SAND);rr(-200,300,W+400,40,0,'#5C4033');ground(1260,'#A99B82');
 for(let i=0;i<10;i++){const p=pop(t,B12+.2+i*.17,.3);if(p>0){const r=Math.floor(i/5),c=i%5;at(150+c*195,760+r*290,p*.4,0,()=>racer(0,{col:[P.red,P.teal,AMBER,CLAY,NAVY][(i+r)%5],carb:1,rad:1}))}}
 for(let i=0;i<4;i++)at(200+i*230,1290,.5,0,()=>mate(t,[P.teal,CLAY,NAVY,MOSS][i],.25*Math.abs(Math.sin(t*3+i))));
 label('HIS TEAM FINISHED THE BIKES',330,pop(t,B12+.05,.3),P.ink,PAPR,660);const s=pop(t,tTen-.1,.3);if(s>0)at(540,520,s,-.04,()=>{rr(-210,-90,420,170,18,P.red);fit('ONLY 10',0,40,360,120,PAPR)})}]);
// 13 echo: the factories full of engineers, then the shed and its friends, the bike rides out
S.push([B13,END+.1,t=>{bg(DUSK2);rays(540,900,'#E8A07E',t*.05,18);const sw=eo(pr(t,tHad-.3,tHad+.5));
 at(mix(540,-200,sw),1150,1,0,()=>{works(760,680,'#6F7482',7);for(let i=0;i<8;i++)ci(-300+i*86,-60,14,P.ink)});
 hills(t,'#7A6A58','#5E4E42');at(mix(1300,560,sw),1160,1,0,()=>shed(320,250,.9));
 for(let i=0;i<5;i++){const p=pop(t,tFriends-.2+i*.1,.3);if(p>0)at(mix(1300,240,sw)+i*150,1300,p*.55,0,()=>mate(t,[P.teal,CLAY,NAVY,MOSS,P.red][i],.6*Math.abs(Math.sin(t*3+i))))}
 if(t>tFriends)at(mix(560,1300,eo(pr(t,tFriends+.2,END))),1200+Math.sin(t*14)*3,.5,0,()=>racer(t*20,{col:P.teal,carb:1,rad:1}));
 label('BUILDINGS FULL OF ENGINEERS',330,pop(t,B13+.05,.3),P.ink,PAPR,660);if(t>tHad-.2)label('JOHN BRITTEN HAD A SHED',500,pop(t,tHad-.2,.3),P.red,PAPR,600,.02);if(t>tFriends-.1)label('AND HIS FRIENDS',660,pop(t,tFriends-.1,.3),AMBER,P.ink,420,-.02)}]);
