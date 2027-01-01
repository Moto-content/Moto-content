// Thierry Sabine: lost in the Sahara, then a race across it. Every scene starts on the spoken phrase it shows.
function said(phrase){
 const want=phrase.toLowerCase().split(' '),nm=w=>w.toLowerCase().replace(/[^a-z0-9'-]/g,'');
 for(let i=0;i<WORDS.length;i++){let ok=true;for(let j=0;j<want.length;j++){if(!WORDS[i+j]||nm(WORDS[i+j].w)!==want[j]){ok=false;break}}if(ok)return WORDS[i].a}
 throw new Error('phrase missing from the voice: '+phrase)}
const tLost=said('got lost'),tSahara=said('the sahara on'),C2=said('and decided'),tElse=said('everyone else'),
 C3=said('he was racing'),tAfr=said('from africa'),tFra=said('to france'),tWay=said('lost his way'),
 C4=said('the story goes'),tAlone=said('alone out'),tDays=said('three days'),
 C5=said('he was found'),tFound=said('found'),tHome=said('came home'),tIdea=said('an idea'),
 C6=said('a race from'),tParis=said('paris'),tAcross=said('across the'),tDakar=said('to dakar'),tSen=said('senegal'),
 C7=said('cars trucks'),tTrucks=said('trucks'),tBikes=said('and motorbikes'),tList=said('all on one'),
 C8=said('about 10000'),C9=said('fewer than half'),tFin=said('the finish'),
 C10=said('and the winner'),tNot=said('not a car'),C11=said('cyril neveu'),tYam=said('on a yamaha'),
 C12=said('sabine called'),tGo=said('who go'),tDream=said('and a dream'),tStay=said('stay behind'),
 C13=said('a man got'),tInv=said('and invited'),tWorld=said('whole world'),END=STORY.duration;
SHAKES.push(tFound+.02,tNot+.05);
const SUN='#F2A93B',D1='#F0C987',D2='#E2A561',D3='#C98148',D4='#A8643A',SKY='#F7DDA8',NITE='#1C2444',NITE2='#2C3862',CREAM='#FBF3E1',
 SEA='#8FC3C4',LAND='#E8CF9C',EURO='#B9CFA0',ROUTE='#D6412B',OLIVE='#6E7B3C',PLUM='#5A3550',SAGE='#A9C29B',GOLD='#E9B949';
// text helpers for this story
function sized(s,x,y,maxw,sz,c){g.font=`${sz}px Anton`;const w=g.measureText(s).width;tx(s,x,y,w>maxw?sz*maxw/w:sz,c,'Anton','center')}
function banner(s,y,k,fill=P.ink,ink=CREAM,w=560,tilt=.02){if(k<=0)return;at(540,y,k,tilt,()=>{pa(`M${-w/2-40} -78L${w/2+40} -86L${w/2+22} 52L${-w/2-24} 60Z`,fill);sized(s,0,22,w,90,ink)})}
function chop(s,x,y,k,w=460,c=ROUTE,tilt=-.08){if(k<=0)return;at(x,y,mix(2.4,1,eo(k)),tilt,()=>{g.globalAlpha=cl(k*3);rr(-w/2-24,-84,w+48,156,16,CREAM,c,12);sized(s,0,38,w,118,c);g.globalAlpha=1})}
// layered dunes; off scrolls them sideways
function dunes(t,off,base=1100){const L=[[D1,base-140,.35,90],[D2,base-40,.6,110],[D3,base+70,.9,130],[D4,base+200,1.2,90]];
 L.forEach(([c,y,sp,amp],i)=>{g.beginPath();g.moveTo(-200,H);for(let x=-200;x<=W+200;x+=40){const u=(x+off*sp)/(340+i*90);g.lineTo(x,y-amp*Math.abs(Math.sin(u))-20*Math.sin(u*2.3+i))}g.lineTo(W+200,H);g.closePath();g.fillStyle=c;g.fill()})}
function sun(x,y,r,t){for(let i=0;i<12;i++){const a=t*.4+i*Math.PI/6;ln([[x+Math.cos(a)*(r+18),y+Math.sin(a)*(r+18)],[x+Math.cos(a)*(r+58),y+Math.sin(a)*(r+58)]],SUN,12)}ci(x,y,r,SUN);ci(x-r*.3,y-r*.25,r*.35,'#F7C565')}
// a generic trail bike facing right, ground at 0; o.rider adds a faceless helmeted rider
function trail(rot,o={}){const c=o.col||P.teal,hc=o.helm||CREAM;shadow(250);
 wheel(-170,-100,100,rot,28);wheel(178,-100,100,rot,28);
 ln([[-170,-100],[-20,-160]],P.ink,18);ln([[178,-100],[118,-328]],P.lite,16);ln([[112,-334],[80,-380]],P.ink,10);
 ln([[15,-185],[-95,-270],[-215,-292]],'#5A5F6A',16);
 ln([[118,-322],[-10,-292],[-55,-160],[45,-145],[118,-322]],P.ink,10);
 rr(-55,-238,100,96,16,P.steel,P.ink,5);for(let i=0;i<4;i++)rr(-66,-226+i*21,122,7,3,P.ink);
 pa('M124 -330C100 -386 6 -392 -24 -330L-12 -298L112 -298Z',c,P.ink,5);
 rr(-212,-340,206,30,14,P.ink);pa('M-200 -332L-270 -366L-262 -340L-200 -314Z',c,P.ink,4);
 pa('M150 -262C200 -276 252 -246 270 -206L250 -198C232 -228 202 -242 152 -240Z',c,P.ink,4);
 rr(118,-366,72,64,12,CREAM,P.ink,4);
 if(o.rider){const bob=Math.sin((o.t||0)*9)*4;ln([[-82,-344],[-10,-250],[-24,-176]],OLIVE,26);ln([[-86,-350],[-6,-500+bob]],o.suit||ROUTE,44);ln([[-10,-470+bob],[80,-382]],o.suit||ROUTE,22);
  ci(24,-548+bob,50,hc,P.ink,6);pa(`M38 ${-566+bob}C70 ${-566+bob} 82 ${-546+bob} 76 ${-526+bob}L34 ${-526+bob}Z`,P.ink)}}
// a boxy four-wheel-drive car and a truck, ground at 0, facing right
function jeep(rot,c){shadow(230);wheel(-140,-70,72,rot,22);wheel(150,-70,72,rot,22);rr(-220,-230,440,140,20,c,P.ink,6);pa('M-150 -230L-110 -330L120 -330L170 -230Z',c,P.ink,6);rr(-100,-316,90,76,8,SEA);rr(10,-316,100,76,8,SEA);rr(-200,-360,300,26,8,P.ink)}
function truck(rot,c){shadow(300);for(const x of[-230,-80,200])wheel(x,-80,80,rot,24);rr(-330,-380,380,270,14,c,P.ink,6);for(let i=0;i<4;i++)ln([[-300+i*90,-360],[-300+i*90,-130]],'rgba(0,0,0,.2)',6);rr(80,-330,200,220,24,CREAM,P.ink,6);rr(140,-310,110,80,10,SEA);rr(70,-130,230,26,8,P.ink)}
// a stylised map: x = 540 + lon*18, y = 300 + (55 - lat)*18 (true proportions, no borders)
const MX=lon=>540+lon*18,MY=lat=>300+(55-lat)*18,mp=(lon,lat)=>[MX(lon),MY(lat)];
function mapbg(t){bg(SEA);for(let i=0;i<9;i++){const y=260+i*150+Math.sin(t+i)*6;ln([[-50,y],[1130,y+20]],'#A3CFCF',3)}
 const poly=(pts,c)=>{g.beginPath();pts.forEach((p,i)=>{const[x,y]=mp(...p);i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=P.ink;g.lineWidth=5;g.stroke()};
 poly([[-6,36],[-10,31],[-17,21],[-17.4,14.7],[-13,9],[-8,4.5],[0,5.5],[9,4],[10,-8],[45,-8],[45,31],[32,31],[20,31],[10,37]],LAND);
 poly([[-9,37],[-9,43.5],[-2,43.5],[-4.5,48],[2,51],[8,54],[30,57],[30,40],[18,40],[12,44],[7.5,43.7],[3,42.5],[-2,36.7]],EURO);
 g.save();g.globalAlpha=.45;dots(MX(-12),MY(30),MX(30),MY(16),D2,(x,y)=>.6*Math.sin(Math.PI*x)*Math.sin(Math.PI*y)+.2,30);g.restore()}
function town(lon,lat,name,k,dx=0,dy=-40){if(k<=0)return;const[x,y]=mp(lon,lat);ci(x,y,16*k,P.ink);ci(x,y,8*k,CREAM);if(name)at(x+dx,y+dy,k,0,()=>{g.font='52px Anton';const w=g.measureText(name).width;rr(-w/2-16,-50,w+32,66,10,P.ink);tx(name,0,2,52,CREAM)})}
function dashTo(pts,k,c,w){const L=[];let tot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(d);tot+=d}
 let left=tot*cl(k);g.save();g.setLineDash([26,18]);g.beginPath();g.moveTo(...pts[0]);let end=pts[0];
 for(let i=1;i<pts.length&&left>0;i++){const f=Math.min(1,left/L[i-1]);end=[mix(pts[i-1][0],pts[i][0],f),mix(pts[i-1][1],pts[i][1],f)];g.lineTo(...end);left-=L[i-1]}
 g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke();g.restore();return end}
// a faceless helmet marker for the map
function pin(x,y,c){ci(x,y-30,26,c,P.ink,5);pa(`M${x-14} ${y-10}L${x+14} ${y-10}L${x} ${y+14}Z`,P.ink)}

// 1 hook: one small rider alone on huge dunes under a hard sun, tracks wandering behind him
S.push([0,C2,t=>{bg(SKY);sun(800,470,110,t);dunes(t,t*30,1150);
 const k=eo(pr(t,0,C2));for(let i=0;i<26;i++){const u=i/26;if(u>k)break;ci(mix(150,560,u)+Math.sin(u*14)*60,1230-u*30+Math.cos(u*9)*16,7,D4)}
 at(mix(150,560,k)+Math.sin(k*14)*60,1235-k*30,.62,Math.sin(t*5)*.03,()=>trail(t*5,{rider:1,t}));
 banner('THIERRY SABINE',330,pop(t,.05,.3),P.ink,GOLD,440);if(t>tSahara-.2)banner('LOST IN THE SAHARA',490,pop(t,tSahara-.2,.3),ROUTE,CREAM,520,-.02)}]);
// 2 and decided everyone else should try it: riders pour in from the left across the dunes
S.push([C2,C3,t=>{bg('#F5CF8E');for(let i=0;i<14;i++)ln([[0,240+i*80],[1080,240+i*80]],'#F0C47C',18);dunes(t,t*140,1180);
 for(let i=0;i<7;i++){const p=pr(t,C2+i*.18,C2+i*.18+1.6);if(p<=0)continue;const x=mix(-250,1300,p)-((i%2)*80),y=1050+((i*137)%5)*55;
  at(x,y+Math.sin(t*12+i)*5,.38+.05*(i%3),0,()=>trail(t*14,{rider:1,t:t+i,col:[P.teal,ROUTE,PLUM,OLIVE][i%4],suit:[NITE2,P.teal,ROUTE,PLUM][i%4]}))}
 banner('AND DECIDED',330,pop(t,C2+.05,.3),P.ink,CREAM,380);if(t>tElse-.15)chop('EVERYONE ELSE',540,560,pr(t,tElse-.1,tElse+.1),520,ROUTE,-.06)}]);
// 3 racing from Africa to France, then off the route: the map line, a rider marker that drifts away
S.push([C3,C4,t=>{mapbg(t);const A=mp(-4,5.3),N=mp(7.3,43.7),T=mp(15.5,21.5);
 town(-4,5.3,'AFRICA',pop(t,tAfr-.1,.3),0,60);town(7.3,43.7,'FRANCE',pop(t,tFra-.1,.3),120,-30);
 const road=[A,mp(0,14),mp(6,24),mp(9,33),N];dashTo(road,pr(t,C3,tWay+.2),ROUTE,10);
 const lo=eo(pr(t,tWay-.2,C4));const onr=dashTo(road,0,ROUTE,0);
 const p=pr(t,C3+.2,tWay);let x=mix(A[0],mix(MX(4),T[0],lo),eo(p)),y=mix(A[1],mix(MY(19),T[1],lo),eo(p));
 if(lo>0){for(let i=0;i<8;i++){const u=i/8*lo;ci(mix(MX(4),T[0],u)+Math.sin(u*20)*20,mix(MY(19),T[1],u),6,P.ink)}x+=Math.sin(t*6)*8}
 pin(x,y,GOLD);banner('A RALLY',330,pop(t,C3+.05,.3),P.ink,CREAM,300);if(t>tWay-.15)chop('LOST HIS WAY',540,700,pr(t,tWay-.1,tWay+.1),440,ROUTE,.05)}]);
// 4 the story goes, three days alone: the sky turns day to night three times over one parked bike
S.push([C4,C5,t=>{const p=pr(t,C4,C5),cyc=p*3,ph=cyc%1,day=Math.sin(ph*Math.PI);bg(lerpC(NITE,SKY,day));
 if(day<.5)for(let i=0;i<30;i++){g.globalAlpha=(1-day*2)*(.5+.5*Math.sin(t*3+i));ci((i*197)%1080,260+(i*89)%600,4,CREAM)}g.globalAlpha=1;
 const sx=mix(120,960,ph),sy=900-Math.sin(ph*Math.PI)*520;if(day>.15)sun(sx,sy,70,t);else ci(sx,sy,50,'#E8E3CF');
 dunes(t,200,1120);g.save();g.globalAlpha=.35+.65*day;at(540,1240,.8,0,()=>trail(0,{}));g.restore();
 for(let i=0;i<3;i++){const k=pop(t,C4+.2+i*(C5-C4-.6)/3,.3);if(k>0)at(330+i*210,660,k,0,()=>{ci(0,0,60,i<Math.floor(cyc)+1?GOLD:CREAM,P.ink,6);sized(String(i+1),0,26,70,76,P.ink)})}
 banner('THE STORY GOES',330,pop(t,C4+.05,.3),P.ink,CREAM,460);if(t>tDays-.15)banner('ALONE FOR THREE DAYS',490,pop(t,tDays-.15,.3),ROUTE,CREAM,560,-.02)}]);
// 5 he was found, and came home with an idea: a flare of light, then a notebook with a sketched route
S.push([C5,C6,t=>{const h=pr(t,tHome-.2,tHome+.3);bg(lerpC('#F4C57E',CREAM,h));rays(540,820,lerpC('#F7D9A0','#F3E8CF',h),t*.15,20);
 if(h<1){g.globalAlpha=1-h;dunes(t,300,1200);at(540,1250,.7,0,()=>trail(0,{rider:1,t}));const f=pop(t,tFound-.15,.4);ci(540,560,160*f,'#FFF2C4');ci(540,560,80*f,'#FFFFFF');g.globalAlpha=1}
 if(h>0){at(540,mix(1500,900,eo(h)),1,-.04,()=>{rr(-330,-380,660,680,20,'#FFFDF6',P.ink,8);for(let i=0;i<9;i++)ln([[-290,-300+i*70],[290,-300+i*70]],'#C9DCE6',4);ln([[-340,-380],[-340,300]],ROUTE,8);
  const q=pr(t,tIdea-.2,C6);g.save();g.setLineDash([20,14]);pa('M-200 -260C-60 -200 -40 -40 -140 60C-220 140 60 200 180 160',null,P.ink,8);g.restore();
  g.save();g.beginPath();g.rect(-330,-380,660*q,680);g.clip();pa('M-200 -260C-60 -200 -40 -40 -140 60C-220 140 60 200 180 160',null,ROUTE,12);g.restore();
  ci(-200,-260,16,P.ink);ci(180,160,16,ROUTE)});
  const b=pop(t,tIdea-.1,.35);if(b>0)at(820,520,b,.1,()=>{ci(0,0,80,GOLD,P.ink,7);rr(-34,70,68,50,8,P.steel,P.ink,5);for(let i=0;i<8;i++){const a=i*Math.PI/4+t;ln([[Math.cos(a)*100,Math.sin(a)*100],[Math.cos(a)*130,Math.sin(a)*130]],GOLD,10)}})}
 if(t<tHome)chop('FOUND',540,360,pr(t,tFound-.1,tFound+.1),300,P.teal,-.05);if(t>tIdea-.2)banner('AN IDEA',330,pop(t,tIdea-.2,.3),P.ink,GOLD,300,.03)}]);
// 6 Paris, across the Sahara, to Dakar: the real route drawn on the map, town by town
S.push([C6,C7,t=>{mapbg(t);const route=[mp(2.35,48.86),mp(-1,41),mp(3,36.5),mp(3,28),mp(4,20),mp(-4,16),mp(-10,14.5),mp(-17.4,14.7)];
 const k=pr(t,tParis-.1,tSen);const e=dashTo(route,eo(k),ROUTE,12);
 town(2.35,48.86,'PARIS',pop(t,tParis-.1,.3),170,20);if(t>tAcross-.1)at(MX(4),MY(25),pop(t,tAcross-.1,.3),-.05,()=>{rr(-170,-56,340,80,12,D4);tx('SAHARA',0,8,60,CREAM)});
 town(-17.4,14.7,'DAKAR',pop(t,tDakar,.3),60,80);if(t>tSen-.1)at(MX(-17.4)+60,MY(14.7)+170,pop(t,tSen-.1,.3),0,()=>tx('SENEGAL',0,0,46,P.ink));
 if(k>0&&k<1)at(e[0],e[1],.22,0,()=>trail(t*8,{rider:1,t}));banner('A RACE',330,pop(t,C6+.05,.3),P.ink,CREAM,280)}]);
// 7 cars, trucks and motorbikes, all on one results list
S.push([C7,C8,t=>{bg(SAGE);for(let i=0;i<8;i++)rr(-60+i*160,180,80,1400,0,'#B5CCA7');const l=eo(pr(t,tList-.2,tList+.5));
 if(l<1){g.globalAlpha=1-l;const y=1000;const a=pop(t,C7,.3),b=pop(t,tTrucks-.05,.3),c=pop(t,tBikes,.3);
  if(a>0)at(270,y-260,a*.55,0,()=>jeep(t*2,ROUTE));if(b>0)at(720,y+20,b*.42,0,()=>truck(t*2,P.teal));if(c>0)at(330,y+330,c*.6,0,()=>trail(t*6,{rider:1,t,col:PLUM}));g.globalAlpha=1}
 if(l>0)at(540,mix(1700,880,l),1,.02,()=>{rr(-380,-470,760,940,20,CREAM,P.ink,8);sized('RESULTS',0,-370,400,80,P.ink);ln([[-330,-340],[330,-340]],P.ink,6);
  const kinds=['bike','car','bike','truck','car','bike'];kinds.forEach((kd,i)=>{const y=-250+i*120,q=pop(t,tList+.1+i*.1,.25);if(q<=0)return;at(-260,y+30,q,0,()=>sized(String(i+1),0,20,60,64,P.ink));
   at(-20,y+78,q*.22,0,()=>{if(kd=='bike')trail(0,{col:PLUM});else if(kd=='car')jeep(0,ROUTE);else truck(0,P.teal)});rr(130,y-6,mix(80,200,(i*37%5)/5),22,8,'#D8CBB0')})});
 banner(t<tList-.15?'CARS, TRUCKS, MOTORBIKES':'ALL ON ONE LIST',330,t<tList-.15?pop(t,C7+.05,.3):pop(t,tList-.15,.3),t<tList-.15?P.ink:ROUTE,CREAM,640)}]);
// 8 about ten thousand kilometres: an odometer rolls while the bike bounces over dunes
S.push([C8,C9,t=>{bg('#F3B76B');sun(900,420,80,t);dunes(t,t*500,1200);const j=Math.abs(Math.sin(t*5))*40;
 at(360,1240-j,.6,Math.sin(t*5)*.08,()=>trail(t*18,{rider:1,t,col:P.teal,suit:ROUTE}));for(let i=0;i<5;i++){const k=((t*1.5+i/5)%1);g.globalAlpha=(1-k)*.6;ci(200-k*260,1240-k*60,20+k*40,'#F8DDA8');g.globalAlpha=1}
 const v=Math.round(10000*eo(pr(t,C8,C9-.3))),s=String(v).padStart(5,'0');at(540,640,pop(t,C8,.35),0,()=>{rr(-330,-110,660,200,20,P.ink);for(let i=0;i<5;i++){rr(-300+i*118,-86,104,152,10,i==4?CREAM:'#2B3142');sized(s[i],-248+i*118,34,80,120,i==4?P.ink:CREAM)}});
 banner('ABOUT 10,000 KM',330,pop(t,C8+.05,.3),ROUTE,CREAM,440)}]);
// 9 fewer than half made it to the finish: ten racers, six stop in the sand (74 of 182 finished: about 4 in 10)
S.push([C9,C10,t=>{bg('#F6E2B3');dunes(t,40,1240);const fl=Math.sin(t*7)*.1;
 at(880,520,1,0,()=>{ln([[0,0],[0,700]],P.ink,10);at(0,0,1,fl,()=>{for(let r=0;r<3;r++)for(let c=0;c<4;c++)rr(c*40,r*40,40,40,0,(r+c)%2?P.ink:CREAM)})});
 for(let i=0;i<10;i++){const r=Math.floor(i/5),c=i%5,out=[1,3,4,6,7,9].includes(i),s=out?eo(pr(t,tFin-.6+i*.05,tFin+.4)):0;
  at(170+c*150,930+r*230+s*60,.24,0,()=>{g.globalAlpha=1-s*.75;const kd=i%3;if(kd==0)trail(out?0:t*10,{rider:1,t:t+i});else if(kd==1)jeep(out?0:t*6,ROUTE);else truck(out?0:t*6,P.teal);g.globalAlpha=1});if(s>0){const x=170+c*150,y=930+r*230+s*60;pa(`M${x-95} ${y+14}C${x-70} ${y+14-130*s} ${x+70} ${y+14-130*s} ${x+95} ${y+14}Z`,D3)}}
 banner('FEWER THAN HALF',330,pop(t,C9+.05,.3),P.ink,CREAM,460);if(t>tFin-.15)banner('MADE IT TO THE FINISH',490,pop(t,tFin-.15,.3),P.teal,CREAM,560,-.02);
 if(t>tFin)at(540,640,pop(t,tFin,.3),0,()=>{rr(-200,-44,400,64,10,CREAM,P.ink,4);tx('74 OF 182 FINISHED',0,6,42,P.ink)})}]);
// 10 and the winner overall? not a car: a podium with a question mark, a car crossed out
S.push([C10,C11,t=>{bg(PLUM);rays(540,1000,'#66405C',t*.1,16);const pd=(x,w,h,n)=>{rr(x-w/2,1340-h,w,h,8,CREAM,P.ink,6);sized(n,x,1340-h+110,80,100,P.ink)};
 pd(540,280,360,'1');pd(260,240,240,'2');pd(820,240,170,'3');const q=pop(t,C10+.1,.35);if(q>0&&t<tNot)at(540,800,q,Math.sin(t*4)*.1,()=>sized('?',0,80,300,320,GOLD));
 const c=pop(t,tNot-.1,.3);if(c>0)at(540,980,c*.5,0,()=>{jeep(0,ROUTE);const x=eo(pr(t,tNot+.1,tNot+.4));if(x>0){ln([[-260,-420],[mix(-260,260,x),mix(-420,60,x)]],P.ink,34)}});
 banner('THE WINNER OVERALL?',330,pop(t,C10+.05,.3),GOLD,P.ink,520);if(t>tNot-.1)chop('NOT A CAR',540,560,pr(t,tNot-.05,tNot+.12),400,ROUTE,.06)}]);
// 11 Cyril Neveu on a Yamaha motorbike: the bike lands on the top step, confetti falls
S.push([C11,C12,t=>{bg(PLUM);rays(540,1000,'#6D4664',t*.2,16);for(let i=0;i<30;i++){const k=((t*.35+i/30)%1);at((i*131)%1080,200+k*1300,1,t*3+i,()=>rr(-10,-6,20,12,3,[GOLD,ROUTE,P.teal,CREAM][i%4]))}
 const pd=(x,w,h,n)=>{rr(x-w/2,1340-h,w,h,8,CREAM,P.ink,6);sized(n,x,1340-h+110,80,100,P.ink)};pd(540,280,360,'1');pd(260,240,240,'2');pd(820,240,170,'3');
 const d=eo(pr(t,C11,C11+.6));at(540,mix(500,980,d),.5,0,()=>trail(t*2,{rider:1,t,col:P.teal,suit:GOLD}));at(260,1100,.32,0,()=>jeep(0,'#8C949B'));at(820,1170,.32,0,()=>jeep(0,'#7C6E60'));
 banner('CYRIL NEVEU',330,pop(t,C11+.05,.3),GOLD,P.ink,380);if(t>tYam-.15)banner('ON A YAMAHA XT500',490,pop(t,tYam-.15,.3),P.ink,CREAM,600,-.02)}]);
// 12 a challenge for those who go, a dream for those who stay behind: the screen splits, rider above, a window below
S.push([C12,C13,t=>{bg(NITE);const sp=eo(pr(t,tDream-.2,tDream+.4));
 g.save();g.beginPath();g.rect(-200,-200,W+400,mix(1920,960,sp)+200);g.clip();bg(SKY);sun(820,420,70,t);dunes(t,t*80,mix(1250,900,sp));at(mix(420,520,pr(t,C12,tStay)),mix(1240,900,sp)+Math.sin(t*9)*4,mix(.7,.45,sp),-.12,()=>trail(t*12,{rider:1,t}));g.restore();
 if(sp>0){const y0=mix(1920,960,sp);rr(-200,y0,W+400,1200,0,NITE2);rr(120,y0+180,440,320,14,'#F3D78A',P.ink,10);ln([[340,y0+180],[340,y0+500]],P.ink,8);ln([[120,y0+340],[560,y0+340]],P.ink,8);
  at(260,y0+500,1,0,()=>{rr(-70,-170,140,170,40,PLUM);ci(0,-210,52,P.skin2)});for(let i=0;i<3;i++)ci(560+i*70,y0+440-i*60,10+i*8,CREAM);
  at(810,y0+300,pop(t,tDream,.4),0,()=>{ci(0,0,150,CREAM,P.ink,6);g.save();g.beginPath();g.arc(0,0,140,0,7);g.clip();rr(-150,-150,300,300,0,SKY);pa('M-160 60C-80 0 0 30 60 10C110 -5 140 20 160 40L160 160L-160 160Z',D2);at(0,70,.16,0,()=>trail(t*12,{rider:1,t}));g.restore()})}
 banner('A CHALLENGE FOR THOSE WHO GO',330,pop(t,tGo-.5,.3),P.ink,GOLD,680);if(t>tDream-.1)banner('A DREAM FOR THOSE WHO STAY',mix(1500,1050,sp),pop(t,tDream-.1,.3),GOLD,P.ink,660,-.02)}]);
// 13 echo: the lone marker in the Sahara, then markers stream in from everywhere on the map
S.push([C13,END+.1,t=>{mapbg(t);const T=mp(12,22);const k=eo(pr(t,C13,C13+.8));
 for(let i=0;i<7;i++){const u=i/7;ci(T[0]-120+u*120+Math.sin(u*18)*24,T[1]+60-u*60,6,P.ink)}pin(T[0]+Math.sin(t*6)*6,T[1],GOLD);
 const starts=[[2.35,48.86],[-9,39],[13,52],[-3,53],[24,45],[10,59],[28,41],[-6,43],[19,50],[5,52]];
 starts.forEach((s,i)=>{const a=pr(t,tInv+i*.12,tInv+i*.12+1.6);if(a<=0)return;const S0=mp(...s),x=mix(S0[0],T[0]+((i*53)%160-80),eo(a)),y=mix(S0[1],T[1]+((i*71)%120-40),eo(a));
  ln([[S0[0],S0[1]],[x,y]],'rgba(214,65,43,.5)',6);pin(x,y,[P.teal,ROUTE,PLUM,OLIVE,CREAM][i%5])});
 banner('A MAN GOT LOST',330,pop(t,C13+.05,.3),P.ink,CREAM,420);if(t>tWorld-.2)banner('THE WHOLE WORLD',490,pop(t,tWorld-.2,.3),ROUTE,CREAM,440,-.03)}]);
