// Moto Guzzi's wind tunnel: the enemy nobody could see. Scene starts come from spoken phrases in WORDS.
const at0=p=>{const want=p.toLowerCase().split(' '),nm=w=>w.toLowerCase().replace(/[^a-z0-9'-]/g,'');for(let i=0;i<WORDS.length;i++){if(want.every((x,j)=>WORDS[i+j]&&nm(WORDS[i+j].w)===x))return WORDS[i].a}throw new Error('spoken phrase not found: '+p)};
const tAir=at0('air'),B3=at0('at racing'),B4=at0('so moto'),B5=at0("built what's"),tFirst=at0('first motorcycle'),B6=at0('big enough'),tRider=at0('a real rider'),
 B7=at0('the rider sat'),tTuck=at0('tucked low'),tMeas=at0('measured'),B8=at0('head down'),tKnees=at0('knees in'),tEvery=at0('every curve'),
 B9=at0('out on the track'),tShells=at0('huge rounded'),tDust=at0('dustbins'),B10=at0("guzzi's middleweight"),tFive=at0('five'),tRow=at0('in a row'),
 B11=at0('then falling'),tEnded=at0('ended'),B12=at0('but the tunnel'),tStill=at0('it still'),tToday=at0('today'),B13=at0('a building made'),tEnemy=at0('an enemy nobody can'),END=STORY.duration;
const B2=tAir-.12;
SHAKES.push(tAir+.02,tDust+.05,tEnded+.05);
const LAKE='#2F6F86',LAKE2='#3D86A0',ALP='#5C6F8C',ALP2='#7C8DA6',SNOW='#F7F1E4',CONC='#C7BEAE',CONC2='#A99F8E',DUSK='#E9A06B',PLUM='#3B2C48',MINT='#CFE3D4',CREAM='#FBF3E1',GOLD='#E8B53A';
const fitx=(s,x,y,mw,sz,c,al)=>{g.font=`${sz}px Anton`;const w=g.measureText(s).width;tx(s,x,y,w>mw?sz*mw/w:sz,c,'Anton',al)};
const tag=(s,y,k,bgc=P.ink,fg=CREAM,w=600,r=-.02)=>{if(k>0)at(540,y,k,r,()=>{rr(-w/2-24,-82,w+48,134,16,bgc);fitx(s,0,26,w,94,fg)})};
const slam=(s,x,y,k,w=560,c=P.red,r=-.12)=>{if(k<=0)return;at(x,y,mix(2.4,1,eo(k)),r,()=>{g.globalAlpha=cl(k*3);rr(-w/2-24,-88,w+48,164,14,CREAM,c,16);fitx(s,0,42,w,124,c);g.globalAlpha=1})};
// wind: streaks travelling right to left (the bikes face right, into the wind)
function gusts(t,y0,y1,n,sp,c,w=10){for(let i=0;i<n;i++){const y=y0+(y1-y0)*((i*.618)%1),k=((t*sp+i*.37)%1),x=mix(W+320,-420,k),L=90+((i*53)%170);ln([[x,y],[x+L,y]],c,w)}}
function flow(t,y,bump,c,w=8,sp=520){g.save();g.setLineDash([80,46]);g.lineDashOffset=t*sp;pa(`M-160 ${y}C260 ${y} 330 ${y-bump} 520 ${y-bump}S820 ${y} 1240 ${y}`,null,c,w);g.restore()}
// generic 1950s single-cylinder racer, ground y=0, faces right. o.bin = enclosing "dustbin" shell, o.tuck = rider (0 upright, 1 flat)
function racer(rot,col,o={}){shadow(250);wheel(-165,-80,80,rot,16);wheel(165,-80,80,rot,16);
 ln([[-165,-80],[-40,-112],[105,-248],[-60,-238],[-40,-112]],P.ink,10);ln([[105,-248],[165,-80]],P.steel,12);
 rr(-62,-205,112,92,14,P.steel);for(let i=0;i<4;i++)rr(-52,-196+i*20,92,7,3,P.ink);
 ln([[30,-125],[-70,-88],[-210,-112]],'#59606A',12);pa('M-210 -126L-290 -142L-290 -84L-210 -98Z','#59606A');
 pa('M-52 -246C-42 -300 108 -302 122 -254L100 -222L-42 -224Z',col);pa('M-72 -246L-196 -252C-214 -282 -170 -302 -120 -292L-72 -272Z',P.ink);ln([[108,-262],[152,-250]],P.ink,9);
 if(o.tuck!==undefined)pilot(o.tuck,o.suit||PLUM,o.helm||CREAM);
 if(o.bin){pa('M-36 -318C40 -392 236 -372 276 -246C304 -162 286 -72 236 -46L118 -46C70 -100 34 -196 -36 -226Z',col);pa('M-36 -318C40 -392 236 -372 276 -246C304 -162 286 -72 236 -46L118 -46C70 -100 34 -196 -36 -226Z',null,P.ink,7);
  pa('M14 -330C56 -404 168 -398 196 -338Z','rgba(205,226,222,.8)');ci(196,-196,44,CREAM);ci(196,-196,44,null,P.ink,5);ln([[60,-110],[250,-110]],'rgba(255,255,255,.35)',10)}}
// faceless racer in round helmet and goggles, k = how far tucked
function pilot(k,suit,helm){const hip=[-92,-284],sh=[mix(4,72,k),mix(-438,-342,k)],hd=[sh[0]+mix(30,64,k),sh[1]+mix(-62,-30,k)];
 ln([hip,[28,-196],[-28,-122]],'#1A2538',30);rr(-52,-136,62,26,10,P.ink);ln([hip,sh],suit,64);
 ln([sh,[mix(78,112,k),mix(-346,-292,k)],[144,-262]],suit,24);ci(144,-262,15,P.ink);
 ln([[sh[0]+8,sh[1]-6],[hd[0]-6,hd[1]+14]],P.skin,24);ci(hd[0],hd[1],44,helm);pa(`M${hd[0]-44} ${hd[1]+2}A44 44 0 0 1 ${hd[0]+44} ${hd[1]+2}Z`,helm);
 rr(hd[0]+8,hd[1]-10,42,20,9,P.ink);ci(hd[0]+40,hd[1],7,P.sky);ci(hd[0]+26,hd[1]+24,12,P.skin)}
// generic engineer in a white coat with a clipboard, feet at y=0
function boffin(t,c='#F2F0EA'){ln([[-22,-170],[-26,0]],P.ink,26);ln([[22,-170],[26,0]],P.ink,26);pa('M-60 -360C-60 -400 60 -400 60 -360L72 -150L-72 -150Z',c);pa('M-60 -360C-60 -400 60 -400 60 -360L72 -150L-72 -150Z',null,P.ink,5);
 ci(0,-430,46,P.skin2);pa('M-46 -440C-44 -490 44 -492 46 -440C24 -456 -20 -456 -46 -440Z',P.ink);rr(18,-300,90,118,8,P.brown);rr(26,-292,74,100,4,CREAM);
 for(let i=0;i<4;i++)ln([[36,-272+i*22],[mix(40,90,cl(Math.sin(t*3+i)*.5+.5)),-272+i*22]],P.steel,5);ln([[50,-330],[84,-250]],P.ink,6)}
// a dial; v 0..1
function dial(v,s=1,c=P.red){at(0,0,s,0,()=>{ci(0,0,170,P.ink);ci(0,0,152,CREAM);for(let i=0;i<=8;i++){const a=Math.PI*(.8+i*.175);ln([[118*Math.cos(a),118*Math.sin(a)],[140*Math.cos(a),140*Math.sin(a)]],P.ink,i%2?5:10)}
 arc(0,0,128,Math.PI*1.9,Math.PI*2.2,P.red,14);const a=Math.PI*(.8+1.4*v);ln([[0,0],[124*Math.cos(a),124*Math.sin(a)]],c,12);ci(0,0,18,P.ink)})}
// the tunnel building, seen from outside: intake, hall, fan housing with a three-bladed fan
function tunnelHouse(t,spin=1){pa('M-470 -250L-560 -330L-560 70L-470 0Z',CONC2);rr(-470,-270,700,270,10,CONC);rr(-470,-292,700,30,6,CONC2);
 for(let i=0;i<6;i++)rr(-430+i*105,-210,62,88,6,'#2D3B55');rr(-110,-110,90,110,6,P.brown);
 rr(230,-250,120,250,10,CONC2);ci(390,-140,156,CONC2);ci(390,-140,134,'#2D3B55');
 for(let j=0;j<3;j++)at(390,-140,1,t*spin*9+j*2.094,()=>pa('M0 -12C46 -36 124 -22 126 0C124 22 46 36 0 12Z',P.steel));ci(390,-140,22,P.ink)}
function alps(y,c,s,sh){g.fillStyle=c;g.beginPath();g.moveTo(-200,H);for(let i=-1;i<9;i++){const x=i*170+sh,h=s*(.6+.4*Math.abs(Math.sin(i*2.1+1)));g.lineTo(x,y);g.lineTo(x+85,y-h)}g.lineTo(W+200,y);g.lineTo(W+200,H);g.fill()}
function lake(y,t){rr(-200,y,W+400,H,0,LAKE);for(let i=0;i<9;i++){const yy=y+30+i*46,o=(t*40*(i%2?1:-1)+i*90)%240;for(let x=-240;x<W+240;x+=240)ln([[x+o,yy],[x+o+90,yy]],LAKE2,6)}}
function cup(col=GOLD){pa('M-70 -260L70 -260C70 -170 40 -120 0 -112C-40 -120 -70 -170 -70 -260Z',col);arc(-70,-220,34,Math.PI*.5,Math.PI*1.5,col,12);arc(70,-220,34,-Math.PI*.5,Math.PI*.5,col,12);
 rr(-12,-116,24,60,4,col);rr(-56,-58,112,22,6,col);rr(-70,-36,140,36,8,P.brown);ln([[-40,-236],[-30,-170]],'rgba(255,255,255,.5)',10)}
function bin(lid){rr(-80,-180,160,180,14,P.steel);for(let i=0;i<4;i++)ln([[-50+i*33,-160],[-50+i*33,-20]],'#6F777E',8);at(0,-186,1,lid,()=>{rr(-94,-20,188,26,10,'#6F777E');rr(-20,-40,40,22,8,'#6F777E')})}

// 1 hook: a 1950s racer riding into a wall of wind
S.push([0,B2,t=>{bg(DUSK);rays(540,880,'#EFB07E',t*.07,20);alps(1040,PLUM,360,-t*30);ground(1160,'#5A4A57');rr(-200,1160,W+400,40,0,'#7A6874');
 for(let i=0;i<8;i++){const x=((i*170-t*900)%1360+1360)%1360-140;rr(x,1180,80,14,4,CREAM)}
 gusts(t,560,1120,16,1.6,'rgba(251,243,225,.75)',9);const b=Math.sin(t*15)*4;at(500,1160+b,1.25,-.04,()=>racer(t*24,P.red,{tuck:.45}));
 tag('AN ENEMY NOBODY SEES',330,pop(t,.0,.3),P.ink,GOLD,640)}]);
// 2 Air.
S.push([B2,B3,t=>{bg(P.teal);for(let i=0;i<7;i++){const r=120+i*120;arc(540,820,r,t*(1.2+i*.2),t*(1.2+i*.2)+3.6,'rgba(207,227,212,.55)',14)}
 gusts(t,260,1500,26,2.6,MINT,12);slam('AIR',540,820,pr(t,tAir,tAir+.16),360,P.ink,-.05)}]);
// 3 at racing speed it's the biggest thing holding the bike back
S.push([B3,B4,t=>{bg(CREAM);dots(0,200,1080,1250,'#EEDFC0',(x,y)=>.6*y+.2);ground(1220,'#C9B58E');
 const k=pr(t,B3,B4);gusts(t,700,1180,12,mix(.6,2.4,k),'rgba(46,125,132,.7)',10);
 at(430,1220,1.1,-.03,()=>racer(t*mix(8,40,k),P.teal,{tuck:.7,suit:P.red}));
 for(let i=0;i<3;i++){const y=880+i*120,L=mix(40,230,eo(k))*(1-i*.15),tip=mix(760,700,i/2);at(tip,y,1,0,()=>{rr(50,-22,L,44,10,P.red);pa('M0 0L60 -52L60 52Z',P.red)})}
 at(820,580,.8,0,()=>dial(mix(.05,.95,eo(k))+Math.sin(t*20)*.01));
 tag('AIR PUSHES BACK',330,pop(t,B3+.05,.3),P.ink,CREAM,520)}]);
// 4 Moto Guzzi, beside Lake Como
S.push([B4,B5,t=>{bg('#BFDCE0');ci(820,420,90,'#F6E7B8');alps(900,ALP2,460,40-t*6);alps(980,ALP,300,-60+t*10);
 g.fillStyle=SNOW;for(let i=0;i<8;i++){const x=i*170+40-t*6;g.beginPath();g.moveTo(x+85,900-460*(.6+.4*Math.abs(Math.sin(i*2.1+1))));g.lineTo(x+60,960-460*(.6+.4*Math.abs(Math.sin(i*2.1+1))));g.lineTo(x+110,960-460*(.6+.4*Math.abs(Math.sin(i*2.1+1))));g.fill()}
 rr(-200,980,W+400,90,0,'#6E8F5B');for(let i=0;i<7;i++){const x=60+i*150;rr(x,920,110,60,0,i%3?'#E9DCC0':'#E7A08C');pa(`M${x-8} 920L${x+55} 878L${x+118} 920Z`,P.brown)}
 lake(1070,t);const bx=mix(-160,1240,pr(t,B4,B5+1));at(bx,1210,1,0,()=>{pa('M-90 0L90 0L60 40L-60 40Z',CREAM);ln([[0,0],[0,-120]],P.ink,6);pa('M4 -116L70 -20L4 -20Z',P.red)});
 tag('MOTO GUZZI',330,pop(t,B4+.05,.3),P.red,CREAM,420);tag('BESIDE LAKE COMO',500,pop(t,B4+.9,.3),P.ink,CREAM,520,.02)}]);
// 5 built what's often called the first motorcycle wind tunnel (1950 on screen)
S.push([B5,B6,t=>{bg(MINT);rays(540,900,'#BFD8C6',-t*.06,18);ground(1160,'#7E9B6A');
 const k=eo(pr(t,B5,B5+.7));at(600,mix(1500,1160,k),.85,0,()=>tunnelHouse(t,pr(t,B5+.4,B5+1.4)));
 gusts(t,800,1100,8,1.2,'rgba(255,255,255,.7)',8);
 tag('A WIND TUNNEL',330,pop(t,B5+.05,.3),P.ink,CREAM,480);
 const f=pop(t,tFirst-.1,.3);if(f>0)at(540,560,f,.04,()=>{rr(-170,-70,340,120,14,P.red);fitx('1950',0,32,280,100,CREAM)})}]);
// 6 big enough for a real bike... and a real rider (cutaway of the tunnel)
S.push([B6,B7,t=>{bg(P.ink);ci(540,860,520,'#2D3B55');ci(540,860,470,'#41557A');ci(540,860,470,null,CONC,26);
 for(let i=0;i<8;i++){const a=i*Math.PI/4+t*.05;ln([[540+470*Math.cos(a),860+470*Math.sin(a)],[540+520*Math.cos(a),860+520*Math.sin(a)]],CONC2,14)}
 rr(140,1150,800,30,6,CONC2);
 const k=eo(pr(t,B6,B6+1));const rd=pr(t,tRider-.1,tRider+.3);
 at(mix(-300,540,k),1150,1,0,()=>racer(t*(1-k)*20,P.red,rd>0?{tuck:.2}:{}));
 if(rd>0&&rd<1){g.globalAlpha=1-rd;ci(560,720,160*rd+40,CREAM);g.globalAlpha=1}
 tag(rd>0?'AND A REAL RIDER':'A REAL BIKE',330,pop(t,rd>0?tRider-.1:B6+.05,.3),CREAM,P.ink,520)}]);
// 7 the rider sits in a man-made gale and tucks; engineers measure the push
S.push([B7,B8,t=>{bg('#41557A');rr(-200,380,W+400,70,0,CONC);rr(-200,1180,W+400,80,0,CONC);
 for(let i=0;i<9;i++)flow(t,500+i*80,mix(0,mix(180,80,pr(t,tTuck,tTuck+.6)),Math.exp(-Math.pow((i-3.5)/2.2,2))),'rgba(207,227,212,.6)',7);
 const tk=mix(.15,1,eo(pr(t,tTuck-.1,tTuck+.5)));at(470,1180,1.05,0,()=>racer(0,P.red,{tuck:tk}));
 const m=pop(t,tMeas-.15,.35);if(m>0){at(860,690,m*.8,0,()=>dial(mix(.85,.45,eo(pr(t,tTuck,tMeas+.6)))+Math.sin(t*14)*.015));at(860,1180,.75*m,0,()=>boffin(t))}
 tag(t<tMeas-.2?'A MAN-MADE GALE':'MEASURING THE PUSH',260,pop(t,t<tMeas-.2?B7+.05:tMeas-.2,.3),P.ink,GOLD,560)}]);
// 8 head down, knees in, every curve counted
S.push([B8,B9,t=>{bg(GOLD);rays(540,900,'#F0C356',t*.08,20);ground(1240,'#B07C2A');
 const k=mix(.3,1,eo(pr(t,B8,B8+.6)));at(400,1240,1.45,0,()=>racer(0,P.teal,{tuck:k,suit:PLUM}));
 const h=pop(t,B8+.1,.3),n=pop(t,tKnees,.3);if(h>0){ci(400+130*1.45,1240-385*1.45,95*h,null,P.red,10)}if(n>0){ci(400+28*1.45,1240-196*1.45,80*n,null,P.red,10)}
 const items=[['HEAD DOWN',B8+.1],['KNEES IN',tKnees],['EVERY CURVE',tEvery]];items.forEach(([s,a],i)=>{const p=pop(t,a,.3);if(p>0)at(560,300+i*150,p,-.02,()=>{rr(-260,-60,520,110,12,i==2?P.red:P.ink);fitx(s,0,24,460,80,CREAM)})})}]);
// 9 out on the track: huge rounded shells called dustbins
S.push([B9,B10,t=>{bg(P.sky);alps(980,ALP2,240,-t*40);ground(1100,'#6E8F5B');rr(-200,1100,W+400,220,0,'#5E5C66');for(let i=0;i<9;i++){const x=((i*160-t*1400)%1440+1440)%1440-180;rr(x,1200,90,14,4,CREAM)}
 for(let i=0;i<14;i++)rr(-40+i*90,1080,45,22,0,i%2?P.red:CREAM);
 const k=pr(t,B9,tShells+1.2);const x=mix(-500,560,eo(k));at(x,1260,1.1,0,()=>racer(t*40,P.red,{tuck:.95,bin:1}));
 gusts(t,800,1240,10,2.2,'rgba(255,255,255,.7)',8);
 tag('HUGE ROUNDED SHELLS',330,pop(t,B9+.3,.3),P.ink,CREAM,580);
 const d=pop(t,tDust-.05,.35);if(d>0){at(860,640,d,.1,()=>bin(-.5+Math.sin(t*8)*.15));slam('DUSTBINS',420,600,pr(t,tDust-.05,tDust+.12),380,P.red,-.08)}}]);
// 10 five world titles in a row (middleweight class)
S.push([B10,B11,t=>{bg(PLUM);rays(540,980,'#4A3A5A',t*.1,22);rr(40,1060,1000,40,8,P.brown);rr(60,1100,960,160,0,'#5B3A2A');
 for(let i=0;i<5;i++){const p=pop(t,tFive-.25+i*.22,.32);if(p>0)at(150+i*195,1060,p*.9,Math.sin(t*3+i)*.03,()=>cup(i%2?GOLD:'#F0C75E'))}
 tag('MIDDLEWEIGHT CLASS',330,pop(t,B10+.05,.3),CREAM,P.ink,540);tag('5 WORLD TITLES',520,pop(t,tFive,.3),GOLD,P.ink,480,.02);slam('IN A ROW',540,1220,pr(t,tRow-.05,tRow+.12),380,P.red,-.06)}]);
// 11 then falling sales ended the racing: the garage shutter comes down
S.push([B11,B12,t=>{bg('#7A3B2E');for(let r=0;r<20;r++)for(let c=0;c<7;c++)rr(c*170-(r%2)*85,200+r*60,160,52,4,'#8C4A39');
 rr(120,560,840,720,10,P.ink);at(540,1240,.95,0,()=>racer(0,P.red,{bin:1}));
 const s=eo(pr(t,B11+.5,tEnded+.4));g.save();g.beginPath();g.rect(120,560,840,720);g.clip();for(let i=0;i<14;i++)rr(120,560-720+s*720+i*52,840,48,4,i%2?P.steel:'#9EA6AD');g.restore();rr(100,530,880,40,8,CONC2);
 tag('FALLING SALES',330,pop(t,B11+.05,.3),P.ink,CREAM,440);slam('RACING ENDS',540,900,pr(t,tEnded+.1,tEnded+.26),500,P.red,-.1)}]);
// 12 but the tunnel stayed: it still stands at the factory today
S.push([B12,B13,t=>{const d=eo(pr(t,B12,tStill));bg(lerpC('#2D3B55','#BFDCE0',d));ci(mix(200,820,d),mix(900,420,d),90,lerpC('#E7E3D0','#F6E7B8',d));
 alps(920,lerpC('#2A2F45',ALP2,d),420,20);rr(-200,920,W+400,300,0,lerpC('#3C4A3A','#7E9B6A',d));lake(1220,t);
 at(600,1150,.85,0,()=>tunnelHouse(t,.25));for(let i=0;i<4;i++){const x=((i*330+t*40)%1400)-160;ci(x,560+i*30,50,CREAM);ci(x+60,550+i*30,62,CREAM);ci(x+120,565+i*30,44,CREAM)}
 tag('THE TUNNEL STAYED',330,pop(t,B12+.05,.3),P.ink,CREAM,540);const p=pop(t,tToday-.1,.3);if(p>0)at(540,560,p,.04,()=>{rr(-170,-70,340,120,14,P.red);fitx('TODAY',0,32,280,100,CREAM)})}]);
// 13 echo: back inside, the rider tucked against the gale
S.push([B13,END+.1,t=>{bg(DUSK);rr(-200,380,W+400,70,0,PLUM);rr(-200,1180,W+400,80,0,PLUM);
 for(let i=0;i<9;i++)flow(t,500+i*80,80*Math.exp(-Math.pow((i-3.5)/2.2,2)),'rgba(251,243,225,.7)',7,700);
 at(470,1180,1.05,0,()=>racer(t*4,P.red,{tuck:1,suit:PLUM}));
 tag('A BUILDING TO FIGHT',260,pop(t,B13+.05,.3),P.ink,CREAM,560);const e=pop(t,tEnemy-.1,.35);if(e>0)tag('AN ENEMY NOBODY CAN SEE',470,e,P.red,CREAM,640,.02)}]);
