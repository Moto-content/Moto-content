// Harley-Davidson and the tariff it asked to end. Every scene starts from a spoken phrase in WORDS.
const ph=p=>{const q=p.toLowerCase().split(' '),n=w=>w.toLowerCase().replace(/[^a-z0-9'-]/g,'');for(let i=0;i<WORDS.length;i++)if(q.every((x,j)=>WORDS[i+j]&&n(WORDS[i+j].w)===x))return WORDS[i].a;throw new Error('phrase missing: '+p)};
const A1=0,A2=ph('four years'),A3=ph('rewind'),A4=ph('thirteen managers'),A5=ph('price'),A6=ph('japanese bikes'),A7=ph('so in'),A8=ph('forty-five'),A9=ph("that's harley's"),A10=ph('in 1985'),A11=ph('bankruptcy papers'),A12=ph('then a year'),A13=ph('that october'),A14=ph('harley asked for'),END=STORY.duration;
const tAway=ph('take away'),tAMF=ph('amf'),tBuy=ph('buy harley'),tBorrow=ph('mostly borrowed'),tTariff=ph('tariff on'),tBig=ph('big imported'),tLender=ph('new lender'),tWash=ph('washington'),tGone=ph('was gone'),tBack=ph('give it back'),tShrink=ph('shrinking'),tOut=ph('runs out');
SHAKES.push(A2+1.35,ph('1981')+.1,tBorrow+.1,tTariff+.25,tBack);
const fit=(s,x,y,mw,sz,c,al)=>{g.font=`${sz}px Anton`;const w=g.measureText(s).width;tx(s,x,y,w>mw?sz*mw/w:sz,c,'Anton',al)};
const sh2=(s,x,y,sz,c,d=P.ink,o=8)=>{tx(s,x+o,y+o,sz,d);tx(s,x,y,sz,c)};
const ORANGE='#E3722E',CREAM='#FBF3E1',PLUM='#3B2C45';
// bell jar = "protection"; local coords: base centre at 0,0
function jar(t,label){g.save();g.globalAlpha=.2;pa('M-440 0L-440 -430C-440 -700 440 -700 440 -430L440 0Z','#FFFFFF');g.globalAlpha=1;
 pa('M-440 0L-440 -430C-440 -700 440 -700 440 -430L440 0',null,CREAM,16);pa('M-370 -60L-370 -420C-370 -560 -250 -610 -150 -620',null,'rgba(255,255,255,.75)',14);
 rr(-62,-694,124,46,18,P.ink);ci(0,-712,30,P.ink);rr(-470,-14,940,30,10,P.ink);
 if(label){rr(-190,24,380,84,12,P.red);fit(label,0,86,330,60,CREAM)}g.restore()}
function hook(y){ln([[0,-2400],[0,y-70]],P.ink,10);arc(0,y-32,34,-1.2,3.6,P.ink,14)}
// generic bike, revving: shared helper
function bike(x,y,s,rot,col){at(x,y,s,0,()=>big(rot,col))}
// 1 hook: a bike under a glass jar, the jar is lifted off
S.push([A1,A2,t=>{bg(P.sky);rays(540,640,'#B7DBD2',t*.08,18);ground(1190,P.mus);for(let i=0;i<8;i++)ln([[i*160-40,1190],[i*230-300,1960]],'#D49A2A',6);
 const u=io(pr(t,tAway,tAway+1.3)),y=1196-900*u,sw=Math.sin(t*3)*.03*u;
 bike(540,1180+Math.sin(t*44)*1.5,.92,0,P.red);
 at(540,y,1,sw,()=>{jar(t,'PROTECTION');hook(-712)});if(u>0)for(let i=0;i<5;i++){const k=((t*1.2+i/5)%1);g.globalAlpha=1-k;ci(200+i*170,1160-k*140,10+14*k,CREAM);g.globalAlpha=1}
 const p=pop(t,.24,.3)*(1-eo(pr(t,tAway,tAway+.35)));if(p>0)at(540,350,p,-.03,()=>sh2('1987',0,80,260,P.red))}]);
// 2 four years earlier: the jar comes down
S.push([A2,A3,t=>{bg(P.teal);dots(0,200,1080,1200,'#358D93',(x,y)=>.8*y);ground(1190,P.deep);
 const d=eo(pr(t,A2+.1,A2+1.35)),y=mix(-500,1196,d);bike(540,1180,.92,0,P.red);at(540,y,1,0,()=>{jar(t,'ASKED FOR');if(d<1)hook(-712)});
 if(d>=1)for(let i=0;i<10;i++){const k=pr(t,A2+1.35,A2+2),a=i*.63-3.1;g.globalAlpha=1-k;ln([[540+Math.cos(a)*(470+k*80),1180+Math.sin(a)*(50+k*60)],[540+Math.cos(a)*(510+k*160),1180+Math.sin(a)*(70+k*110)]],CREAM,8);g.globalAlpha=1}
 const p=pop(t,A2+.05,.3);if(p>0)at(540,300,p,.03,()=>{rr(-220,-120,440,200,16,P.mus);tx('1983',0,50,170,P.ink)})}]);
// 3 rewind 1987 -> 1981
S.push([A3,A4,t=>{bg(PLUM);for(let i=0;i<14;i++){const y=((i*157+t*2600)%1800)+60;rr(-20,y,1120,6+(i%3)*5,3,'rgba(251,243,225,.12)')}
 const k=io(pr(t,A3+.1,ph('1981'))),yr=Math.round(mix(1987,1981,k)),j=k<1?Math.sin(t*90)*6:0;
 at(540+j,820,1,0,()=>{rr(-380,-230,760,330,24,P.ink);tx(String(yr),0,60,300,k<1?CREAM:P.mus)});
 const bl=Math.floor(t*4)%2||k>=1;if(bl)for(const s of[0,1])pa(`M${470-s*110} 420L${380-s*110} 480L${470-s*110} 540Z`,P.red);
 if(k>=1){const p=pop(t,ph('1981'),.25);at(540,1150,p,-.03,()=>{rr(-200,-70,400,120,14,P.red);tx('REWIND',0,30,90,CREAM)})}}]);
// 4 thirteen managers buy the company
function person(i,c){const h=i%2?0:8;rr(-44,-150+h,88,150-h,30,c);ci(0,-188+h,38,P.skin);pa(`M-40 ${-196+h}C-40 ${-240+h} 40 ${-240+h} 40 ${-196+h}Z`,P.ink);rr(-6,-140+h,12,60,4,CREAM)}
function factory(){rr(-360,-300,720,300,0,'#C9B48E');for(let i=0;i<4;i++)pa(`M${-360+i*180} -300L${-360+i*180} -400L${-180+i*180} -300Z`,P.brown);rr(240,-520,60,240,0,P.ink);for(let i=0;i<5;i++)rr(-320+i*130,-220,90,110,6,PLUM);rr(-60,-120,120,120,0,P.ink)}
S.push([A4,A5,t=>{bg(CREAM);dots(0,240,1080,880,'#EBD7AE',(x,y)=>.7*(1-y));ground(1180,P.teal);
 at(540,790,1,0,factory);smoke(810,320,t,'#B9AF9C',5,.7,.6);
 const cols=[P.red,P.teal,P.mus,P.deep,ORANGE,PLUM,P.brown];let n=0;
 for(let i=0;i<13;i++){const r=i<7?0:1,x=r?190+(i-7)*140:120+i*140,y=r?1180:1060,k=pop(t,A4+.05+i*.075,.28);if(k>0){n++;at(x,y+Math.sin(t*5+i)*3,k*.92,0,()=>person(i,cols[i%7]))}}
 at(150,330,1,-.04,()=>{rr(-110,-100,220,170,16,P.ink);tx(String(n),0,50,150,P.mus)});
 const s=pop(t,tBuy,.3);if(s>0)at(560,620,s,-.06,()=>{rr(-210,-80,420,140,10,P.red);tx('SOLD',0,45,120,CREAM)});
 const a=pop(t,tAMF,.25);if(a>0)at(880,380,a,.05,()=>{rr(-120,-56,240,104,12,P.ink);tx('AMF',0,34,84,CREAM)})}]);
// 5 price tag, stamped "borrowed"
S.push([A5,A6,t=>{bg(P.mus);rays(540,780,'#F0BE52',-t*.1,20);const sw=Math.sin((t-A5)*2.4)*.12*Math.exp(-(t-A5)*.6);
 ln([[540,200],[540,420]],P.ink,6);at(540,420,1,sw,()=>{rr(-330,0,660,520,30,CREAM);ci(0,60,26,P.mus);ci(0,60,26,null,P.ink,6);tx('ABOUT',0,165,66,P.brown);tx('$80',0,365,190,P.ink);tx('MILLION',0,460,100,P.ink);
  const k=pr(t,tBorrow,tBorrow+.12);if(k>0)at(0,600,mix(1.8,1,eo(k)),-.2,()=>{g.globalAlpha=.9;rr(-300,-70,600,130,10,null,P.red,14);fit('BORROWED',0,40,540,104,P.red);g.globalAlpha=1})})}]);
// 6 imports stream past a lone red bike
S.push([A6,A7,t=>{bg(P.sky);ground(760,'#9AA6A4');ground(1060,P.mus);ln([[-50,910],[1130,910]],CREAM,6);
 const cs=[P.teal,P.deep,CREAM,ORANGE,P.steel];for(let i=0;i<7;i++){const x=1500-((t*800+i*330)%2300);at(x,1020,.55,0,()=>at(0,0,-1,0,()=>cub(t*-14,cs[i%5]),1))}
 bike(330,1290,.6,0,P.red);
 const p=pop(t,A6+.1,.3);if(p>0)at(540,420,p,-.02,()=>{rr(-300,-90,600,150,14,P.ink);tx('IMPORTS',0,40,110,P.paper)})}]);
// 7 toll gate for big imports
S.push([A7,A8,t=>{bg(P.deep);ground(800,'#2A5560');pa('M440 800L640 800L1080 1500L0 1500Z','#5E6A70');for(let i=0;i<6;i++){const z=((i/6+(t-A7)*.3)%1),y=800+700*z*z;rr(530-8-20*z,y,16+40*z,8+40*z*z,4,CREAM)}
 const a=eo(pr(t,tTariff,tTariff+.3)),ang=mix(-1.45,0,a);rr(150,640,60,520,8,P.ink);at(180,700,1,ang,()=>{for(let i=0;i<8;i++)rr(i*95,-26,95,52,0,i%2?CREAM:P.red);rr(0,-26,760,52,10,null,P.ink,6)});ci(180,700,34,P.mus);
 const b=pop(t,tBig,.3);if(b>0)at(780,560,b,.04,()=>{rr(-200,-110,400,200,16,P.mus);rr(-184,-94,368,168,10,null,P.ink,6);tx('OVER',0,-10,64,P.ink);tx('700cc',0,70,90,P.red)});
 const y=pop(t,A7+.25,.3);if(y>0)at(700,330,y,-.04,()=>sh2('1983',0,60,200,CREAM));
 const c=eo(pr(t,A7,tTariff+.2));at(mix(1200,760,c),1220,.55,0,()=>at(0,0,-1,0,()=>big(t*(1-c)*20,ORANGE),1))}]);
// 8 true-scale chart of the extra duty, year by year
S.push([A8,A9,t=>{bg(CREAM);const X0=200,X1=980,Y0=1180,Y1=540,v=[45,35,20,15,10],sx=v=>Y0-(Y0-Y1)*v/50;
 fit('EXTRA TARIFF ABOVE QUOTA, %',540,330,840,64,P.ink);for(let q=0;q<=50;q+=10){ln([[X0,sx(q)],[X1,sx(q)]],'#E3D6BA',3);tx(String(q),X0-30,sx(q)+16,44,P.steel,'Anton','right')}ln([[X0,Y0],[X1,Y0]],P.ink,6);
 v.forEach((p,i)=>{const s=i?tShrink+(i-1)*.5:A8+.05,k=eo(pr(t,s,s+.35));if(k<=0)return;const x=X0+40+i*150,h=(Y0-sx(p))*k;rr(x,Y0-h,110,h,[10,10,0,0],i?P.teal:P.red);tx(String(p),x+55,Y0-h-20,62,i?P.deep:P.red);tx('YR '+(i+1),x+55,Y0+60,44,P.ink)});
 const e=pop(t,ph('five years'),.3);if(e>0)at(540,1250,e,0,()=>{})}]);
// 9 Harley's clock
S.push([A9,A10,t=>{bg(P.red);rays(540,800,'#C93A25',t*.2,16);const R=330;ci(540,800,R+30,P.ink);ci(540,800,R,CREAM);for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5;ln([[540+R*.78*Math.cos(a),800+R*.78*Math.sin(a)],[540+R*.95*Math.cos(a),800+R*.95*Math.sin(a)]],P.ink,14);tx(String(i+1),540+R*.6*Math.cos(a),822+R*.6*Math.sin(a),64,P.ink)}
 const a=-Math.PI/2+(t-A9)*3.2;ln([[540,800],[540+R*.82*Math.cos(a),800+R*.82*Math.sin(a)]],P.red,16);ci(540,800,26,P.ink);
 const p=pop(t,A9+.05,.25);if(p>0)at(540,330,p,-.03,()=>{rr(-260,-90,520,140,14,P.ink);tx('5 YEARS',0,36,104,P.mus)})}]);
// 10 1985: the money gauge falls to empty
S.push([A10,A11,t=>{bg(P.ink);for(let i=0;i<30;i++)ci((i*211)%1080,250+(i*97)%1000,3,'#2E3546');const R=320,cx=540,cy=900;
 arc(cx,cy,R,Math.PI,2*Math.PI,P.steel,40);arc(cx,cy,R,Math.PI,Math.PI*1.18,P.red,40);tx('E',cx-R+30,cy+70,80,P.red);tx('F',cx+R-30,cy+70,80,CREAM);
 const k=eo(pr(t,A10+.2,tOut+.3)),v=mix(.75,.04,k)+Math.sin(t*30)*.01*k,a=Math.PI*(1+v);ln([[cx,cy],[cx+(R-30)*Math.cos(a),cy+(R-30)*Math.sin(a)]],P.mus,16);ci(cx,cy,34,P.mus);
 tx('CASH',cx,cy-120,70,P.steel);const p=pop(t,A10+.1,.3);if(p>0)at(540,380,p,.03,()=>sh2('1985',0,60,200,P.mus,P.red));
 if(k>.9&&Math.floor(t*5)%2)ci(cx-R+60,cy-120,26,P.red)}]);
// 11 bankruptcy papers, then a lifebuoy
S.push([A11,A12,t=>{bg(P.teal);const sea=1180;
 const k=eo(pr(t,A11,A11+.45));at(540,mix(-300,640,k),1,mix(-.3,-.06,k),()=>{for(let i=3;i>=0;i--)rr(-260+i*12,-330+i*12,520,660,8,i?'#E6DCC4':CREAM);for(let i=0;i<8;i++)rr(-200,-120+i*44,i%3?380:260,14,7,'#C8BFA9');tx('BANKRUPTCY',0,-230,84,P.ink);tx('PAPERS',0,-160,60,P.red)});
 const b=eo(pr(t,tLender,tLender+.5));if(b>0){ln([[900,-40],[mix(900,720,b),mix(-200,900,b)-120]],CREAM,8);at(mix(900,720,b),mix(-200,900,b),1,t*.8,()=>{ci(0,0,150,P.red);ci(0,0,80,P.teal);for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2+.4);rr(-34,-150,68,72,6,CREAM);g.restore()}ci(0,0,150,null,P.ink,8);ci(0,0,80,null,P.ink,8)})}
 const p=pop(t,tLender,.3);if(p>0)at(330,1080,p,-.04,()=>{rr(-200,-70,400,120,14,P.ink);tx('NEW LENDER',0,30,74,P.mus)})}]);
// 12 a letter flies to Washington, a year early
function capitol(){rr(-300,-160,600,160,0,CREAM);for(let i=0;i<9;i++)rr(-270+i*66,-150,22,140,4,'#E0D3B4');rr(-330,-190,660,40,0,CREAM);rr(-120,-290,240,100,0,CREAM);for(let i=0;i<5;i++)rr(-100+i*46,-280,16,80,3,'#E0D3B4');pa('M-130 -290C-130 -430 130 -430 130 -290Z',CREAM);rr(-8,-470,16,60,4,CREAM);ci(0,-480,14,CREAM)}
S.push([A12,A13,t=>{bg(P.sky);ci(840,420,110,P.mus);at(700,1180,1.15,0,capitol);ground(1180,P.teal);
 const k=io(pr(t,A12+.3,tWash+.4)),x=mix(120,640,k),y=mix(1100,860,k)-Math.sin(k*Math.PI)*380;
 at(x,y,mix(1,.45,k),Math.sin(t*6)*.12,()=>{rr(-170,-110,340,220,10,CREAM);pa('M-170 -110L0 20L170 -110',null,P.ink,8);rr(-170,-110,340,220,10,null,P.ink,8);ci(0,20,26,P.red)});
 const p=pop(t,ph('year early'),.3);if(p>0)at(330,370,p,-.05,()=>{rr(-250,-110,500,190,16,P.red);tx('1 YEAR',0,-6,90,CREAM);tx('EARLY',0,70,74,P.mus)});
 const n=pop(t,ph("we don't"),.3);if(n>0)at(560,1260-0,n,0,()=>{})}]);
// 13 October 1987: the gate lifts, bikes ride through
S.push([A13,A14,t=>{bg(P.deep);ground(800,'#2A5560');pa('M440 800L640 800L1080 1500L0 1500Z','#5E6A70');for(let i=0;i<6;i++){const z=((i/6+(t-A13)*.9)%1),y=800+700*z*z;rr(530-8-20*z,y,16+40*z,8+40*z*z,4,CREAM)}
 const a=eo(pr(t,tGone-.2,tGone+.3)),ang=mix(0,-1.45,a);rr(150,640,60,520,8,P.ink);at(180,700,1,ang,()=>{for(let i=0;i<8;i++)rr(i*95,-26,95,52,0,i%2?CREAM:P.red);rr(0,-26,760,52,10,null,P.ink,6)});ci(180,700,34,P.mus);
 const c=pr(t,tGone,A14);if(c>0)for(let i=0;i<3;i++){const q=cl(c*1.4-i*.25);if(q>0)at(mix(1250,-400,q),1150+i*40,.5,0,()=>at(0,0,-1,0,()=>big(t*30,[ORANGE,P.teal,P.mus][i]),1))}
 const p=pop(t,A13+.1,.3);if(p>0)at(680,360,p,.03,()=>{rr(-300,-100,600,170,16,P.mus);tx('OCT 1987',0,46,120,P.ink)})}]);
// 14 echo: the jar goes back up and the bike rides out
S.push([A14,END+.1,t=>{bg(P.sky);rays(540,640,'#B7DBD2',-t*.08,18);ground(1190,P.mus);for(let i=0;i<8;i++)ln([[i*160-40-((t*300)%160),1190],[i*230-300-((t*300)%160),1960]],'#D49A2A',6);
 const r=eo(pr(t,A14+.1,ph('and then')+.1)),u=io(pr(t,tBack-.2,tBack+.8));
 const bx=mix(540,540,r)+mix(0,700,io(pr(t,tBack,END+.6)));bike(bx,1180,.92,t*20*pr(t,tBack,END),P.red);
 at(540,mix(1196,-200,u),1,0,()=>{jar(t,u>0?'GIVEN BACK':'ASKED FOR');hook(-712)});
 const p=pop(t,A14+.1,.3);if(p>0)at(540,300,p*(1-pr(t,tBack-.3,tBack)),-.03,()=>sh2('1983',0,80,200,P.red));
 const q=pop(t,tBack,.3);if(q>0)at(540,300,q,.03,()=>sh2('1987',0,80,200,P.teal))}]);
