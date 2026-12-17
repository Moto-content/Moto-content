// Burt Munro / the record that was added up wrong. Every scene start comes from words.json.
SHAKES.push(4.24,10.88,38.16,42.68);
const SALT='#F7F0DD',DUSK='#E98B5B',NIGHT='#1B2A41';
const fit=(s,x,y,mw,sz,c,al)=>{g.font=`${sz}px Anton`;const w=g.measureText(s).width;tx(s,x,y,w>mw?sz*mw/w:sz,c,'Anton',al)};
const dbl=(s,x,y,sz,c,sh,o=7)=>{tx(s,x+o,y+o,sz,sh);tx(s,x,y,sz,c)};
// Original generic salt racer: long shell, tail fin, rider tucked in. Ground y=0, faces right, no lettering.
function shell(t,spin,col=P.teal,rider=true){
 g.globalAlpha=.25;g.beginPath();g.ellipse(0,6,470,15,0,0,7);g.fillStyle=P.ink;g.fill();g.globalAlpha=1;
 for(const x of[-262,268]){ci(x,-62,62,P.ink);ci(x,-62,34,P.lite);for(let i=0;i<5;i++){const a=spin+i*1.2566;ln([[x,-62],[x+30*Math.cos(a),-62+30*Math.sin(a)]],P.ink,5)}}
 if(rider){pa('M-150 -190C-130 -262 -60 -282 -8 -262L30 -190Z',P.ink);ci(20,-268,50,P.paper);pa('M-30 -268C-30 -330 66 -336 70 -270Z',P.red);rr(26,-284,50,26,12,P.ink);rr(34,-279,34,15,7,P.sky);pa(`M-24 -244Q-90 ${-262+Math.sin(t*30)*8} -150 ${-246+Math.sin(t*30+1)*14}L-146 -226Q-84 -236 -18 -222Z`,P.mus)}
 pa('M-470 -86C-420 -150 -250 -214 -70 -208C120 -206 360 -176 462 -92C474 -78 462 -58 430 -52L-430 -46C-462 -50 -480 -66 -470 -86Z',col);
 pa('M-470 -86C-452 -170 -440 -230 -486 -262L-404 -262C-372 -224 -350 -184 -318 -166Z',col);
 pa('M72 -202C96 -262 120 -268 140 -262L176 -190Z','#CFE6DF');
 pa('M-452 -92C-200 -112 200 -120 458 -84L440 -66C200 -92 -200 -86 -446 -70Z',P.paper);
 pa('M-210 -46A62 62 0 0 0 -314 -46ZM320 -46A62 62 0 0 0 216 -46Z',P.ink);
 for(let i=0;i<4;i++)rr(-96+i*30,-166,14,40,7,P.deep)}
function peaks(y,c,h,seed,dx=0){g.beginPath();g.moveTo(-200,y);for(let i=0;i<=16;i++){const X=-200+i*105-dx;g.lineTo(X,y-h*(.35+.65*Math.abs(Math.sin(i*seed+1.3))))}g.lineTo(1500,y);g.fillStyle=c;g.fill()}
function cracks(y0,t,sp,c){for(let r=0;r<7;r++){const y=y0+20+r*r*13,w=130+r*52;ln([[-60,y],[1140,y]],c,2+r*.7);for(let i=-1;i<11;i++){const X=((i*w-t*sp*(.5+r*.16))%(w*11)+w*11)%(w*11)-w;ln([[X,y],[X-26-r*6,y+20+(2*r+1)*13-20]],c,2+r*.7)}}}
function flat(t,sky,sp){bg(sky);if(sp)ci(800,470,128,P.paper);if(sp)dots(660,330,940,620,P.mus,(x,y)=>Math.hypot(x-.5,y-.5)<.45?.75*y:0);peaks(905,'#7FA9A6',150,1.9,t*sp*.02%100);peaks(912,P.teal,86,2.7,t*sp*.04%100);ground(905,SALT);cracks(905,t,sp,'#DCCFB0')}
function plume(x,y,t,n,k){for(let i=0;i<n;i++){const q=((t*1.5+i/n)%1+1)%1;g.globalAlpha=(1-q)*.95;ci(x-520*q*k,y-150*q*Math.abs(Math.sin(i*2.4))-10,14+66*q,i%3?P.paper:'#E5D8B8')}g.globalAlpha=1}
// number wheels that roll up to a value; k 0..1
function reels(s,cx,cy,sz,k,face,ink){const cw=sz*.56,dw=sz*.28,tot=[...s].reduce((n,c)=>n+(c=='.'?dw:cw),0);let x=cx-tot/2;[...s].forEach((c,i)=>{if(c=='.'){ci(x+dw/2,cy+sz*.38,sz*.065,face);x+=dw;return}const K=eo(cl(k*1.5-i*.07)),v=(+c+10*(1+i%3))*K;rr(x+4,cy-sz*.58,cw-8,sz*1.16,12,face);g.save();g.beginPath();g.roundRect(x+4,cy-sz*.58,cw-8,sz*1.16,12);g.clip();const f=v-Math.floor(v);for(const j of[0,1])tx(String(((Math.floor(v)+j)%10+10)%10),x+cw/2,cy+sz*.37+(j-f)*sz*1.16,sz*.92,ink);g.restore();ln([[x+6,cy],[x+cw-6,cy]],'rgba(29,35,48,.12)',3);x+=cw})}
// 1 hook: flat out on the salt
S.push([0,2.9,t=>{flat(t,DUSK,1500);for(let i=0;i<7;i++){const X=1300-((t*(1900+i*130)+i*310)%1700);rr(X,430+i*62,210-i*14,9,4,i%2?P.paper:'#F6B48D')}
 const x=mix(525,560,eo(pr(t,0,2.6))),j=Math.sin(t*62)*3;plume(x-380,1100,t,16,1);at(x,1108+j,1.04,-.008+Math.sin(t*41)*.004,()=>shell(t,t*40));
 for(let i=0;i<5;i++){const X=1250-((t*2300+i*330)%1650);rr(X,1170+i*22,170,12,6,'#DCCFB0')}}]);
// 2 years pass
S.push([2.9,5.82,t=>{bg(P.deep);rays(540,700,'#1D505B',t*.18,16);const k=io(pr(t,2.95,4.2)),yr=Math.round(mix(1978,2014,k)),f=(k*36)%1;
 at(540,690,1,-.03,()=>{rr(-330,-300,680,640,14,'#0C2A31');rr(-345,-318,680,640,14,P.paper);g.fillStyle=P.red;g.beginPath();g.roundRect(-345,-318,680,150,[14,14,0,0]);g.fill();for(const q of[-200,0,200]){ci(q,-318,20,P.ink);rr(q-7,-372,14,62,7,P.lite)}tx(String(yr),-4,200,330,P.ink);
  if(k<1&&k>0){g.save();g.translate(0,-168);g.scale(1,Math.max(0,1-f*2.6));g.fillStyle='#E8D8B2';g.fillRect(-345,0,680,490);g.restore()}});
 const s=t<4.2?0:mix(2.1,1,eo(pr(t,4.2,4.34)));if(s)at(540,1120,s,.04,()=>{rr(-370,-92,740,180,16,P.mus);fit('36 YEARS LATER',0,48,650,136,P.ink)});
 const b=(t-4.4)*150;if(t>4.4)for(let i=0;i<9;i++){const a=i*.7;ci(540+Math.cos(a)*(400+b*.5),1120+Math.sin(a)*(130+b*.4),9*(1-pr(t,4.4,5.8)),P.paper)}}]);
// 3 the place: black line to the horizon
S.push([5.82,10.1,t=>{const q=t-5.82;bg(P.sky);ci(215,690,110,P.mus);peaks(800,'#86B5AE',190,2.3,q*4);peaks(806,P.teal,104,1.4,q*9);ground(800,SALT);
 g.strokeStyle='#DCCFB0';for(let i=-14;i<15;i++)ln([[540+i*26,802],[540+i*330,1990]],'#E2D6B8',3);for(let i=0;i<10;i++){const z=((i/10+q*.32)%1);ln([[-60,802+1150*z*z*z],[1140,802+1150*z*z*z]],'#DCCFB0',2+9*z)}
 pa('M534 801L546 801L690 1960L390 1960Z',P.ink);for(let i=0;i<7;i++){const z=((i/7+q*.45)%1),y=801+1150*z*z*z;for(const s of[-1,1]){const X=540+s*(26+300*z*z*z);ln([[X,y],[X,y-12-150*z*z]],P.red,3+9*z);pa(`M${X} ${y-12-150*z*z}L${X+s*(6+62*z)} ${y-10-128*z*z}L${X} ${y-8-104*z*z}Z`,P.red)}}
 const a=pop(t,6.36,.3),u=eo(pr(t,7.75,8.05));if(a>0&&u<1)at(540,540-u*700,a,-.03,()=>dbl('1967',0,120,360,P.paper,P.ink,10));
 const d=eo(pr(t,7.86,8.2));if(d>0)at(540,mix(-200,0,d),1,Math.sin(q*3)*.008,()=>{rr(-300,470,24,360,4,P.brown);rr(276,470,24,360,4,P.brown);rr(-385,350,770,300,20,P.paper);rr(-368,367,736,266,14,P.teal);fit('BONNEVILLE',0,498,660,140,P.paper);fit('SALT FLATS',0,600,400,84,P.mus)});
 const m=pop(t,9.32,.25);if(m>0)at(745,690,m,.08,()=>{rr(-120,-58,240,116,12,P.red);tx('UTAH',0,40,104,P.paper)})}]);
// 4 the rider, seen only as helmet and goggles
S.push([10.1,11.88,t=>{bg(P.red);rays(540,820,'#E0543C',-t*.12,16);const k=eo(pr(t,10.1,10.4)),n=io(pr(t,10.78,11.0));at(mix(540,350,n),mix(1500,900,k)+Math.sin(t*5)*5,mix(1.2,.86,n),0,()=>{
  pa('M-330 420C-320 210 -160 170 0 170C160 170 320 210 330 420Z',P.ink);pa('M-150 190C-60 270 60 270 150 190L120 110L-120 110Z',P.mus);pa('M-168 -20C-170 130 -90 200 0 200C90 200 170 130 168 -20Z',P.skin);pa('M-150 92C-60 60 60 60 150 92C130 214 60 250 0 250C-60 250 -130 214 -150 92Z',P.mus);
  pa('M-214 10C-232 -260 -90 -320 0 -320C90 -320 232 -260 214 10C120 -46 -120 -46 -214 10Z',P.paper);pa('M-34 -318L34 -318L30 -28L-30 -28Z',P.teal);rr(-212,-44,424,34,10,P.ink);
  for(const s of[-1,1]){rr(s*84-78,-70,156,120,52,P.ink);g.save();g.beginPath();g.roundRect(s*84-60,-54,120,88,40);g.clip();g.fillStyle=P.sky;g.fillRect(s*84-70,-60,140,60);g.fillStyle=SALT;g.fillRect(s*84-70,0,140,50);ln([[s*84,0],[s*84-s*8,50]],P.ink,9);const r=s*84-90+((t*150)%200);ln([[r,-60],[r-40,50]],'rgba(255,255,255,.65)',15);g.restore()}});
 const p=pop(t,10.84,.28);if(p>0)at(740,790,p,.04,()=>{dbl('68',0,130,420,P.mus,P.ink,12);tx('YEARS OLD',4,230,88,P.paper)})}]);
// 5 the old machine, then its speed when new
function antique(spin){shadow(330);const w=x=>{ci(x,-118,112,null,P.ink,16);ci(x,-118,100,null,P.paper,7);for(let i=0;i<12;i++){const a=spin+i*Math.PI/6;ln([[x,-118],[x+96*Math.cos(a),-118+96*Math.sin(a)]],P.steel,3)}ci(x,-118,20,P.ink)};w(-238);w(240);
 ln([[-238,-118],[-110,-300],[118,-316],[150,-250],[70,-92],[-70,-92],[-110,-300]],P.red,15);ln([[-238,-118],[-70,-92]],P.red,15);ln([[132,-372],[168,-240],[240,-118]],P.red,15);ln([[160,-372],[206,-250]],P.ink,9);
 at(0,-110,1,0,()=>{ci(0,0,58,P.steel);ci(0,0,30,P.lite);for(const s of[-1,1]){g.save();g.rotate(s*.37);rr(-27,-166,54,124,6,P.steel);for(let i=0;i<6;i++)rr(-42,-158+i*17,84,8,3,P.ink);rr(-33,-182,66,20,6,P.lite);g.restore()}});
 rr(-104,-322,226,58,24,P.red);rr(-90,-312,198,10,5,P.mus);pa('M-206 -366C-160 -384 -110 -372 -92 -344L-100 -330C-140 -338 -190 -338 -210 -346Z',P.brown);ln([[-150,-342],[-130,-300]],P.ink,9);ln([[134,-372],[96,-404],[18,-392]],P.ink,11);arc(-238,-118,130,-2.9,-.9,P.red,14);arc(240,-118,130,-2.4,-.7,P.red,14);ci(196,-330,28,P.mus);ci(203,-330,18,P.paper);ln([[-40,-86],[-150,-62],[-330,-66]],P.steel,14)}
S.push([11.88,14.72,t=>{bg(P.paper);dots(0,250,1080,1120,'#E8C98C',(x,y)=>.9*(1-y)*(.4+.6*x));ground(1096,P.brown);for(let i=0;i<9;i++)ln([[i*150-((t*60)%150),1096],[i*190-210-((t*60)%150),1960]],'#74432A',6);
 const k=eo(pr(t,11.88,12.4));at(mix(-420,540,k),1100,1.2,0,()=>antique(k*11+t*.5));
 const a=pop(t,12.95,.3);if(a>0)at(540,440,a,-.04+Math.sin(t*4)*.01,()=>{pa('M-260 -110L230 -110L310 0L230 110L-260 110Z',P.teal);ci(236,0,18,P.paper);tx('1920',-30,74,200,P.paper)})}]);
S.push([14.72,16.72,t=>{bg(P.teal);rays(540,900,'#35898F',t*.05,20);const R=360,A=v=>Math.PI*(1+v/100);ci(540,930,R+46,P.ink);ci(540,930,R+16,P.paper);for(let v=0;v<=100;v+=5){const a=A(v),r=v%20?R-26:R-52;ln([[540+R*Math.cos(a),930+R*Math.sin(a)],[540+r*Math.cos(a),930+r*Math.sin(a)]],v%20?P.steel:P.ink,v%20?6:11);if(v%20==0)tx(String(v),540+(R-104)*Math.cos(a),950+(R-104)*Math.sin(a),62,P.ink)}
 const v=55*io(pr(t,14.8,15.85))+Math.sin(t*40)*.5,a=A(v);ln([[540,930],[540+(R-40)*Math.cos(a),930+(R-40)*Math.sin(a)]],P.red,18);ci(540,930,40,P.red);const p=pop(t,15.74,.26);if(p>0)at(540,1110,p,0,()=>{rr(-210,-88,420,166,16,P.mus);tx('55 MPH',0,50,140,P.ink)});tx('WHEN NEW',540,440,110,P.paper)}]);
// 6 the shed
S.push([16.72,18.84,t=>{bg(NIGHT);for(let i=0;i<26;i++)ci((i*197)%1080,260+(i*83)%330,3+2*Math.sin(t*6+i),P.paper);ci(850,400,62,P.paper);ci(822,384,56,NIGHT);pa('M-50 940Q180 700 400 850T820 790T1140 860L1140 1200L-50 1200Z','#24405A');ground(1080,'#142033');const z=1+.1*pr(t,16.72,18.84);
 at(540,1090,z,0,()=>{rr(-330,-380,660,380,0,'#6E7F86');for(let i=0;i<6;i++)for(let j=0;j<9;j++)rr(-326+j*74-(i%2)*30*(j>0),-374+i*63,68,56,3,i+j&1?'#647680':'#7B8C92');pa('M-380 -370L-300 -500L300 -500L380 -370Z',P.red);for(let i=0;i<9;i++)ln([[-340+i*85,-374],[-272+i*68,-496]],'#A93221',7);rr(-250,-300,290,200,4,P.mus);
  g.save();g.beginPath();g.rect(-250,-300,290,200);g.clip();const h=Math.abs(Math.sin((t-17.2)*5.7));rr(-250,-140,290,50,0,P.brown);ci(-150,-204,32,P.ink);pa('M-196 -90C-196 -170 -104 -170 -104 -90Z',P.ink);ln([[-130,-150],[-84,-160-40*h],[-46,-160-60*h]],P.ink,18);rr(-66,-196-62*h,56,28,5,P.ink);rr(-46,-154,62,22,4,P.steel);if(h<.35)for(let i=0;i<7;i++){const a=-2.8+i*.4;ln([[-16+30*Math.cos(a),-158+30*Math.sin(a)],[-16+64*Math.cos(a),-158+64*Math.sin(a)]],P.paper,6)}g.restore();
  ln([[-105,-300],[-105,-100]],P.ink,9);rr(-250,-300,290,200,4,null,P.ink,13);rr(110,-290,150,290,4,P.deep);ci(236,-140,9,P.mus);rr(190,-580,50,120,0,P.ink)});smoke(760,500,t,'#4A5D73',6,.8,.8);pa('M250 1092L580 1092L680 1300L130 1300Z','rgba(235,174,52,.28)')}]);
S.push([18.84,21,t=>{bg('#3A2230');const gl=.5+.5*Math.sin(t*14);ci(540,900,mix(400,440,gl),'#5C2B2E');ci(540,900,300,'#7C3429');const done=t>=19.98,k=pr(t,19.2,19.95);
 if(!done){rr(310,880,460,330,10,P.brown);rr(310,880,460,330,10,null,P.ink,14);for(let i=1;i<3;i++)ln([[318,880+i*110],[762,880+i*110]],'#6E3E24',8);rr(420,870,240,270,0,P.ink);rr(430,mix(1136,880,k),220,mix(0,256,k),0,'#FF9A3C');
  at(250,560,1,mix(.05,.62,io(pr(t,18.95,19.3))),()=>{rr(-330,-26,330,30,12,P.ink);pa('M0 -80L250 -80L210 90L40 90Z',P.steel);pa('M14 -62L236 -62L230 -34L20 -34Z','#FFC04D')});if(t>19.25)ln([[478,700],[520,760],[530+Math.sin(t*50)*4,mix(1130,900,k)]],'#FFC04D',30);for(let i=0;i<10;i++){const q=(t*2.2+i*.31)%1;ci(530+Math.cos(i*2.1)*230*q,890-260*q+230*q*q,9*(1-q),P.mus)}}
 else{const b=pop(t,19.98,.3);rays(540,800,'#7C3429',t*.4,14);at(540,800,b*1.25,.12*Math.sin(t*3),()=>{rr(-180,-200,360,300,18,P.lite);pa('M-180 60L-180 200Q-110 210 -90 130Q0 80 90 130Q110 210 180 200L180 60Z',P.lite);for(let i=0;i<3;i++)rr(-184,-160+i*42,368,17,4,P.ink);ci(0,40,50,P.ink);ci(0,40,32,P.steel);pa('M-150 -190L-110 -190L-110 190L-150 190Z','rgba(255,255,255,.55)')});for(let i=0;i<12;i++){const a=i*.5236+.2,q=eo(pr(t,19.98,20.6));ci(540+Math.cos(a)*(280+190*q),800+Math.sin(a)*(280+190*q),16*(1-q),P.mus)}}}]);
// 7 the rule: two runs, averaged
function above(up,c){at(0,0,1,up?0:Math.PI,()=>{pa('M0 -150C44 -120 52 -40 46 50C40 110 18 150 0 160C-18 150 -40 110 -46 50C-52 -40 -44 -120 0 -150Z',c);pa('M-7 60L7 60L5 178L-5 178Z',P.ink);ci(0,-6,27,P.paper);pa('M-27 -4A27 27 0 0 1 27 -4Z',P.red);pa('M-32 -48Q0 -78 32 -48L22 -34Q0 -52 -22 -34Z','#CFE6DF')})}
S.push([21,24.92,t=>{bg(SALT);dots(0,250,1080,1300,'#E6D9B8',(x,y)=>.45*Math.abs(Math.sin(x*5+y*3)));const av=io(pr(t,23.66,23.95));
 const lane=(x,c,up,a,lab)=>{const k=pr(t,a,a+.75);at(x,0,1,0,()=>{rr(-125,330,250,880,18,c);for(let i=0;i<10;i++)rr(-6,350+i*88,12,46,5,P.paper);for(const y of[400,1130]){for(let i=0;i<10;i++){g.fillStyle=(i%2)?P.paper:P.ink;g.fillRect(-125+i*25,y,25,16);g.fillStyle=(i%2)?P.ink:P.paper;g.fillRect(-125+i*25,y+16,25,16)}}const y=up?mix(1330,130,k):mix(130,1330,k);if(k>0&&k<1){for(let i=0;i<5;i++)ci((i-2)*20,y+(up?180+i*14:-180-i*14),26-i*3,P.paper);at(0,y,.95,0,()=>above(up,P.mus))}
  const p=pop(t,a+.25,.25);if(p>0)at(0,770,p,0,()=>{ci(0,0,98,P.paper);tx(lab,0,56,150,P.ink)})})};
 at(540,0,1,0,()=>{lane(-235,P.teal,true,21.75,'1');lane(235,P.red,false,22.6,'2')});const u=pop(t,21.05,.3);
 if(av>0){g.globalAlpha=.82*av;bg(P.ink);g.globalAlpha=1;at(540,760,back(av),-.02,()=>{tx('RUN 1 + RUN 2',0,-70,150,P.paper);rr(-340,-30,680,14,7,P.mus);tx('2',0,160,190,P.mus);tx('= THE RECORD',0,310,110,P.paper)})}
 else if(u>0&&t<21.75)at(540,760,u,0,()=>{rr(-330,-105,660,210,18,P.ink);tx('THE RULE',0,62,170,P.mus)})}]);
// 8-9 the two numbers, opposite directions
function leg(t,a,up,col,ray,val,word,num){bg(col);const q=t-a;for(let i=0;i<9;i++){const Y=((i*260+(up?1:-1)*q*1500)%2340+2340)%2340-200;rr(140+(i*173)%820,Y,12,150,6,ray)}rr(395,-50,290,2100,0,ray);for(let i=0;i<9;i++){const Y=((i*250+(up?1:-1)*q*1500)%2250+2250)%2250-150;rr(533,Y,14,120,6,P.paper)}
 at(540+Math.sin(q*9)*7,mix(up?1500:200,up?990:640,eo(pr(t,a,a+.45))),1.35,Math.sin(q*9)*.015,()=>{for(let i=0;i<8;i++){const z=(q*3+i/8)%1;g.globalAlpha=1-z;ci(Math.sin(i*5)*40,(up?1:-1)*(170+190*z),16+36*z,P.paper)}g.globalAlpha=1;above(up,P.mus)});
 at(540,up?470:1080,1,0,()=>{rr(-425,-300,850,450,26,P.ink);reels(val,0,16,205,pr(t,num,num+1.2),P.paper,P.ink);tx(word,-395,-176,104,P.paper,'Anton','left');tx('MPH',395,-176,78,P.mus,'Anton','right')});
}
S.push([24.92,27.62,t=>leg(t,24.92,true,P.teal,'#256970','184.710','RUN 1: NORTH',25.5)]);
S.push([27.62,30.44,t=>leg(t,27.62,false,P.red,'#B93422','183.463','RUN 2: SOUTH',28.2)]);
// 10 the record book
function page(t,age){const pc=lerpC('#FFF8E6','#DDBF82',age);rr(-425,-420,860,900,12,P.brown);rr(-405,-438,810,890,8,pc);ln([[0,-438],[0,452]],'rgba(29,35,48,.10)',26);tx('RECORD BOOK',0,-300,108,P.ink);rr(-355,-262,710,9,0,P.ink);for(const y of[-196,-140,250,306,362]){rr(-355,y,300+Math.abs(y%90),20,6,'rgba(29,35,48,.22)');rr(180,y,170,20,6,'rgba(29,35,48,.22)')}}
S.push([30.44,33.8,t=>{bg(P.mus);rays(540,800,'#F3C35C',t*.08,18);const k=eo(pr(t,30.44,30.85));at(540,mix(1900,790,k),mix(1,1.05,pr(t,30.8,33.8)),-.025,()=>{page(t,0);const n=Math.floor(7*pr(t,31.55,33.15)+.01),s='183.586'.slice(0,n);rr(-365,-78,730,280,10,P.ink);tx(s,-325,142,208,P.paper,'Anton','left');g.font='208px Anton';if(Math.floor(t*5)%2||n<7)if(n<7)rr(-312+g.measureText(s).width,-25,14,170,3,P.mus)})}]);
S.push([33.8,36.84,t=>{const k=pr(t,33.95,36.2);bg(lerpC(P.sky,'#B79A6A',k));const day=(t*2.2)%1;ci(mix(80,1000,day),470-150*Math.sin(day*3.14),60,P.paper);ground(1080,P.brown);rr(-50,1080,1200,34,0,'#6E3E24');
 for(const[x,h,c]of[[150,430,P.teal],[235,480,P.deep],[845,460,P.red],[930,410,P.ink]]){rr(x-38,1080-h,76,h,6,c);rr(x-38,1080-h+50,76,16,0,P.mus);rr(x-38,1010,76,16,0,P.mus)}
 rr(310,590,460,490,10,P.red);rr(290,590,50,490,8,'#A93221');fit('RECORDS',560,720,330,100,P.paper);rr(390,748,340,200,8,P.paper);tx('183.586',560,886,104,P.ink);
 g.globalAlpha=k*.9;for(let i=0;i<60;i++)ci(300+(i*71)%470,588-((i*37)%16)*k,9+(i%5)*3,'#D9CDB2');g.globalAlpha=k;for(let i=0;i<5;i++)ln([[770,590+i*38],[845-i*2,622-i*18+i*38*.2]],P.paper,3);for(let i=0;i<4;i++)ln([[770,590],[790+i*18,740-i*45]],P.paper,3);g.globalAlpha=1;
 for(let i=0;i<14;i++){const q=(t*.3+i*.07)%1;g.globalAlpha=.6*k*Math.sin(q*3.14);ci(200+(i*149)%700+30*Math.sin(t+i),600+420*q,7,P.paper)}g.globalAlpha=1;const y=Math.round(mix(1967,2014,k));at(540,400,1,-.02,()=>{rr(-230,-120,460,230,18,P.ink);tx(String(y),0,76,200,k<1?P.paper:P.mus)})}]);
S.push([36.84,39,t=>{const w=t>=38.14;bg(w?P.red:P.ink);rays(540,800,w?'#E0543C':'#272F40',t*(w?.5:.1),18);const q=w?Math.sin(t*80)*10*(1-pr(t,38.14,38.5)):0;at(540+q,w?600:mix(800,780,pr(t,36.84,38.1)),mix(.92,1.06,pr(t,36.84,38.1)),0,()=>{dbl('183.586',0,90,290,P.paper,w?P.ink:P.red,10);const s=pr(t,38.1,38.2);if(s>0)ln([[-420,40],[-420+840*s,40-80*s]],P.ink,36)});if(!w)tx('?',540+130*Math.sin(t*2),560,190,P.mus);
 const s=w?mix(2.4,1,eo(pr(t,38.14,38.28))):0;if(s)at(540,990,s,-.08,()=>{rr(-400,-170,800,320,22,P.paper);rr(-376,-146,752,272,14,null,P.red,14);tx('WRONG',0,94,290,P.red)})}]);
// 11 do the sum yourself
S.push([39,41.5,t=>{bg(P.deep);dots(0,250,1080,1400,'#1F5762',(x,y)=>.5*(1-Math.abs(x-.5)));at(520,mix(1700,790,eo(pr(t,39,39.35))),1,.025,()=>{rr(-385,-470,790,960,8,'#0C2A31');rr(-400,-485,790,960,8,'#FFF8E6');for(let i=0;i<13;i++)ln([[-395,-400+i*68],[385,-400+i*68]],'#CFE0DC',3);
  const L=[['184.710',-250,39.2,39.6,P.ink],['+ 183.463',-60,39.6,40.05,P.ink],['÷ 2 =',180,40.2,40.45,P.ink],['184.087',400,40.5,41.1,P.red]];let pen=[330,-330];for(const[s,y,a,b,c]of L){const k=pr(t,a,b);if(k<=0)continue;const z=s=='184.087'?230:170;g.font=`${z}px Anton`;const w=g.measureText(s).width;g.save();g.beginPath();g.rect(350-w-6,y-z,(w+12)*k,z*1.3);g.clip();tx(s,350,y,z,c,'Anton','right');g.restore();pen=[350-w+w*k,y-40+Math.sin(t*38)*26]}
  const u=pr(t,40.05,40.2);if(u>0)ln([[-330,-20],[-330+680*u,-20]],P.ink,11);
  at(pen[0],pen[1],1,.5,()=>{pa('M0 0L-19 -56L19 -56Z',P.skin2);pa('M0 0L-7 -20L7 -20Z',P.ink);rr(-19,-300,38,246,0,P.mus);ln([[150,-70],[70,-120],[6,-128]],P.skin,52);ln([[140,-20],[60,-84],[8,-92]],P.skin,44);pa('M120 -130L330 -60L300 120L110 20Z',P.teal)})})}]);
// 12 the gain, on a true linear scale
S.push([41.5,44.5,t=>{bg(P.paper);const X=v=>150+(v-183)*600,y=930,k=io(pr(t,42.66,43.3));tx('TWO-WAY AVERAGE, MPH',150,330,66,P.ink,'Anton','left');for(let i=0;i<14;i++)ln([[0,400+i*64],[1080,400+i*64]],'#EBDCB8',3);ln([[110,y],[970,y]],P.ink,14);for(let v=183;v<184.35;v+=.1){const r=Math.round(v*10),m=r%5==0;ln([[X(r/10),y],[X(r/10),y+(m?46:24)]],P.ink,m?10:5);if(m)tx((r/10).toFixed(1),X(r/10),y+118,62,P.ink)}
 const a=X(183.586),b=X(184.087),p=pop(t,41.56,.28);at(a,y-14,p,0,()=>{ln([[0,0],[0,-130]],P.steel,12);rr(-180,-240,300,116,12,P.steel);tx('183.586',-30,-146,90,P.paper)});
 if(k>0){const x=mix(a,b,k);rr(a,y-44,x-a,36,0,P.red);ln([[x,y-12],[x,y-330]],P.red,14);at(x,y-390,1,0,()=>{rr(-300,-100,420,160,14,P.red);tx(k<1?mix(183.586,184.087,k).toFixed(3):'184.087',-90,32,134,P.paper)});const q=pop(t,43.5,.28);if(q>0)at(540,1180,q,-.03,()=>{rr(-260,-72,520,136,14,P.mus);tx('+0.5 MPH',0,46,124,P.ink)})}
 const d=((t*700)%1500)-200;rr(d,1250,150,9,4,P.teal);rr(1080-d,1272,110,9,4,P.red)}]);
// 13 the fix
S.push([44.5,46.84,t=>{bg(P.teal);rays(540,800,'#35898F',-t*.1,14);at(540,800,mix(1.04,1.12,pr(t,44.5,46.84)),.02,()=>{page(t,.75);tx('183.586',0,10,170,'rgba(29,35,48,.65)');const s=pr(t,45.3,45.5);if(s>0)ln([[-260,-20],[-260+520*s,-66]],P.red,20);const k=pr(t,45.6,46.5);g.save();g.beginPath();g.rect(-390,30,780*k,220);g.clip();tx('184.087',0,222,230,P.red);g.restore()});
 const p=pop(t,44.62,.28);if(p>0)at(800,296,p*.8,.08+Math.sin(t*4)*.01,()=>{rr(-160,-88,320,176,14,P.mus);tx('2014',0,56,150,P.ink)})}]);
// 14 payoff: the opening frame, silent and parked
S.push([46.84,51,t=>{flat(t,DUSK,0);const q=t-46.84;for(let i=0;i<3;i++){const X=((i*480+q*46)%1440)-180;ci(X,610+i*34,36,'#F6B48D');ci(X+46,594+i*34,50,'#F6B48D');ci(X+100,614+i*34,34,'#F6B48D')}
 at(520,1108,1.04,0,()=>{shell(0,.4,P.teal,false);ln([[-40,-46],[-66,4]],P.ink,12)});const h=Math.abs(Math.sin(q*5))*(q%1.6<.63?26:0),bx=330+Math.floor(q/1.6)*-46;at(bx,906-h,1,0,()=>{ln([[-6,22],[-8,42]],P.ink,4);ln([[8,22],[8,42]],P.ink,4);pa('M-44 -6C-24 -34 14 -36 28 -20L50 -14L28 -6C20 24 -18 26 -44 -6Z',P.ink);pa('M-52 -18L-20 -6L-40 8Z',P.ink);ci(19,-20,4,P.paper)});
 const k=io(pr(t,47.8,48.25));at(540,440,1,0,()=>{rr(-424,-130,848,268,24,P.ink);if(k<.5)at(0,0,1,0,()=>reels('183.586',0,8,200,1,P.paper,P.ink));else reels('184.087',0,8,200,.35+.65*pr(t,48.0,48.7),P.mus,P.ink)});
 const p=pop(t,48.95,.3);if(p>0)at(540,670,p,-.02,()=>{rr(-270,-62,540,116,12,P.red);tx('ENGINE: OFF',0,38,96,P.paper)})}]);
