// Ilustrasi vektor pekerjaan umum (dipakai bila belum ada foto). Kanvas 1080x1350, tanpa klaim lokasi nyata.
const N='#12345B', ND='#0B2341', B='#155AA8', B2='#3F7DC0', B3='#8DB3DA', B4='#C9DCEE', L='#F3F5F7', G='#D9AF45', Y='#7C8795';
let n=0;
const rng=s=>()=>((s=Math.imul(s^s>>>15,1|s))^(s+=Math.imul(s^s>>>7,61|s)),((s^s>>>14)>>>0)/4294967296);
const r1=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const pg=(p,f,o='')=>`<polygon points="${p}" fill="${f}" ${o}/>`;
const ph=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const ln=(x1,y1,x2,y2,c,w,o='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${o}/>`;
const sky=(a,b,c,h=1350)=>{const i='g'+(++n);return `<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>`+r1(0,0,1080,h,`url(#${i})`)};
const bukit=(y,a,f,s=1)=>{let d=`M0 1350 L0 ${y}`;for(let x=0;x<=1080;x+=20)d+=` L${x} ${(y-a*(.6*Math.sin(x/170*s+s*2)+.4*Math.sin(x/71*s+s))).toFixed(1)}`;return ph(d+' L1080 1350 Z',f)};
const pohon=(x,y,k,f)=>r1(x-3*k,y-40*k,6*k,42*k,f)+`<ellipse cx="${x}" cy="${y-70*k}" rx="${30*k}" ry="${42*k}" fill="${f}"/>`;
const gedungBaris=(y,s,f,win,hmin,hmax,wmin=60,wmax=120)=>{const r=rng(s);let o='',x=-20;while(x<1090){const w=wmin+r()*(wmax-wmin),h=hmin+r()*(hmax-hmin);o+=r1(x.toFixed(0),(y-h).toFixed(0),w.toFixed(0),(h+4).toFixed(0),f);
  if(win)for(let j=y-h+18;j<y-24;j+=26)for(let i=x+12;i<x+w-16;i+=20)if(r()>.42)o+=r1(i.toFixed(0),j.toFixed(0),9,13,win,`opacity="${(.35+r()*.5).toFixed(2)}"`);
  x+=w+(r()>.6?14*r():0)}return o};
const wrap=s=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" preserveAspectRatio="xMidYMid slice">${s}</svg>`;

export const ekskavator=()=>{let s='';
  const K='#E0B23A',KD='#B98E25';
  s+=pg('430,850 505,790 700,480 660,440 610,455',K)+pg('610,455 660,440 700,480 640,520',KD)+pg('655,450 700,470 850,770 800,800',K)+ln(520,800,650,560,'#DDE4EB',13)+ln(665,520,790,690,'#DDE4EB',11);
  s+=ph('M790 770 L862 752 L905 850 Q880 925 795 905 L770 860 Z',ND)+pg('770,860 760,886 782,884',ND)+pg('795,905 780,925 806,914',ND);
  s+=ph('M130 800 L330 790 L330 650 Q332 632 350 632 L455 632 L505 770 L505 935 L130 935 Q112 935 112 915 L112 822 Q112 800 130 800Z',K)+ph('M352 656 L440 656 L480 778 L352 778Z','#CFE2F3')+r1(130,840,190,12,KD)+r1(130,866,190,12,KD)+r1(130,892,190,12,KD)+r1(345,632,8,300,KD);
  s+=r1(200,935,190,30,ND)+`<rect x="80" y="958" width="450" height="116" rx="58" fill="${ND}"/><rect x="104" y="980" width="402" height="72" rx="36" fill="#49586A"/>`;
  for(const x of[142,204,266,328,390,466])s+=`<circle cx="${x}" cy="1016" r="24" fill="${ND}"/><circle cx="${x}" cy="1016" r="9" fill="${Y}"/>`;
  return s};
// titik fokus vertikal tiap ilustrasi saat dipotong melebar
export const FOKUS={jembatan:.5,jalan:.66,drainase:.6,sda:.7,gedung:.42,kota:.6,lapangan:.56,rapat:.46,bersih:.68,sosok:.56,kosong:.5};
export const ilustrasi={
 kosong(){return wrap(r1(0,0,1080,1350,'#C3CFDB')+`<g fill="none" stroke="#8496A9" stroke-width="10" stroke-linejoin="round"><rect x="420" y="590" width="240" height="170" rx="16"/><path d="M432 740 L510 660 L560 710 L600 676 L648 730"/><circle cx="596" cy="638" r="16"/></g>`)},
 jembatan(){ let s=sky(N,'#3B77B6','#E7D9AE',900)+`<circle cx="790" cy="640" r="74" fill="#F6E7BA"/>`;
  s+=bukit(800,46,'#5E8DBE',1)+bukit(842,30,'#34669F',1.6);
  s+=r1(0,870,1080,480,'#1D5795');const r=rng(9);
  for(let i=0;i<64;i++){const y=885+i*7.2,w=40+r()*210*(.4+i/64);s+=r1((r()*1180-100).toFixed(0),y.toFixed(0),w.toFixed(0),2+i/22,i%3?B2:'#F0DFAE',`opacity="${(.18+r()*.3).toFixed(2)}" rx="2"`)}
  const deck=x=>790-34*Math.cos((x-540)/620); let d='M-10 '+deck(-10);for(let x=0;x<=1090;x+=10)d+=` L${x} ${deck(x).toFixed(1)}`;
  for(const px of[330,820]){const top=330;
   for(let k=1;k<=11;k++){const dx=k*22.5;for(const sg of[-1,1]){const x=px+sg*dx;s+=ln(px,top+18+k*13,x,deck(x).toFixed(1),'#F3F5F7',2.6,'opacity=".85"')}}
   s+=pg(`${px-9},${top} ${px+9},${top} ${px+16},790 ${px+40},960 ${px+14},960 ${px},800 ${px-14},960 ${px-40},960 ${px-16},790`,ND)+r1(px-62,950,124,30,ND)+r1(px-14,top-16,28,16,G)
   s+=r1(px-50,980,100,200,ND,'opacity=".28"')}
  s+=`<path d="${d}" fill="none" stroke="${ND}" stroke-width="24"/><path d="${d}" fill="none" stroke="${G}" stroke-width="4" transform="translate(0,-15)"/>`;
  for(const x of[60,575,1040])s+=r1(x-10,790,20,190,ND);
  return wrap(s)},
 jalan(){ let s=sky(B,'#7FB0DC','#F2E6C4',760)+`<circle cx="300" cy="560" r="62" fill="#FBF1D2"/>`;
  s+=bukit(690,60,'#86AFD6',1)+bukit(735,44,'#4C82B9',1.5)+gedungBaris(752,5,'#2B5F9A',null,20,96,34,70)+r1(0,745,1080,605,'#24548C');
  s+=ph('M0 860 L520 752 L600 752 L1080 900 L1080 1350 L0 1350Z','#1C4778');
  s+=pg('540,748 582,748 1230,1350 -170,1350','#2A3542')+pg('540,748 543,748 -80,1350 -170,1350',L)+pg('579,748 582,748 1230,1350 1140,1350',L);
  for(let i=0;i<7;i++){const a=Math.pow(i/7+.05,1.9),b=Math.pow((i+.55)/7+.05,1.9),y=t=>748+t*640,w=t=>.8+t*17,x=t=>561-t*31;s+=pg(`${x(a)-w(a)},${y(a)} ${x(a)+w(a)},${y(a)} ${x(b)+w(b)},${y(b)} ${x(b)-w(b)},${y(b)}`,G)}
  for(const t of[.07,.16,.32,.62]){const y=748+t*560,xr=590+t*690,xl=532-t*720,h=130+t*720,w=3+t*13;
   s+=r1(xr,y-h,w,h,ND)+pg(`${xr+w},${y-h} ${xr-h*.24},${y-h-h*.05} ${xr-h*.24},${y-h-h*.05+w*.8} ${xr+w},${y-h+w}`,ND)+r1(xr-h*.3,y-h-h*.055,h*.1,w*1.1,G);
   s+=pohon(xl-40*t,y+6,.6+t*3.2,t>.3?ND:'#16406F')}
  return wrap(s)},
 drainase(){ let s=sky('#2B6CB2','#93BCE0','#EAF1F7',640)+gedungBaris(610,14,'#5C8FC3','#EAF1F7',90,250,80,150)+gedungBaris(618,31,'#2F659F','#F2DFA8',50,150,90,170);
  s+=r1(0,606,1080,744,'#8C99A8');
  s+=pg('500,612 0,900 0,1350 250,1350 520,640','#C6D0DA')+pg('580,612 1080,900 1080,1350 830,1350 560,640','#A9B6C3');
  s+=pg('500,606 520,606 330,1350 -330,1350 -330,1090',L)+pg('580,606 560,606 750,1350 1410,1350 1410,1090','#DDE4EB');
  s+=pg('512,612 568,612 800,1350 280,1350','#647384')+pg('526,650 554,650 700,1350 380,1350',B);
  for(let i=0;i<9;i++){const t=Math.pow((i+1)/9,2),y=640+t*690;s+=ln(516-t*200,y,528-t*140,y,'#49586A',1+t*4)+ln(564+t*200,y,552+t*140,y,'#49586A',1+t*4);
   s+=ln(500-t*560,612+t*400,512-t*225,y,'#B4C0CC',1+t*3)+ln(580+t*560,612+t*400,568+t*225,y,'#B4C0CC',1+t*3)}
  const r=rng(4);for(let i=0;i<34;i++){const t=Math.pow(i/34,1.5),y=665+t*670,h=14+t*130,w=(6+r()*60)*(.15+t);s+=r1((540-h+r()*(2*h-w)).toFixed(1),y.toFixed(1),w.toFixed(1),(1.5+t*5).toFixed(1),i%4?B3:L,'opacity=".6" rx="2"')}
  for(const[t,sg]of[[.1,-1],[.28,-1],[.62,-1],[.1,1],[.28,1],[.62,1]])s+=pohon(540+sg*(70+t*560),612+t*270,.55+t*3,t>.4?N:'#22558E');
  return wrap(s)},
 sda(){ let s=sky(B,'#8DB8DF','#F4EACB',700)+`<circle cx="760" cy="430" r="70" fill="#FCF3D6"/>`+bukit(600,80,'#8FB6DB',1)+bukit(660,60,'#5A8EC3',1.7)+bukit(715,34,'#2F68A4',2.4);
  s+=r1(0,740,1080,150,'#2467AE');const r=rng(7);for(let i=0;i<34;i++)s+=r1((r()*1100-60).toFixed(0),(746+r()*140).toFixed(0),(30+r()*140).toFixed(0),3,i%3?B3:'#FCF3D6','opacity=".5" rx="1.5"');
  for(let x=20;x<1080;x+=74)if(x<200||x>860)s+=pohon(x,748,.75,'#1B4C82');
  s+=r1(0,884,1080,34,L)+r1(0,918,1080,432,'#B9C5D1');
  for(let k=0;k<6;k++){const x=150+k*140;s+=r1(x,918,80,432,'#2F74BC');for(let j=0;j<9;j++)s+=r1((x+4+r()*70).toFixed(0),(925+r()*300).toFixed(0),3,(60+r()*110).toFixed(0),'#DCE9F5','opacity=".7" rx="1.5"');s+=r1(x-34,842,14,508,'#8493A3')+r1(x-42,836,30,508,'#D5DDE5')+r1(x+4,850,72,34,N)+r1(x+36,806,8,44,ND)}
  s+=r1(108+840-0,836,30,508,'#D5DDE5')+r1(90,790,900,18,ND)+r1(90,782,900,8,G);
  s+=r1(0,1250,1080,100,'#1D5795');for(let i=0;i<46;i++)s+=`<ellipse cx="${(r()*1080).toFixed(0)}" cy="${(1246+r()*70).toFixed(0)}" rx="${(20+r()*50).toFixed(0)}" ry="7" fill="${i%2?'#DCE9F5':B3}" opacity=".55"/>`;
  return wrap(s)},
 gedung(){ let s=sky('#1C62B1','#8AB6DF','#EFF4F8')+gedungBaris(1180,21,'#6E9DCC',null,180,420,90,150);
  const X=560,top=230,bot=1190;
  s+=pg(`${X},${top} 170,${top+130} 170,${bot-24} ${X},${bot+30}`,L)+pg(`${X},${top} 900,${top+150} 900,${bot-30} ${X},${bot+30}`,'#AFC1D3');
  const f=(x2,y2t,y2b,cols,gl,al)=>{for(let j=0;j<13;j++)for(let i=0;i<cols;i++){const u=t=>X+(x2-X)*t,yt=(t,v)=>{const a=top+(y2t-top)*t,b=bot+30+(y2b-bot-30)*t;return a+(b-a)*v};const a=.045+i*.93/cols,b=a+.72/cols,c=.045+j*.066,e=c+.043;s+=pg(`${u(a).toFixed(1)},${yt(a,c).toFixed(1)} ${u(b).toFixed(1)},${yt(b,c).toFixed(1)} ${u(b).toFixed(1)},${yt(b,e).toFixed(1)} ${u(a).toFixed(1)},${yt(a,e).toFixed(1)}`,(i*7+j*5)%11==0?G:(i+j)%4==0?al:gl)}};
  f(170,top+130,bot-24,6,B,B2);f(900,top+150,bot-30,5,N,'#24548C');
  s+=pg(`${X},${top} 170,${top+130} 170,${top+116} ${X},${top-18}`,N)+pg(`${X},${top} 900,${top+150} 900,${top+136} ${X},${top-18}`,ND);
  s+=r1(0,1180,1080,170,'#24548C')+pg('0,1230 560,1262 1080,1222 1080,1350 0,1350','#DDE4EB')+pg('0,1290 1080,1290 1080,1350 0,1350','#2A3542');
  for(let x=30;x<1080;x+=150)s+=r1(x,1316,80,7,L);
  for(const x of[60,130,940,1010])s+=pohon(x,1240,1.5,N);
  return wrap(s)},
 kota(){ let s=sky(N,'#2F6DB0','#EBD9A6',820)+`<circle cx="700" cy="610" r="96" fill="#F7E8BC"/>`+bukit(740,50,'#6F9BC8',1.2)+gedungBaris(840,11,'#3F79B7',null,90,310,56,110)+gedungBaris(870,3,'#1F538F','#F3DFA4',70,240,70,130)+gedungBaris(900,17,N,'#D9AF45',30,130,80,150);
  s+=r1(0,896,1080,454,'#174A82');const r=rng(3);for(let i=0;i<80;i++){const y=906+i*5.6;s+=r1((r()*1200-120).toFixed(0),y.toFixed(0),(30+r()*190).toFixed(0),2+i/26,i%4?B2:'#F0DFAE',`opacity="${(.2+r()*.35).toFixed(2)}" rx="2"`)}
  return wrap(s)},
 lapangan(){ let s=sky('#1F66B4','#9CC2E3','#F6EBCB',980)+`<circle cx="830" cy="470" r="90" fill="#FCF3D6"/>`+bukit(880,40,'#8FB6DB',1.3)+gedungBaris(930,8,'#6394C6',null,40,170,60,120)+bukit(960,26,'#3C76B4',2);
  s+=ph('M0 1010 L300 985 L700 1000 L1080 975 L1080 1350 L0 1350Z','#B99A5B')+ph('M0 1090 Q300 1050 620 1085 T1080 1070 L1080 1350 L0 1350Z','#8E7647');
  s+=ph('M700 1090 Q770 950 880 925 Q990 950 1080 1060 L1080 1110 L700 1110Z','#A5884F');
  s+=ekskavator();
  for(const[x,k]of[[640,1],[960,1.35]])s+=pg(`${x-34*k},1180 ${x+34*k},1180 ${x+7*k},${1180-104*k} ${x-7*k},${1180-104*k}`,'#E8743B')+pg(`${x-24*k},${1180-34*k} ${x+24*k},${1180-34*k} ${x+17*k},${1180-60*k} ${x-17*k},${1180-60*k}`,L)+r1(x-48*k,1176,96*k,12*k,'#A94D20');
  return wrap(s)},
 rapat(){ let s=r1(0,0,1080,1350,'#DCE6F0')+r1(0,0,1080,150,'#C3D3E3');
  for(let x=40;x<1080;x+=260)s+=r1(x,60,170,16,L);
  s+=r1(230,250,620,380,N)+r1(248,268,584,344,L);
  s+=r1(290,310,220,18,B)+r1(290,346,160,10,B3)+r1(290,368,190,10,B3);
  [60,110,150,210].forEach((h,i)=>s+=r1(560+i*58,570-h,38,h,i==3?G:B));s+=ln(290,572,790,572,Y,3);
  s+=r1(0,760,1080,590,'#A9BDD1');
  const org=(x,y,k,c,h='#E3B48E')=>`<g transform="translate(${x},${y}) scale(${k})"><path d="M-74 150 Q-78 40 -30 26 L30 26 Q78 40 74 150Z" fill="${c}"/><rect x="-15" y="-4" width="30" height="36" fill="#CF9C75"/><ellipse cx="0" cy="-34" rx="35" ry="42" fill="${h}"/><path d="M-37 -36 Q-40 -84 0 -84 Q40 -84 37 -36 Q28 -60 0 -60 Q-28 -60 -37 -36Z" fill="${ND}"/><path d="M-12 27 L0 46 L12 27Z" fill="${L}"/></g>`;
  s+=org(150,720,1,B)+org(350,712,.96,'#B9A16A')+org(730,712,.96,'#B9A16A')+org(930,720,1,B)+org(540,706,.96,N);
  s+=pg('190,840 890,840 1180,1250 -100,1250','#F7F9FB')+pg('-100,1250 1180,1250 1180,1310 -100,1310','#8397AC');
  for(const[x,y,k]of[[250,880,1],[470,872,1],[720,880,1],[120,1040,1.5],[430,1040,1.5],[790,1040,1.5]])s+=pg(`${x},${y} ${x+90*k},${y} ${x+96*k},${y+58*k} ${x-10*k},${y+58*k}`,'#CBD8E5')+pg(`${x+12*k},${y+12*k} ${x+70*k},${y+12*k} ${x+71*k},${y+17*k} ${x+10*k},${y+17*k}`,Y)+pg(`${x+10*k},${y+26*k} ${x+60*k},${y+26*k} ${x+60*k},${y+31*k} ${x+9*k},${y+31*k}`,Y);
  return wrap(s)},
 bersih(){ let s=sky('#2F74BC','#A9CBE6','#F1F6FA',800)+bukit(700,50,'#8FB6DB',1.4)+gedungBaris(770,23,'#6C9CCB','#EAF1F7',60,220,80,140);
  s+=r1(0,764,1080,586,'#5F8F6B');for(let i=0;i<7;i++)s+=pohon(70+i*158,800+(i%2)*14,1.7+((i*3)%4)*.22,i%2?'#2E6A4C':'#3C7D5A');
  s+=ph('M0 900 Q400 860 1080 900 L1080 1350 L0 1350Z','#79A97F')+pg('430,880 650,880 1010,1350 70,1350','#DDE4EB')+pg('480,880 600,880 850,1350 230,1350','#8797A8')+pg('500,900 580,900 770,1350 310,1350','#2F74BC');
  const r=rng(6);for(let i=0;i<26;i++){const t=i/26,y=910+t*430,h=30+t*170,w=(20+r()*70)*(.4+t);s+=r1((540-h+r()*(2*h-w)).toFixed(0),y.toFixed(0),w.toFixed(0),2+t*4,'#DCE9F5','opacity=".6" rx="2"')}
  for(const[x,c]of[[830,B],[935,G]])s+=ph(`M${x} 1010 h86 l-9 150 h-68Z`,c)+r1(x-8,992,102,20,ND,'rx="6"')+r1(x+26,980,34,14,ND,'rx="5"');
  return wrap(s)},
 sosok(){ return wrap(sky(B,'#5E93C9','#C9DCEE')+gedungBaris(1200,21,'#7FA9D3',null,250,560,110,190)+`<g transform="translate(540,1350)"><path d="M-400 0 Q-410 -330 -170 -385 L170 -385 Q410 -330 400 0Z" fill="${N}"/><path d="M-80 -390 L0 -290 L80 -390Z" fill="${L}"/><rect x="-70" y="-500" width="140" height="130" fill="#9FB4CA"/><ellipse cx="0" cy="-600" rx="135" ry="165" fill="#B9CADB"/></g>`)},
};
