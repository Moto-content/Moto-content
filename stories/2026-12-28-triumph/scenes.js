// John Bloor and Triumph: the house builder who saved a motorcycle maker. Scene starts come from spoken phrases in WORDS.
const at0=p=>{const want=p.toLowerCase().split(' '),nm=w=>w.toLowerCase().replace(/[^a-z0-9'-]/g,'');for(let i=0;i<WORDS.length;i++){if(want.every((x,j)=>WORDS[i+j]&&nm(WORDS[i+j].w)===x))return WORDS[i].a}throw new Error('spoken phrase not found: '+p)};
const tBuilt=at0('built houses'),B2=at0('john bloor'),tPlast=at0('plasterer'),B3=at0('then he built'),tCo=at0('housing company'),B4=at0('when triumph went'),tBust=at0('bust'),
 B5=at0('the story goes'),tLand=at0('land to build'),B6=at0('he left with'),tName=at0('the name'),B7=at0('at first'),tBonn=at0('old bonneville'),
 B8=at0('meanwhile'),tJapan=at0('japan'),B9=at0('to learn'),B10=at0('then in another'),tNew=at0('brand-new'),B11=at0('at a motorcycle'),tCologne=at0('cologne'),tRoll=at0('rolled out'),
 B12=at0('it took'),tSev=at0('seventeen'),tEven=at0('broke even'),B13=at0('and the old'),tKnock=at0('knocked down'),B14=at0('the land was'),tHousing=at0('for housing'),
 B15=at0('a house builder'),tOld=at0("triumph's old"),tWay=at0('way for houses'),END=STORY.duration;
SHAKES.push(tBust+.02,tName+.05,tKnock+.1);
const BRICK='#B5543A',BRICK2='#9A4530',SLATE='#3E4A5C',CREAM='#FBF3E1',GOLD='#E8B53A',SAGE='#9DB48A',DUSK='#E9A06B',PLUM='#3B2C48',CONC='#C7BEAE',CONC2='#A99F8E',NIGHT='#1F2A44',ROSE='#E8B4A0',MUD='#7A5A3A',LAWN='#6E8F5B';
const fitx=(s,x,y,mw,sz,c,al)=>{g.font=`${sz}px Anton`;const w=g.measureText(s).width;tx(s,x,y,w>mw?sz*mw/w:sz,c,'Anton',al)};
const tag=(s,y,k,bgc=P.ink,fg=CREAM,w=600,r=-.02)=>{if(k>0)at(540,y,k,r,()=>{rr(-w/2-24,-82,w+48,134,16,bgc);fitx(s,0,26,w,94,fg)})};
const slam=(s,x,y,k,w=560,c=P.red,r=-.12)=>{if(k<=0)return;at(x,y,mix(2.4,1,eo(k)),r,()=>{g.globalAlpha=cl(k*3);rr(-w/2-24,-88,w+48,164,14,CREAM,c,16);fitx(s,0,42,w,124,c);g.globalAlpha=1})};
// a house, bottom centre at 0,0; k = how far built (0 = slab, 1 = finished)
function house(w,h,wall,roof,k=1){const hh=h*cl(k*1.4);rr(-w/2-10,-14,w+20,14,3,CONC2);if(hh<=0)return;
 g.save();g.beginPath();g.rect(-w/2,-hh,w,hh);g.clip();rr(-w/2,-h,w,h,3,wall);for(let r=0;r<h/34;r++)ln([[-w/2,-r*34],[w/2,-r*34]],'rgba(0,0,0,.08)',3);
 rr(-w*.32,-h*.78,w*.22,h*.24,3,SLATE);rr(w*.1,-h*.78,w*.22,h*.24,3,SLATE);rr(-w*.09,-h*.42,w*.18,h*.42,3,P.brown);g.restore();
 const rk=cl(k*1.4-.9)/.5;if(rk>0){g.globalAlpha=cl(rk);pa(`M${-w/2-24} ${-h}L0 ${-h-h*.62*cl(rk)}L${w/2+24} ${-h}Z`,roof);ln([[w*.2,-h-h*.3],[w*.2,-h-h*.6]],BRICK2,22);g.globalAlpha=1}}
function scaffold(w,h){for(let i=0;i<=3;i++)ln([[-w/2+i*w/3,0],[-w/2+i*w/3,-h]],P.steel,8);for(let j=1;j<=3;j++)ln([[-w/2,-j*h/3],[w/2,-j*h/3]],P.steel,8);ln([[-w/2,0],[-w/2+w/3,-h/3]],P.steel,5)}
// faceless generic worker, feet at 0; hat = hard hat colour or null; arm = raise 0..1
function person(t,suit,hat,arm=0){ln([[-16,-150],[-20,0]],P.ink,24);ln([[16,-150],[20,0]],P.ink,24);rr(-46,-300,92,160,30,suit);
 ln([[-38,-270],[-62,-180]],suit,22);const a=-.6-arm*1.6;ln([[38,-270],[38+80*Math.cos(a),-270+80*Math.sin(a)]],suit,22);ci(38+86*Math.cos(a),-270+86*Math.sin(a),12,P.skin);
 ci(0,-340,40,P.skin);if(hat){pa('M-46 -346C-46 -396 46 -396 46 -346Z',hat);rr(-54,-352,108,12,6,hat)}else pa('M-40 -350C-38 -392 38 -392 40 -350C20 -362 -20 -362 -40 -350Z',P.ink)}
// factory with saw-tooth roof; sign text optional
function factory(w,h,wall,roof,sign){rr(-w/2,-h,w,h,4,wall);const n=Math.round(w/140);for(let i=0;i<n;i++){const x=-w/2+i*w/n;pa(`M${x} ${-h}L${x} ${-h-80}L${x+w/n} ${-h}Z`,roof);rr(x+6,-h-70,14,64,2,'#C9DDE4')}
 for(let i=0;i<n;i++)rr(-w/2+24+i*w/n,-h*.62,w/n-48,h*.3,4,SLATE);rr(-w*.12,-h*.28,w*.24,h*.28,4,'#4B3A2E');rr(w*.32,-h-200,44,120,4,BRICK2);
 if(sign){rr(-w*.3,-h+18,w*.6,74,8,CREAM);fitx(sign,0,-h+78,w*.55,58,P.ink)}}
function plane(){pa('M-160 0C-160 -26 -120 -30 -60 -30L150 -26C190 -24 200 0 190 10L-150 14C-160 12 -160 6 -160 0Z',CREAM);pa('M-10 -10L-90 -110L-40 -110L50 -10Z',P.steel);pa('M-10 6L-80 90L-36 90L50 6Z',P.steel);
 pa('M-140 -10L-170 -80L-130 -80L-100 -18Z',P.red);for(let i=0;i<6;i++)ci(-60+i*34,-8,7,SLATE)}
function gear(r,n,c,rot){at(0,0,1,rot,()=>{for(let i=0;i<n;i++){const a=i*2*Math.PI/n;at(0,0,1,a,()=>rr(-r*.14,-r-20,r*.28,40,4,c))}ci(0,0,r,c);ci(0,0,r*.36,P.ink)})}
function sky(c1,c2,t){bg(c1);for(let i=0;i<3;i++){const x=((i*420+t*30)%1500)-200;ci(x,420+i*70,46,c2);ci(x+56,404+i*70,60,c2);ci(x+118,422+i*70,40,c2)}}
function street(y,t,sp=0){rr(-200,y,W+400,400,0,'#5E5C66');for(let i=0;i<9;i++){const x=((i*160-t*sp)%1440+1440)%1440-180;rr(x,y+90,90,14,4,CREAM)}rr(-200,y-30,W+400,30,0,CONC)}

// 1 hook: a motorcycle rides past houses going up
S.push([0,B2,t=>{sky(ROSE,'#F6D6C8',t);rays(540,700,'#F0C4B0',t*.05,18);
 const hk=pr(t,tBuilt-.3,tBuilt+1.2);[[150,980,230,260,'#E9DCC0'],[420,980,230,300,BRICK],[690,980,230,260,'#E7C27A'],[960,980,230,290,'#D9E2D0']].forEach(([x,y,w,h,c],i)=>at(x,y,1,0,()=>{house(w,h,c,SLATE,cl(hk*2-i*.25));if(hk<.9)scaffold(w,h)}));
 street(1010,t,0);const b=Math.sin(t*14)*3;at(mix(300,640,eo(pr(t,0,B2))),1180+b,.95,0,()=>big(t*20,P.red));
 tag('SAVED TRIUMPH',330,pop(t,.05,.3),P.ink,GOLD,480);if(t>tBuilt-.1)tag('BUILT HOUSES',500,pop(t,tBuilt-.1,.3),P.red,CREAM,460,.02)}]);
// 2 John Bloor left school young, started as a plasterer: a trowel smooths a wall
S.push([B2,B3,t=>{bg('#D8CBB2');for(let r=0;r<16;r++)for(let c=0;c<8;c++)rr(c*150-(r%2)*75,300+r*64,142,56,3,r>7?'#C9B994':'#CDBF9F');
 const k=pr(t,B2+.2,B3);g.save();g.beginPath();g.rect(-200,300,W+400,1100);g.clip();rr(-200,300,mix(0,1500,eo(k)),1100,0,'#EFE8DA');g.restore();
 const tx0=mix(80,1000,eo(k)),ty=820+Math.sin(t*6)*180;at(tx0,ty,1,-.2,()=>{pa('M-90 -10L90 -10L70 30L-110 30Z',P.steel);ln([[0,-10],[0,-70]],P.ink,12);rr(-18,-130,36,64,10,P.brown)});
 at(260,1300,1.1,0,()=>person(t,'#5D7A9E',null,.6+.3*Math.sin(t*6)));
 tag('JOHN BLOOR',330,pop(t,B2+.05,.3),P.ink,CREAM,420);if(t>tPlast-.15)tag('A PLASTERER',500,pop(t,tPlast-.15,.3),P.red,CREAM,440,.02)}]);
// 3 then his own housing company: a whole street goes up under a crane
S.push([B3,B4,t=>{sky('#BFDCE0',CREAM,t);ground(1060,LAWN);
 ln([[880,1060],[880,360],[300,360]],GOLD,22);ln([[880,360],[960,360]],GOLD,22);rr(930,370,60,60,4,P.ink);const hx=mix(320,760,(Math.sin(t*1.4)+1)/2);ln([[hx,360],[hx,560]],P.ink,4);rr(hx-40,560,80,40,4,BRICK);
 for(let i=0;i<5;i++)at(110+i*215,1060,.9,0,()=>house(190,240,i%2?BRICK:'#E9DCC0',SLATE,pr(t,B3+.1+i*.35,B3+.9+i*.35)));
 street(1080,t,0);tag('HIS OWN',330,pop(t,B3+.05,.3),P.ink,CREAM,300);if(t>tCo-.1)tag('HOUSING COMPANY',480,pop(t,tCo-.1,.3),P.teal,CREAM,520,.02)}]);
// 4 Triumph goes bust: the old works with its shutters coming down
S.push([B4,B5,t=>{const d=pr(t,B4,tBust+.3);bg(lerpC('#C9DDE4','#6B6F80',d));ground(1120,lerpC(LAWN,'#4F5A4A',d));
 at(540,1120,1,0,()=>factory(860,420,BRICK,SLATE,'TRIUMPH'));
 const s=eo(pr(t,tBust-.35,tBust+.05));for(let i=0;i<5;i++){const x=540-430+40+i*164;g.save();g.beginPath();g.rect(x,1120-420*.62,112,420*.3);g.clip();for(let j=0;j<8;j++)rr(x,1120-420*.62-130+s*130+j*18,112,15,2,j%2?P.steel:'#9EA6AD');g.restore()}
tag('THE OLD FACTORY',330,pop(t,B4+.05,.3),P.ink,CREAM,480);slam('BUST',540,560,pr(t,tBust-.05,tBust+.12),300,P.red,-.1)}]);
// 5 the story goes, he came looking for land to build on
S.push([B5,B6,t=>{sky(GOLD,'#F3D27A',t);rays(540,1060,'#F0C356',-t*.06,20);ground(1060,SAGE);rr(-200,1060,W+400,260,0,MUD);
 for(let i=0;i<6;i++){const p=pop(t,tLand-.2+i*.12,.3);if(p>0)at(170+i*150,1150+(i%2)*40,p,0,()=>{rr(-6,-90,12,90,2,P.brown);pa('M6 -88L46 -76L6 -64Z',P.red)})}
 at(mix(140,330,eo(pr(t,B5,B5+1.2))),1300,1,0,()=>person(t,PLUM,null,.2));
 tag('THE STORY GOES...',330,pop(t,B5+.05,.3),P.ink,CREAM,520);if(t>tLand-.2)tag('HE CAME FOR LAND',500,pop(t,tLand-.2,.3),P.red,CREAM,520,.02)}]);
// 6 he left with something else: the name
S.push([B6,B7,t=>{bg(NIGHT);rays(540,860,'#2A3756',t*.1,22);ci(540,860,360,'#2E3B5C');
 const o=eo(pr(t,B6+.3,tName));rr(300,900,480,300,12,P.brown);rr(300,900,480,40,6,'#6E3E22');at(300,900,1,-o*1.9,()=>rr(0,-30,480,34,8,'#A0663F'));
 const k=eo(pr(t,tName-.4,tName+.2));if(k>0)at(540,mix(960,700,k),mix(.4,1,k),-.03,()=>{rr(-300,-90,600,180,24,'#B7BEC4',P.ink,10);rr(-276,-66,552,132,16,P.ink);fitx('TRIUMPH',0,42,500,120,CREAM)});
 for(let i=0;i<8;i++){const a=i*Math.PI/4+t*1.5,r=mix(0,330,k);if(k>0)ci(540+r*Math.cos(a),700+r*.5*Math.sin(a),10,GOLD)}
 tag('SOMETHING ELSE',330,pop(t,B6+.1,.3),GOLD,P.ink,460);slam('THE NAME',540,1070,pr(t,tName,tName+.16),380,P.red,-.06)}]);
// 7 at first another firm kept making the old Bonneville
S.push([B7,B8,t=>{bg('#E4D6BA');rr(-200,300,W+400,40,0,P.brown);for(let i=0;i<5;i++)ln([[100+i*220,340],[100+i*220,420]],P.ink,4),ci(100+i*220,440,28,'#F6E7B8');
 rr(-200,1180,W+400,300,0,'#9C8B72');rr(80,700,280,200,8,'#6E3E22');for(let i=0;i<4;i++)rr(100+i*64,720,44,140,4,i%2?P.steel:'#B7BEC4');
 at(620,1180,.95,0,()=>big(0,'#2D5D8A'));at(950,1180,1,0,()=>person(t,'#2E6E5C',null,.4+.4*Math.abs(Math.sin(t*5))));
 for(let i=0;i<3;i++){const k=((t*.9+i/3)%1);g.globalAlpha=1-k;ci(880+i*20,880-k*160,10+k*20,'#F7F1E4');g.globalAlpha=1}
 tag('ANOTHER FIRM',330,pop(t,B7+.4,.3),P.ink,CREAM,440);if(t>tBonn-.15)tag('THE OLD BONNEVILLE',500,pop(t,tBonn-.15,.3),'#2D5D8A',CREAM,560,.02)}]);
// 8 meanwhile, a small team flies to Japan
S.push([B8,B9,t=>{sky('#8FC1D9',CREAM,t);ci(860,520,120,'#E14B32');
 const k=pr(t,B8,B9);g.save();g.setLineDash([30,26]);pa(`M-60 1200C300 1100 520 760 ${mix(-60,980,eo(k))} ${mix(1200,560,eo(k))}`,null,'rgba(29,35,48,.4)',8);g.restore();
 at(mix(-140,700,eo(k)),mix(1200,640,eo(k))+Math.sin(t*3)*10,1,-.35,()=>plane());
 [[230,1320],[380,1350],[530,1320]].forEach(([x,y],i)=>{const p=pop(t,B8+.2+i*.12,.3);if(p>0)at(x,y,p*.55,0,()=>person(t,i==1?P.red:SLATE,null,0))});
 tag('A SMALL TEAM',330,pop(t,B8+.05,.3),P.ink,CREAM,420);if(t>tJapan-.1)tag('TO JAPAN',480,pop(t,tJapan-.1,.3),P.red,CREAM,320,.02)}]);
// 9 to learn how the best factories worked: a humming production line
S.push([B9,B10,t=>{bg('#D9E2D0');rr(-200,300,W+400,60,0,SLATE);for(let i=0;i<4;i++){ln([[140+i*270,360],[140+i*270,500]],P.ink,4);rr(90+i*270,500,100,24,6,GOLD)}
 rr(-200,1060,W+400,60,0,P.ink);for(let i=0;i<20;i++){const x=((i*70-t*140)%1400+1400)%1400-160;ci(x,1090,18,P.steel)}
 for(let i=0;i<4;i++){const x=((i*360+t*140)%1440)-200;at(x,1060,.5,0,()=>big(0,[P.red,P.teal,GOLD,'#2D5D8A'][i]))}
 at(220,820,1,0,()=>gear(90,10,P.steel,t*1.5));at(370,740,1,0,()=>gear(60,8,'#B7BEC4',-t*2.25));at(860,800,1,0,()=>gear(80,10,P.teal,t*1.2));
 for(let i=0;i<3;i++)at(300+i*260,1640,.6,0,()=>person(t,'#2E6E5C','#F2F0EA',.3*Math.abs(Math.sin(t*4+i))));
 tag('HOW THE BEST FACTORIES WORKED',330,pop(t,B9+.1,.3),P.ink,CREAM,700)}]);
// 10 in another town, a brand-new factory rises
S.push([B10,B11,t=>{sky('#BFDCE0',CREAM,t);ground(1160,LAWN);const k=eo(pr(t,B10+.3,tNew+.9));
 g.save();g.beginPath();g.rect(-200,1160-mix(0,700,k),W+400,mix(0,700,k));g.clip();at(540,1160,1,0,()=>factory(880,380,'#E7E3D0','#2E7D84'));g.restore();
 if(k<1)at(540,1160,1,0,()=>scaffold(900,420));for(let i=0;i<5;i++){const p=((t*.7+i*.2)%1);g.globalAlpha=1-p;ci(150+i*190,1150-p*80,14+p*30,'#E9DCC0');g.globalAlpha=1}
 tag('ANOTHER TOWN',330,pop(t,B10+.05,.3),P.ink,CREAM,420);if(t>tNew-.15)tag('A BRAND-NEW FACTORY',500,pop(t,tNew-.15,.3),P.teal,CREAM,580,.02)}]);
// 11 at a motorcycle show in Cologne, the new bikes roll out
S.push([B11,B12,t=>{bg(PLUM);for(let i=0;i<3;i++){const x=240+i*300,a=Math.sin(t*1.5+i)*.25;g.save();g.translate(x,300);g.rotate(a);g.globalAlpha=.22;pa('M-30 0L30 0L200 1000L-200 1000Z',CREAM);g.globalAlpha=1;g.restore();rr(x-34,270,68,50,8,P.steel)}
 rr(-200,1180,W+400,300,0,'#2A1F35');pa('M60 1180L1020 1180L960 1100L120 1100Z','#5B4870');
 const k=eo(pr(t,tRoll-.3,tRoll+.8));[[220,P.red],[540,P.teal],[860,GOLD]].forEach(([x,c],i)=>{const p=cl(k*1.3-i*.15);if(p>0)at(mix(x-400,x,p),1110,.62,0,()=>big(t*p*6,c))});
 for(let i=0;i<14;i++){const x=40+i*76;ci(x,1300+(i%2)*30+Math.sin(t*8+i)*6,26,'#1A1426');ci(x,1240+(i%2)*30+Math.sin(t*8+i)*6,18,'#1A1426')}
 tag('A MOTORCYCLE SHOW',330,pop(t,B11+.05,.3),GOLD,P.ink,520);if(t>tCologne-.1)tag('COLOGNE',490,pop(t,tCologne-.1,.3),CREAM,P.ink,300,.02)}]);
// 12 seventeen years before the business broke even: pages fly, a balance levels
S.push([B12,B13,t=>{bg(CREAM);dots(0,200,1080,1500,'#EEDFC0',(x,y)=>.5*y+.2);
 for(let i=0;i<6;i++){const k=((t*1.3+i/6)%1);g.globalAlpha=1-k;at(mix(300,-100,k)+i*30,mix(800,300,k),.7,mix(0,-1.2,k),()=>{rr(-110,-130,220,260,8,'#F2F0EA',P.ink,4);rr(-110,-130,220,50,8,P.red)});g.globalAlpha=1}
 const ev=eo(pr(t,tEven-.2,tEven+.5)),tilt=mix(.32,0,ev)+Math.sin(t*3)*.015*(1-ev);
 at(700,1160,1,0,()=>{rr(-20,-420,40,420,6,P.ink);pa('M-110 0L110 0L60 -40L-60 -40Z',P.ink);at(0,-420,1,tilt,()=>{ln([[-260,0],[260,0]],P.brown,16);ln([[-240,0],[-240,120]],P.ink,4);ln([[240,0],[240,120]],P.ink,4);
  at(-240,120,1,-tilt,()=>pa('M-90 0L90 0C80 40 -80 40 -90 0Z',GOLD));at(240,120,1,-tilt,()=>{pa('M-90 0L90 0C80 40 -80 40 -90 0Z',GOLD);for(let j=0;j<Math.round(mix(1,4,ev));j++)rr(-40,-22-j*24,80,20,6,'#C9A227')})});ci(0,-420,22,P.red)});
 const s=pop(t,tSev-.1,.3);if(s>0)at(260,980,s,-.05,()=>{rr(-200,-110,400,200,18,P.red);fitx('17 YEARS',0,40,340,120,CREAM)});
 if(t>tEven-.2)tag('BROKE EVEN',330,pop(t,tEven-.2,.3),P.teal,CREAM,420,.02)}]);
// 13 and the old factory? knocked down
S.push([B13,B14,t=>{bg('#8A8F9C');ground(1150,'#5A5E52');const kd=pr(t,tKnock+.05,tKnock+.8);
 g.save();g.beginPath();g.rect(-200,1150-mix(800,0,eo(kd)),W+400,mix(800,0,eo(kd)));g.clip();at(600,1150,1,0,()=>factory(700,380,BRICK,SLATE));g.restore();
 for(let i=0;i<9;i++)if(kd>0)at(320+i*72,1150,1,0,()=>pa(`M-50 0L${-20+i%3*8} ${-mix(10,60+(i%4)*30,kd)}L50 0Z`,i%2?BRICK:BRICK2));
 const a=t<tKnock+.1?mix(.7,-.42,io(pr(t,B13,tKnock+.1))):-.42+.12*Math.sin((t-tKnock)*5)*Math.exp(-(t-tKnock)*2);
 ln([[-200,300],[120,300]],GOLD,26);at(60,300,1,a,()=>{ln([[0,0],[0,620]],P.ink,8);ci(0,680,80,P.ink);ci(-22,658,16,'#4B5568')});rr(-40,260,200,60,8,GOLD);
 if(kd>0&&kd<1)smoke(600,1150,t,'rgba(200,190,170,.8)',8,2,2);
 tag('THE OLD FACTORY?',330,pop(t,B13+.05,.3),P.ink,CREAM,480);slam('KNOCKED DOWN',540,520,pr(t,tKnock+.05,tKnock+.2),520,P.red,-.08)}]);
// 14 the land was cleared... for housing
S.push([B14,B15,t=>{sky('#BFDCE0',CREAM,t);ground(1120,SAGE);const c=eo(pr(t,B14,tHousing));rr(-200,1120,W+400,300,0,lerpC('#5A5E52',MUD,c));
 for(let i=0;i<7;i++){const x=mix(200+i*90,-300-i*60,c);pa(`M${x-40} 1120L${x} 1080L${x+40} 1120Z`,BRICK2)}
 at(mix(300,1300,c),1120,.55,0,()=>{rr(-140,-160,220,110,10,GOLD);wheel(-90,-50,50,t*6,14);wheel(40,-50,50,t*6,14);rr(80,-120,120,30,6,P.ink)});
 for(let i=0;i<4;i++)at(170+i*250,1120,.9,0,()=>house(200,240,[BRICK,'#E9DCC0','#E7C27A','#D9E2D0'][i],SLATE,pr(t,tHousing-.2+i*.25,tHousing+.8+i*.25)));
 tag('THE LAND WAS CLEARED',330,pop(t,B14+.05,.3),P.ink,CREAM,560);if(t>tHousing-.15)tag('FOR HOUSING',500,pop(t,tHousing-.15,.3),P.red,CREAM,400,.02)}]);
// 15 echo: a motorcycle rides past a finished row of houses at dusk
S.push([B15,END+.1,t=>{sky(DUSK,'#F3C29B',t);rays(540,700,'#EFB07E',t*.05,18);
 [[150,980,230,260,'#E9DCC0'],[420,980,230,300,BRICK],[690,980,230,260,'#E7C27A'],[960,980,230,290,'#D9E2D0']].forEach(([x,y,w,h,c])=>at(x,y,1,0,()=>{house(w,h,c,PLUM,1);ci(-w*.21,-h*.66,8+Math.sin(t*2+x)*2,'#F6E7B8')}));
 street(1010,t,500);at(mix(-300,700,eo(pr(t,B15,END))),1180+Math.sin(t*14)*3,.95,0,()=>big(t*20,P.red));
 tag('A HOUSE BUILDER SAVED TRIUMPH',330,pop(t,B15+.05,.3),P.ink,GOLD,700);if(t>tOld-.1)tag('ITS OLD HOME MADE WAY',500,pop(t,tOld-.1,.3),P.red,CREAM,600,.02);
 if(t>tWay)tag('FOR HOUSES',660,pop(t,tWay+.2,.3),CREAM,P.ink,360,-.02)}]);
