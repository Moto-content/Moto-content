// The engineer who hated motorcycles and designed a scooter. Every scene starts from a spoken phrase in WORDS.
const ph=p=>{const q=p.toLowerCase().split(' '),n=w=>w.toLowerCase().replace(/[^a-z0-9'-]/g,'');for(let i=0;i<WORDS.length;i++)if(q.every((x,j)=>WORDS[i+j]&&n(WORDS[i+j].w)===x))return WORDS[i].a;throw new Error('phrase missing: '+p)};
const B1=0,B2=ph('corradino'),B3=ph('then allied'),B4=ph('its first'),B5=ph('so he asked'),B6=ph("d'ascanio turned"),B7=ph('chains spray'),B8=ph('climbing over'),B9=ph('a flat'),B10=ph('seeing its'),B11=ph('in italian'),B12=ph('it sold'),B13=ph('his helicopters'),B14=ph('and the man'),END=STORY.duration;
const tHated=ph('hated motorcycles'),tWorld=ph('world records'),tBombs=ph('bombs'),tFlat=ph('flattened'),tNew=ph('something new'),tPap=ph('nicknamed'),tDidnt=ph("didn't like"),tStand=ph("couldn't stand"),tHide=ph('hide the'),tDrop=ph('drop the'),tMake=ph('make it'),tHold=ph('hold the'),tSlip=ph('slips off'),tWaist=ph('narrow waist'),tWasp=ph('a wasp'),tVespa=ph('vespa stung'),tStung=ph('stung'),tFaded=ph('faded'),tMill=ph('millions');
SHAKES.push(tFlat+.1,tDidnt+.05,tDrop+.1,tStung+.05);
const fit=(s,x,y,mw,sz,c,al)=>{g.font=`${sz}px Anton`;const w=g.measureText(s).width;tx(s,x,y,w>mw?sz*mw/w:sz,c,'Anton',al)};
const sh2=(s,x,y,sz,c,d=P.ink,o=8)=>{tx(s,x+o,y+o,sz,d);tx(s,x,y,sz,c)};
const MINT='#9FD3B8',PINK='#E98A7A',CREAM='#FBF3E1',OLIVE='#6E7B3A',SAND='#E9C98A',NAVY='#25365A';
// generic step-through scooter, ground y=0, faces right; no badges, invented colours
function scoot(rot,col,o={}){shadow(250);
 wheel(-170,-70,70,rot,20);if(!o.noFront)wheel(175,-70,70,rot,20);
 if(o.engine){rr(-250,-150,170,80,24,P.steel);for(let i=0;i<4;i++)rr(-235+i*30,-160,10,90,4,P.ink);ln([[-110,-100],[-170,-70]],P.ink,12)}
 if(!o.noBody)pa('M-290 -120C-300 -230 -200 -270 -110 -255L-40 -250C-20 -250 -10 -230 -20 -200L-40 -120C-60 -90 -110 -86 -150 -86L-260 -86C-285 -90 -292 -100 -290 -120Z',col);
 if(o.chain){ln([[-170,-70],[-40,-96],[-40,-60],[-170,-70]],P.ink,9)}
 rr(-60,-108,200,24,10,o.floor||P.ink);
 if(!o.noShield)pa('M110 -100C130 -200 150 -300 160 -360L205 -360C190 -290 170 -180 160 -100Z',col);
 ln([[180,-360],[205,-150],[175,-70]],P.ink,14);
 if(!o.noFront){arc(175,-70,84,-2.6,-.55,col,20)}
 rr(130,-395,110,26,12,P.ink);ci(225,-382,22,CREAM);ci(225,-382,22,null,P.ink,6);
 rr(-230,-290,170,40,18,o.seat||P.brown)}
// generic old motorcycle (the thing he hated)
function moto(rot){shadow(260);wheel(-190,-110,110,rot,22);wheel(190,-110,110,rot,22);
 ln([[-190,-110],[-40,-120],[120,-300],[-120,-300],[-40,-120]],P.ink,16);ln([[-190,-110],[-120,-300]],P.ink,14);ln([[120,-300],[190,-110]],P.steel,18);
 pa('M-110 -330C-90 -380 90 -380 120 -320L-100 -300Z',OLIVE);rr(-170,-345,110,26,10,P.ink);rr(-90,-230,110,90,16,P.steel);ln([[100,-340],[150,-370]],P.ink,12);
 ln([[-190,-110],[-40,-120]],'#59606A',10)}
// generic early coaxial helicopter frame
function heli(t,spin=1,col=P.red){rr(-90,-40,180,80,30,col);ln([[-60,40],[-80,90]],P.ink,10);ln([[60,40],[80,90]],P.ink,10);ln([[-130,92],[130,92]],P.ink,12);
 ln([[0,-40],[0,-170]],P.ink,14);ln([[-90,0],[-260,-20]],P.ink,12);ci(-260,-20,22,null,P.ink,8);
 for(const[yy,d]of[[-150,1],[-120,-1]]){const k=Math.cos(t*22*d*spin);g.save();g.translate(0,yy);g.scale(k,1);rr(-300,-8,600,16,8,P.ink);g.restore()}
 ci(0,-170,16,P.mus);ci(30,-6,26,CREAM)}
// generic standing figure, faceless (no likeness)
function man(o={}){const c=o.c||NAVY;ln([[-22,0],[-24,-150]],P.ink,30);ln([[22,0],[24,-150]],P.ink,30);rr(-60,-330,120,190,36,c);
 if(o.cross){ln([[-50,-270],[50,-250]],c,34);ln([[50,-270],[-50,-250]],c,34)}else{ln([[-55,-300],[-80,-170]],c,28);ln([[55,-300],[80,-170]],c,28)}
 ci(0,-380,52,P.skin);pa('M-56 -390C-60 -450 60 -450 56 -390L40 -420L-40 -420Z',P.ink);rr(-70,-436,140,22,8,P.ink);rr(-46,-480,92,50,10,P.ink)}
function wasp(t,s=1){g.save();g.scale(s,s);const f=Math.sin(t*60)*.6;g.globalAlpha=.6;for(const d of[-1,1]){g.save();g.rotate(d*(.4+f*.3));g.beginPath();g.ellipse(-10,-70,34,80,d*.3,0,7);g.fillStyle=CREAM;g.fill();g.restore()}g.globalAlpha=1;
 g.beginPath();g.ellipse(-110,0,90,52,0,0,7);g.fillStyle=P.mus;g.fill();for(let i=0;i<3;i++){g.save();g.beginPath();g.ellipse(-110,0,90,52,0,0,7);g.clip();rr(-170+i*48,-60,22,120,0,P.ink);g.restore()}
 pa('M-200 0L-250 0L-200 -10Z',P.ink);rr(-20,-10,40,20,10,P.ink);ci(40,-4,40,P.mus);ci(70,-50,30,P.mus);ci(82,-56,12,P.ink);ln([[70,-78],[100,-130]],P.ink,6);ln([[80,-76],[130,-110]],P.ink,6);
 for(let i=0;i<3;i++)ln([[20+i*20,30],[0+i*30,90]],P.ink,6);g.restore()}
function nope(x,y,r,k){g.save();g.globalAlpha=k;ci(x,y,r,null,P.red,30);ln([[x-r*.7,y+r*.7],[x+r*.7,y-r*.7]],P.red,30);g.restore()}
// 1 hook: the Vespa-style scooter, and the motorbike he hated
S.push([B1,B2,t=>{bg(MINT);rays(540,700,'#B3DEC8',t*.07,20);ground(1180,SAND);
 const m=eo(pr(t,tHated-.2,tHated+.3));at(540+mix(0,190,m),1180,mix(1.25,.95,m),0,()=>scoot(t*3,P.red));
 if(m>0)at(mix(-300,250,m),1000,.55,0,()=>{moto(0);nope(0,-200,250,pr(t,tHated+.2,tHated+.4))});
 const p=(t<.4?1:1)*(1-pr(t,tHated-.2,tHated));if(p>0)at(540,330,p,-.03,()=>sh2('WHO DESIGNED IT?',0,40,120,CREAM));
 const q=pop(t,tHated,.3);if(q>0)at(540,330,q,.03,()=>{rr(-330,-100,660,160,14,P.ink);fit('HATED MOTORCYCLES',0,30,600,100,P.mus)})}]);
// 2 helicopters and records
S.push([B2,B3,t=>{bg(P.sky);for(let i=0;i<4;i++){const x=((i*330+t*40)%1500)-200;ci(x,300+i*90,60,CREAM);ci(x+60,290+i*90,70,CREAM);ci(x+120,305+i*90,50,CREAM)}ground(1180,OLIVE);
 const l=eo(pr(t,B2+.6,B3)),y=mix(1090,760,l)+Math.sin(t*4)*8;at(540,y,1.3,Math.sin(t*3)*.04,()=>heli(t));
 if(l>0){g.globalAlpha=.3*(1-l*.5);g.beginPath();g.ellipse(540,1180,260*(1-l*.4),20,0,0,7);g.fillStyle=P.ink;g.fill();g.globalAlpha=1}
 const r=pop(t,tWorld,.35);if(r>0)at(830,1380,r,.08,()=>{ci(0,0,110,P.mus);ci(0,0,90,null,P.ink,8);pa('M-60 80L-90 230L-30 190L0 240L10 90Z',P.red);pa('M60 80L90 230L30 190L0 240L-10 90Z',P.red);ci(0,0,110,null,P.ink,8);fit('RECORD',0,22,140,56,P.ink)});
 const n=pop(t,B2+.05,.3);if(n>0)at(540,330,n,-.02,()=>{rr(-300,-80,600,130,14,P.ink);fit('AIRCRAFT ENGINEER',0,25,560,80,CREAM)})}]);
// 3 the aircraft factory is bombed flat
S.push([B3,B4,t=>{const f=pr(t,tFlat,tFlat+.4);bg(lerpC('#2B3A55','#5B3A3A',f));ground(1180,'#3C3A35');
 const hh=mix(1,.18,eo(f));at(540,1180,1,0,()=>{g.save();g.scale(1,hh);rr(-400,-360,800,360,0,'#B9A27A');for(let i=0;i<4;i++)pa(`M${-400+i*200} -360L${-400+i*200} -470L${-200+i*200} -360Z`,P.brown);for(let i=0;i<5;i++)rr(-360+i*150,-250,100,110,6,'#2B3A55');g.restore();
  if(f<.2)at(0,-420*hh,1,0,()=>{g.save();g.scale(.5,.5);pa('M-200 0L200 0L240 -20L-240 -20Z',P.steel);pa('M-40 -20L40 -20L0 -140Z',P.steel);g.restore()})});
 for(let i=0;i<5;i++){const s=tBombs+i*.13,k=pr(t,s,tFlat+.05);if(k>0&&k<1){at(240+i*150,mix(-80,1080,k*k),1,0,()=>{pa('M0 -60C30 -60 30 30 0 50C-30 30 -30 -60 0 -60Z',P.ink);pa('M-20 -60L20 -60L28 -90L-28 -90Z',P.ink)})}}
 if(f>0)smoke(540,1120,t,'#7D6E66',9,.8,2.2);if(f>0&&f<.6)for(let i=0;i<10;i++){const a=i*.63;ln([[540+Math.cos(a)*200*f*3,1100-Math.abs(Math.sin(a))*300*f*3],[540+Math.cos(a)*260*f*3,1100-Math.abs(Math.sin(a))*380*f*3]],P.mus,12)}
 const p=pop(t,tNew,.3);if(p>0)at(540,420,p,.03,()=>{rr(-290,-110,580,190,16,CREAM);fit('NOW WHAT?',0,40,520,140,P.red)})}]);
// 4 the first prototype, rejected
S.push([B4,B5,t=>{bg(SAND);dots(0,200,1080,1200,'#DDB975',(x,y)=>.7*y);ground(1180,P.teal);
 const w=eo(pr(t,B4,B4+.5));at(mix(1300,500,w),1180,1,0,()=>{shadow(230);wheel(-150,-50,50,t*(1-w)*12,16);wheel(150,-50,50,t*(1-w)*12,16);rr(-170,-480,240,420,30,P.steel);rr(-150,-460,200,140,20,'#A9B0B5');rr(-200,-120,370,40,10,P.ink);ln([[110,-80],[150,-520]],P.ink,14);rr(110,-540,120,24,10,P.ink);rr(-200,-520,150,34,14,P.brown)});
 const tg=pop(t,tPap,.3);if(tg>0)at(800,560,tg,.12,()=>{ln([[-160,-40],[-250,-60]],P.ink,5);rr(-160,-80,330,110,14,CREAM);rr(-160,-80,330,110,14,null,P.ink,6);fit('PAPERINO',5,0,290,80,P.ink)});
 const n=pr(t,tDidnt,tDidnt+.15);if(n>0)at(460,960,mix(2,1,eo(n)),-.25,()=>{g.globalAlpha=.92;rr(-270,-90,540,170,12,null,P.red,16);fit('REJECTED',0,48,480,130,P.red);g.globalAlpha=1});
 const p=pop(t,B4+.1,.3);if(p>0)at(540,330,p,-.02,()=>{rr(-260,-80,520,130,14,P.ink);fit('PROTOTYPE 1',0,25,480,90,CREAM)})}]);
// 5 the engineer who couldn't stand motorbikes
S.push([B5,B6,t=>{bg(P.deep);rays(540,820,'#1B4852',t*.1,16);ground(1240,'#0F2F36');
 at(380,1240,1.25,0,()=>man({cross:pr(t,tStand,tStand+.05)>0}));
 at(840,1240,.6,0,()=>moto(0));smoke(1020,1080,t,'#5E6A70',6,1.2,.6);
 const c=pop(t,tStand,.3);if(c>0){at(380,560,c,0,()=>{ci(-80,0,80,'#5E6A70');ci(20,-30,100,'#5E6A70');ci(110,10,70,'#5E6A70');rr(-160,0,330,70,30,'#5E6A70');for(let i=0;i<6;i++){const y=((t*600+i*70)%300);ln([[-120+i*50,80+y],[-130+i*50,110+y]],MINT,6)}})}
 const p=pop(t,B5+.1,.3);if(p>0)at(540,330,p,.03,()=>{rr(-300,-80,600,130,14,P.mus);fit('ASK THE HATER',0,25,560,90,P.ink)})}]);
// 6 a list of complaints
S.push([B6,B7,t=>{bg(PINK);dots(0,0,1080,1920,'#E07F6E',(x,y)=>.5+.3*Math.sin(x*6+t));
 at(540,880,1,-.04+Math.sin(t*2)*.01,()=>{rr(-330,-480,660,900,20,P.brown);rr(-300,-450,600,850,10,CREAM);rr(-110,-500,220,70,14,P.steel);
  fit('COMPLAINTS',0,-330,500,90,P.ink);['OILY CHAIN','CLIMBING ON','FLAT TYRES'].forEach((s,i)=>{const k=pr(t,B6+.4+i*.45,B6+.7+i*.45);if(k<=0)return;g.globalAlpha=k;rr(-240,-200+i*190,70,70,8,null,P.ink,7);fit(s,-140,-140+i*190,380,72,P.ink,'left');g.globalAlpha=1})});
 const k=pr(t,ph('a design')-.1,ph('a design')+.25);if(k>0)at(540,1420,eo(k),0,()=>{rr(-280,-70,560,120,14,P.ink);fit('= DESIGN BRIEF',0,28,520,80,P.mus)})}]);
// 7 the chain: hide the engine, drop the chain
S.push([B7,B8,t=>{bg(CREAM);ground(1180,'#D9C9A6');const hd=eo(pr(t,tHide,tHide+.4)),dr=pr(t,tDrop,tDrop+.6);
 at(560,1180,1.4,0,()=>{scoot(t*4,P.teal,{noBody:hd<=0,engine:1,chain:dr<=0,noShield:1});
  if(hd>0){g.save();g.translate(mix(-500,0,hd),0);pa('M-290 -120C-300 -230 -200 -270 -110 -255L-40 -250C-20 -250 -10 -230 -20 -200L-40 -120C-60 -90 -110 -86 -150 -86L-260 -86C-285 -90 -292 -100 -290 -120Z',P.teal);rr(-230,-290,170,40,18,P.brown);g.restore()}});
 if(dr>0&&dr<1)at(560-150,1180-110+dr*dr*600,1.4,dr*3,()=>ln([[-130,20],[0,-10],[0,30],[-130,20]],P.ink,9));
 if(t<tHide)for(let i=0;i<6;i++){const k=((t*1.6+i/6)%1);ci(360+(i%3)*40,1100+k*90,10*(1-k)+4,P.ink)}
 const p=pop(t,B7+.05,.3);if(p>0)at(540,330,p,-.03,()=>{rr(-260,-80,520,130,14,dr>0?P.teal:P.red);fit(dr>0?'NO CHAIN':'OIL!',0,25,480,96,CREAM)})}]);
// 8 step-through: no more climbing over
S.push([B8,B9,t=>{bg(P.mus);rays(540,900,'#F0BE52',-t*.1,20);ground(1240,P.brown);const st=pr(t,tMake,tMake+.2)>0;
 if(!st){at(560,1240,1,0,()=>moto(0));const a=io(pr(t,B8,tMake)),lx=mix(200,700,a),ly=1000-Math.sin(a*Math.PI)*380;ln([[420,1240],[lx,ly]],P.ink,34);ci(lx,ly,24,P.ink);arc(560,1150,240,Math.PI*1.05,Math.PI*1.95,P.red,10)}
 else{at(540,1240,1.3,0,()=>scoot(0,P.red));const a=pr(t,tMake+.1,tMake+1.2);ln([[mix(150,900,a),1150],[mix(150,900,a)+90,1150]],P.ink,18);pa(`M${mix(150,900,a)+90} 1120L${mix(150,900,a)+140} 1150L${mix(150,900,a)+90} 1180Z`,P.ink)}
 const p=pop(t,st?tMake:B8+.1,.3);if(p>0)at(540,350,p,.02,()=>{rr(-300,-80,600,130,14,P.ink);fit(st?'STEP THROUGH':'CLIMB OVER?',0,25,560,96,st?P.mus:CREAM)})}]);
// 9 the wheel held like aircraft landing gear
S.push([B9,B10,t=>{bg(P.sky);ground(1240,'#7B8A8C');const m=eo(pr(t,tHold,tHold+.6)),sl=eo(pr(t,tSlip,tSlip+.4));
 if(m<1)at(540,mix(700,1100,m),mix(1.4,.6,m),0,()=>{g.globalAlpha=1-m;pa('M-420 -40L420 -40L470 -90L-470 -90Z',P.steel);pa('M-60 -90L60 -90L0 -300Z',P.steel);ln([[0,-40],[0,120]],P.ink,24);ln([[0,120],[40,180]],P.ink,24);ci(70,200,70,P.ink);ci(70,200,30,P.steel);g.globalAlpha=1});
 if(m>0){g.globalAlpha=m;at(140,1240,2.2,0,()=>{rr(-60,-108,240,24,10,P.ink);ln([[200,-360],[220,-150]],P.ink,16);ln([[220,-150],[160,-90]],P.ink,18);ci(160,-90,18,P.mus)});
  at(140+385+sl*420,1240-154,2.2,0,()=>{wheel(0,0,70,0,20);ci(0,0,70,null,P.ink,4)});g.globalAlpha=1}
 const p=pop(t,tHold,.3);if(p>0)at(540,330,p,-.02,()=>{rr(-290,-80,580,130,14,P.ink);fit('LIKE LANDING GEAR',0,25,540,84,CREAM)});
 const f=pop(t,B9+.05,.3)*(1-pr(t,tHold-.2,tHold));if(f>0)at(540,560,f,.05,()=>{ci(0,0,120,P.red);fit('FLAT!',0,30,200,90,CREAM)})}]);
// 10 narrow waist: it looks like a wasp
S.push([B10,B11,t=>{bg(CREAM);dots(0,200,1080,1300,'#EFE0BF',(x,y)=>.8*(1-y));ground(1250,P.teal);
 at(470,1250,1.35,0,()=>scoot(0,P.mus,{seat:P.ink}));
 const w=pop(t,tWaist,.3);if(w>0){for(const d of[-1,1])at(470+d*40,1050,w,0,()=>{pa(`M${-d*-0} 0L${d*90} -50L${d*90} 50Z`,P.red)})}
 const z=eo(pr(t,tWasp-.3,tWasp+.3));if(z>0)at(mix(1300,780,z)+Math.sin(t*3)*20,520+Math.sin(t*5)*30,1.4*z,0,()=>wasp(t));
 const p=pop(t,tWasp,.3);if(p>0)at(330,420,p,-.05,()=>{rr(-230,-80,460,130,14,P.ink);fit('A WASP!',0,25,420,100,P.mus)})}]);
// 11 Vespa = wasp
S.push([B11,B12,t=>{bg(P.ink);for(let i=0;i<9;i++)rr(-200,200+i*180+((t*90)%180),1500,70,0,'#262D3C');
 const a=pop(t,B11+.05,.35);if(a>0)at(540,640,a,-.03,()=>{rr(-330,-100,660,170,16,P.mus);fit('WASP',0,50,560,150,P.ink)});
 const b=pop(t,ph('italian vespa')+.95,.35);if(b>0)at(540,1020,b,.03,()=>{rr(-330,-100,660,170,16,P.red);fit('VESPA',0,50,560,150,CREAM)});
 if(a>0)at(540,830,1,0,()=>tx('=',0,60,200,P.steel));at(900,420,.6,.2,()=>wasp(t))}]);
// 12 sold by the millions
S.push([B12,B13,t=>{bg(MINT);ground(1300,SAND);const cs=[P.red,P.teal,P.mus,PINK,NAVY,CREAM];
 const n=Math.floor(mix(1,40,eo(pr(t,B12,tMill+1))));for(let i=0;i<n;i++){const r=Math.floor(i/8),c=i%8;at(80+c*130+(r%2)*60,1300-r*150,.32,0,()=>scoot(0,cs[(i*7)%6]))}
 const p=pop(t,tMill,.3);if(p>0)at(540,330,p,-.03,()=>sh2('MILLIONS',0,60,170,P.red))}]);
// 13 his helicopters faded
S.push([B13,B14,t=>{const f=eo(pr(t,tFaded-.3,tFaded+.6));bg(lerpC('#A5D0C6','#C9C4B8',f));ground(1180,lerpC('#6E7B3A','#9C998E',f));
 g.globalAlpha=1-f*.8;at(540,800,1.3,0,()=>heli(t,1-f,lerpC('#D6412B','#9C998E',f)));g.globalAlpha=1;
 at(540,330,1,0,()=>{rr(-330,-90,660,160,16,CREAM);rr(-330,-90,660,160,16,null,P.ink,6);g.globalAlpha=1-f*.9;fit('HELICOPTERS',0,30,600,100,P.ink);g.globalAlpha=1})}]);
// 14 echo: the scooter again, and the sting
S.push([B14,END+.1,t=>{bg(MINT);rays(540,700,'#B3DEC8',-t*.07,20);ground(1180,SAND);
 at(650,1180,1.1,0,()=>scoot(t*2,P.red));at(150,1180,.4,0,()=>{moto(0);nope(0,-200,250,1)});
 const s=pr(t,tVespa-.4,tStung),wx=mix(1100,700,eo(s))+Math.sin(t*5)*30,wy=mix(300,620,eo(s))+Math.cos(t*4)*20;at(wx,wy,1,s>=1?-.5:0,()=>wasp(t,.9));
 const z=pop(t,tStung,.25);if(z>0)at(620,690,z,0,()=>{g.fillStyle=P.red;g.beginPath();for(let i=0;i<16;i++){const r=i%2?50:130,a=i*Math.PI/8;g.lineTo(r*Math.cos(a),r*Math.sin(a))}g.fill();fit('OUCH',0,22,110,60,CREAM)});
 const p=pop(t,B14+.1,.3);if(p>0)at(540,330,p,-.03,()=>{rr(-330,-100,660,160,14,P.ink);fit('HATED MOTORCYCLES',0,30,600,100,P.mus)})}]);
