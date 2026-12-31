import {natal} from './natal.mjs';
import {aturMode,ambilTanda,W,M,NADA,T,J,R,Tumpuk,V,Gradasi,Foto,profil,Kop,Pendukung,KopRingkas,KanalBaris,Kaki,Ket,Label,Skala,halaman} from './komponen.mjs';
const L=1080-2*M;
const bg=(H,c)=>R(0,0,1080,H,c);
const GELAP='#081C35';
// ornamen ucapan: bintang (Natal) atau bulan (Idulfitri, Ramadan); kosongkan untuk hari besar lain
const hias=(d,x,y)=>d.ornamen==='bintang'?V(x-110,y-150,220,440,`<path d="M110 0 L120 135 L160 100 L128 141 L220 150 L128 159 L160 200 L120 165 L110 440 L100 165 L60 200 L92 159 L0 150 L92 141 L60 100 L100 135Z" fill="#F7E3A4"/>`,'ornamen'):d.ornamen==='bulan'?V(x-90,y-90,180,180,`<path d="M120 8 A84 84 0 1 0 172 112 A68 68 0 1 1 120 8Z" fill="#F2CF72"/>`,'ornamen'):'';

// Ucapan lapis: latar salju + empat sudut cemara + pohon + teks tengah. Lapisan terpisah agar bisa digeser di PPTX/Canva.
const LAPIS={pohon:[710,955],ka:[630,305],kn:[305,812],ba:[300,815],bn:[630,310]};
const lapis=(d,H,f,{a,b=1,dasar,py,ph,bawah=true})=>{const g=(n,x,y,k)=>Foto(x,y,Math.round(LAPIS[n][0]*k),Math.round(LAPIS[n][1]*k),{foto:`${d.lapis}/${n}.png`}).replace('data-nama="foto"',`data-nama="${n}"`),w=(n,k)=>Math.round(LAPIS[n][0]*k),t=(n,k)=>Math.round(LAPIS[n][1]*k),kp=ph/955;
 return Foto(0,0,1080,H,{foto:`${d.lapis}/salju-${f}.png`})+g('ka',0,0,a)+g('kn',1080-w('kn',a),0,a)+(bawah?g('ba',0,dasar-t('ba',b),b)+g('bn',1080-w('bn',b),dasar+44-t('bn',b),b):'')+g('pohon',Math.round(540-355*kp),py,kp)};
const kopTengah=(y,k)=>Kop('putih',{x:Math.round((1080-508*k)/2),y,k});

// Tahun baru: lapisan foto terpisah (latar, jalan cahaya, angka-jendela, pekerja) supaya tetap bisa digeser di Canva
const lapisTB=(d,H,f,{ay,ah,jy,px,pw,pb})=>{const g=(n,x,y,w,h,b)=>Foto(x,y,w,h,{foto:`${d.lapis}/${b}`}).replace('data-nama="foto"',`data-nama="${n}"`),ph=Math.round(pw*TBP);
 return Foto(0,0,1080,H,{foto:`${d.lapis}/latar-${f}.jpg`})+g('jalan',0,jy,1080,H-jy,`jalan-${f}.png`)+g('angka-2027',0,ay,1080,ah,`angka-${f}.png`)+g('pekerja',px,pb-ph,pw,ph,'pekerja.png')};
const TBP=1.3367;
// Kaki minimalis: tanpa pita dan garis; gambar memudar halus ke navy, identitas duduk langsung di atasnya
const kakiPudar=(H,y0,y1,yl,o=1)=>Gradasi(0,y0,1080,y1-y0,W.navy,0,o)+R(0,y1,1080,H-y1,W.navy,{o})+KanalBaris(yl);
// kata berblok emas di akhir kalimat; dx = lebar kalimat sebelum kata
const katakunci=(x,y,s,a,b,dx,w)=>Tumpuk(x,y,dx+20,[T(a,{s,w:500,c:'#fff',lh:1.3,f:'pjs'})])+R(x+dx,y-6,w,s*1.3+12,'#F2CF72',{r:8})+Tumpuk(x+dx,y,w,[T(b,{s,w:800,c:W.navy,lh:1.3,a:'center'})]);

// ================= FEED 1080x1350 =================
const F=1350;
const feed={
 // A. Editorial Government — judul besar di atas, foto berprofil saluran di bawah
 editorial(d){const n=NADA[d.nada||'terang'];
  return bg(F,n.latar)+Foto(0,690,1080,516,d.gambar)+Kop(d.nada||'terang')
   +Tumpuk(M,232,L,[Label(d.label,n),J(d.judul,86,n.judul,{maks:280}),T(d.sub,{s:30,c:n.teks,lh:1.45,mt:18,lebar:880}),Ket(d,n)])+Kaki(F)},
 // B. Modern Corporate — panel warna kiri, foto kanan setinggi kanvas
 korporat(d){const na=d.nada||'navy',n=NADA[na];
  return bg(F,n.latar)+Foto(560,0,520,F,d.gambar,{klip:'polygon(0 0,100% 0,100% 100%,0 100%,0 860px,44px 816px,44px 330px,0 286px)',tanda:false})
   +V(560,0,48,F,`<path d="M2 0 V286 L46 330 V816 L2 860 V1350" fill="none" stroke="${W.emas}" stroke-width="4"/>`,'garis')
   +R(0,0,560,230,n.latar)+Kop(na,{k:.92})
   +Tumpuk(M,300,488,[Label(d.label,n),J(d.judul,66,n.judul,{maks:360}),T(d.sub,{s:27,c:n.teks,lh:1.45,mt:22}),
     ...(d.poin||[]).map((p,i)=>T(p,{s:26,w:600,c:n.judul,lh:1.35,mt:i?12:28})),Ket({tanggal:d.tanggal},n),Ket({tanggal:d.lokasi},n).replace('margin-top:16px','margin-top:2px')])+Kaki(F,{warna:na==='navy'?W.biru:W.navy})},
 // C. Cinematic Infrastructure — gambar penuh, teks di atas gradasi bawah
 sinematik(d){const n=NADA.navy;
  return Foto(0,0,1080,F,d.gambar)+Gradasi(0,0,1080,340,GELAP,.82,0)+Gradasi(0,440,1080,400,GELAP,0,.93)+R(0,840,1080,510,GELAP,{o:.93})+Kop('navy')
   +Tumpuk(M,1140,L,[Label(d.label,n),J(d.judul,84,'#fff',{maks:275}),T(d.sub,{s:29,c:n.teks,lh:1.42,mt:20,lebar:880}),Ket(d,n)],{bawah:1})
   +R(M,1182,L,2,'#fff',{o:.25})+Kaki(F,{polos:true})},
 // D. Minimalist Information — ruang kosong, daftar data resmi
 minimal(d){const na=d.nada||'putih',n=NADA[na];let y=0;
  const baris=(d.data||[]);const h=Math.min(112,440/Math.max(1,baris.length)),y0=1130-h*baris.length;
  return bg(F,n.latar)+Kop(na)+Tumpuk(M,262,L,[Label(d.label,n),J(d.judul,82,n.judul,{maks:270}),T(d.sub,{s:30,c:n.teks,lh:1.5,mt:24,lebar:820})])
   +baris.map(([a,b],i)=>R(M,y0+i*h,L,2,n.garis)+Tumpuk(M,y0+i*h+h/2-21,290,[T(a,{s:26,w:500,c:n.redup,lh:1.6,f:'inter'})])+Tumpuk(370,y0+i*h+h/2-23,646,[T(b,{s:30,w:700,c:n.judul,lh:1.5})])).join('')+Kaki(F)},
 // E. Bold Typography — pernyataan memenuhi kanvas
 tebal(d){const na=d.nada||'biru',n=NADA[na];
  return bg(F,n.latar)+(d.gambar?Foto(0,760,1080,446,d.gambar,{klip:'polygon(0 44px,284px 44px,328px 0,100% 0,100% 100%,0 100%)'}):'')+Kop(na)
   +Tumpuk(M,d.gambar?226:250,L,[Label(d.label,n),J(d.judul,d.ukuran||132,n.judul,{maks:d.gambar?400:620,hl:n.aksen,lh:1,ls:-.026}),T(d.sub,{s:32,c:n.teks,lh:1.45,mt:28,lebar:820})])
   +Kaki(F,{warna:na==='navy'?W.biru:W.navy})},
 // F. Professional Photo Documentation — mosaik foto + keterangan
 dokumentasi(d){const n=NADA[d.nada||'terang'],g=d.galeri;
  return bg(F,n.latar)+(g.length>2?Foto(0,212,712,520,g[0],{tanda:1})+Foto(724,212,356,254,g[1])+Foto(724,478,356,254,g[2]):Foto(0,212,1080,350,g[0],{tanda:1,})+Foto(0,574,1080,158,g[1]))
   +Kop(d.nada||'terang')+Tumpuk(M,778,L,[Label(d.label,n,{mb:12}),J(d.judul,64,n.judul,{maks:204}),T(d.sub,{s:28,c:n.teks,lh:1.45,mt:14}),Ket(d,n)])+Kaki(F)},
 // G1. Infografis progres — angka besar + skala ukur
 progres(d){const na='navy',n=NADA[na];
  return bg(F,n.latar)+Foto(0,212,1080,420,d.gambar,{klip:profil(1080,420)})+Kop('navy')
   
   +Tumpuk(M,664,500,[Label(d.label,n),J(d.judul,58,'#fff',{maks:190}),T(d.sub,{s:26,c:n.teks,lh:1.42,mt:12}),Ket(d,n)])
   +Tumpuk(580,650,436,[J(d.angka+'%',170,W.emas,{a:'right',lh:1,maks:172}),T('realisasi fisik',{s:26,w:500,c:n.teks,a:'right',f:'inter',lh:1.3})])
   +V(M,1010,L,62,Skala(L,62,(+d.angka||0)/100,'#4B698B',W.emas),'skala')
   +[0,20,40,60,80,100].map((v,i)=>Tumpuk(M+i*(L-3)/5-(i==0?0:i==5?80:40),1082,80,[T(v+'%',{s:22,w:500,c:n.redup,a:i==0?'left':i==5?'right':'center',f:'inter'})])).join('')
   +Kaki(F,{warna:W.biru})},
 // G2. Infografis batang
 grafik(d){const n=NADA.putih,mx=Math.max(...d.batang.map(b=>b[1])),h=88,y0=1128-h*d.batang.length;
  return bg(F,n.latar)+Kop('putih')+Tumpuk(M,232,L,[Label(d.label,n),J(d.judul,72,n.judul,{maks:240}),T(d.sub,{s:28,c:n.teks,lh:1.45,mt:18,lebar:860}),Ket(d,n)])
   +d.batang.map(([a,v],i)=>{const w=Math.max(8,500*v/mx),y=y0+i*h;return Tumpuk(M,y+14,300,[T(a,{s:27,w:600,c:n.judul,lh:1.4})])+R(376,y+10,500,50,'#E6EBF0')+R(376,y+10,w,50,v===mx?W.navy:W.biru)+Tumpuk(890,y+8,126,[T(v+(d.satuan||''),{s:36,w:800,c:n.judul,lh:1.45,a:'right'})])}).join('')
   +Kaki(F)},
 // G3. Angka capaian
 capaian(d){const n=NADA.biru;const y0=600,h=176;
  return bg(F,n.latar)+Kop('biru')+Tumpuk(M,226,L,[Label(d.label,n),J(d.judul,80,'#fff',{maks:260}),T(d.sub,{s:28,c:n.teks,lh:1.45,mt:18,lebar:860})])
   +d.angka.map(([v,u,k],i)=>R(M,y0+i*h,L,2,n.garis)+Tumpuk(M,y0+i*h+28,430,[J(v,112,n.aksen,{lh:1.05,maks:124})])+Tumpuk(510,y0+i*h+42,506,[T(u,{s:32,w:700,c:'#fff',lh:1.3}),T(k,{s:25,c:n.teks,lh:1.4,mt:4})])).join('')+Kaki(F)},
 // G4. Langkah / program bernomor
 langkah(d){const na=d.nada||'terang',n=NADA[na],k=d.langkah.length,h=Math.min(150,600/k),y0=1140-h*k;
  return bg(F,n.latar)+Kop(na)+Tumpuk(M,226,L,[Label(d.label,n),J(d.judul,74,n.judul,{maks:165}),T(d.sub,{s:28,c:n.teks,lh:1.45,mt:16,lebar:860})])
   +V(M,y0,60,h*k-26,`<rect x="28" y="20" width="4" height="${h*(k-1)}" fill="${n.garis}"/>`,'garis')
   +d.langkah.map(([a,b],i)=>R(M,y0+i*h,60,60,n.aksen,{r:4})+Tumpuk(M,y0+i*h+10,60,[T(String(i+1),{s:30,w:800,c:na==='navy'?W.navy:'#fff',a:'center',lh:1.35})])
    +Tumpuk(M+92,y0+i*h+4,L-92,[T(a,{s:33,w:700,c:n.judul,lh:1.3}),T(b,{s:25,c:n.teks,lh:1.4,mt:2})])).join('')+Kaki(F)},
 // G5. Penampang teknis
 penampang(d){const n=NADA.terang;const Y=650;
  const s=`<rect y="110" width="1080" height="440" fill="#B79A62"/><rect y="110" width="1080" height="16" fill="#5F8F6B"/><path d="M190 110 H890 L720 430 H360Z" fill="#D5DDE5"/><path d="M236 110 H844 L698 398 H382Z" fill="${W.abu}"/><path d="M297 230 H783 L698 398 H382Z" fill="${W.biru}"/><path d="M297 230 H783" stroke="#8DB3DA" stroke-width="6"/><path d="M382 398 H698 L706 372 Q620 350 540 366 T374 372Z" fill="#7A6238"/>`;
  const p=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${W.navy}" stroke-width="3"/><circle cx="${x1}" cy="${y1}" r="8" fill="${W.emas}" stroke="${W.navy}" stroke-width="3"/>`;
  return bg(F,n.latar)+V(0,Y,1080,550,s,'penampang')+V(0,Y-40,1080,480,p(540,215,540,50)+p(858,180,900,50)+p(440,412,250,412-362),'penunjuk')
   +Kop('terang')+Tumpuk(M,222,L,[Label(d.label,n),J(d.judul,74,n.judul,{maks:165}),T(d.sub,{s:27,c:n.teks,lh:1.42,mt:20,lebar:880})])
   +[[110,280],[420,240],[780,240]].map(([x,w],i)=>Tumpuk(x,Y-44,w,[T(d.bagian[i],{s:26,w:700,c:n.judul,lh:1.3,a:'center'})],{bawah:0})).join('')
   +Kaki(F)},
 // H. Sebelum–sesudah
 bandingkan(d){const n=NADA.terang;const lab=(x,t,c,k)=>R(x,680,190,54,c)+Tumpuk(x,688,190,[T(t,{s:26,w:700,c:k,a:'center',lh:1.45})]);
  return bg(F,n.latar)+Foto(0,212,536,522,d.sebelum,{tanda:1})+Foto(544,212,536,522,d.sesudah,{tanda:1})+lab(0,'Sebelum','#4A5665','#fff')+lab(544,'Sesudah',W.emas,W.navy)
   +Kop('terang')+Tumpuk(M,784,L,[Label(d.label,n,{mb:12}),J(d.judul,64,n.judul,{maks:204}),T(d.sub,{s:28,c:n.teks,lh:1.45,mt:14}),Ket(d,n)])+Kaki(F)},
 // I. Ucapan
 ucapan(d){const na=d.nada||'navy',n=NADA[na];
  return bg(F,n.latar)+Foto(0,380,1080,970,typeof d.gambar==='string'?{ilustrasi:d.gambar,y:.43}:d.gambar)+R(0,380,1080,970,n.latar,{o:.25})+Gradasi(0,378,1080,640,n.latar,1,0)+hias(d,900,560)+Kop(na)
   +Tumpuk(M,250,L,[T(d.pembuka,{s:44,w:500,c:n.judul,lh:1.25,mb:10}),J(d.judul,140,n.judul,{maks:310,lh:.98,ls:-.028,hl:n.aksen}),T(d.sub,{s:30,c:n.judul,lh:1.5,mt:28,lebar:700}),Ket(d,n,30)])
   +Kaki(F,{warna:na==='navy'?W.biru:W.navy})},
 // L. Ucapan lapis: gambar kiriman yang dipisah menjadi lapisan (sistem/lapis-natal.py)
 'ucapan-lapis'(d){return lapis(d,F,'feed',{a:.56,b:.42,dasar:1162,py:186,ph:620})+kopTengah(52,.92)
   +Tumpuk(120,832,840,[J(d.judul,74,W.navy,{a:'center',maks:170}),T(d.sub,{s:27,w:500,c:'#3A4B5F',lh:1.45,mt:18,a:'center'})])+Kaki(F)},
 // M. Tahun baru, angka sebagai jendela foto kota + pekerja di depannya
 'ucapan-jendela'(d){return lapisTB(d,F,'feed',{ay:216,ah:873,jy:999,px:668,pw:440,pb:1290})+KopRingkas()
   +Tumpuk(140,158,800,[J(d.judul,60,'#fff',{a:'center',maks:140})])+kakiPudar(F,1050,1236,1262)},
 // N. Balok beton 3D + crane (render sistem/blok-2027.py): teks di kiri atas, x<840
 'ucapan-blok'(d){return Foto(0,0,1080,F,d.gambar)+R(0,0,1080,100,W.navy,{o:.96})+Gradasi(0,100,1080,110,W.navy,.96,0)+KopRingkas()
   +Tumpuk(M,172,760,[T(d.pembuka,{s:84,w:300,c:'#fff',lh:1,ls:-.02})])+Tumpuk(M,256,780,[J(d.judul,132,'#fff',{lh:1,ls:-.04})])
   +katakunci(M,420,34,d.sub,d.kunci,...d.ukur)+Gradasi(0,1130,1080,220,W.navy,0,.8)+KanalBaris(1262)},
 // K. Ucapan foto: gambar penuh, ruang teks di kiri atas (y 230–640)
 'ucapan-foto'(d){return Foto(0,0,1080,F,d.gambar)+Kop('navy')
   +Tumpuk(M,232,600,[T(d.pembuka,{s:44,w:500,c:'#fff',lh:1.25}),J(d.judul,190,'#fff',{lh:1,ls:-.035})])
   +Tumpuk(M,498,520,[T(d.sub,{s:28,w:500,c:'#fff',lh:1.45}),T(d.tanggal,{s:27,w:700,c:'#F2CF72',mt:14,lh:1.4})])+Kaki(F)},
 // J. Natal: ilustrasi khusus jalan berkelok sebagai pohon
 natal(d){return V(0,0,1080,F,natal(F,{cx:724,atas:420,dasar:1112,lebar:322,teks:[40,40,600,760]}),'ilustrasi-natal')+Kop('navy')
   +Tumpuk(M,246,560,[T(d.pembuka,{s:44,w:500,c:'#fff',lh:1.25}),J(d.judul,196,'#fff',{lh:1,ls:-.035})])
   +Tumpuk(M,524,400,[T(d.sub,{s:30,c:'#E6EEF7',lh:1.5}),T(d.tanggal,{s:28,w:700,c:'#F2CF72',mt:22,lh:1.4})])+Kaki(F,{warna:W.biru})},
};

// ================= STORY 1080x1920 (area aman y 250–1580) =================
const S=1920;
const kakiStory=(warna=W.navy)=>V(0,1400,1080,520,`<path d="M0 0 H752 L796 44 H1080 V520 H0Z" fill="${warna}"/><path d="M752 0 L796 44 H1080" fill="none" stroke="${W.emas}" stroke-width="5"/>`,'pita')+Pendukung(M,1476);
const kop=(na)=>Kop(na,{y:250});
const story={
 foto(d){const na=d.nada||'terang',n=NADA[na];
  return bg(S,n.latar)+Foto(0,800,1080,760,d.gambar,{tanda:0})+kop(na)+Tumpuk(M,430,L,[Label(d.label,n,{s:32}),J(d.judul,92,n.judul,{maks:204}),T(d.sub,{s:34,c:n.teks,lh:1.4,mt:20})])
   +(d.tanggal?R(M,1270,L,0,'#fff')+R(0,1290,752,110,W.emas)+Tumpuk(M,1306,670,[T(d.tanggal,{s:30,w:700,c:W.navy,lh:1.3}),T(d.lokasi,{s:26,w:500,c:W.navy,lh:1.3,f:'inter'})]):'')+kakiStory(d.pita)},
 penuh(d){const n=NADA.navy;
  return Foto(0,0,1080,S,d.gambar)+Gradasi(0,0,1080,620,GELAP,.88,0)+Gradasi(0,700,1080,420,GELAP,0,.93)+R(0,1120,1080,800,GELAP,{o:.93})+kop('navy')
   +Tumpuk(M,1410,L,[Label(d.label,n,{s:32}),J(d.judul,96,'#fff',{maks:310}),T(d.sub,{s:34,c:n.teks,lh:1.4,mt:20}),T([d.tanggal,d.lokasi].filter(Boolean).join(', '),{s:28,w:600,c:'#fff',mt:20,f:'inter'})],{bawah:1})+R(M,1444,L,2,'#fff',{o:.25})+Pendukung(M,1482)},
 daftar(d){const na=d.nada||'putih',n=NADA[na],h=Math.min(150,600/d.data.length),y0=1350-h*d.data.length;
  return bg(S,n.latar)+kop(na)+Tumpuk(M,440,L,[Label(d.label,n,{s:32}),J(d.judul,92,n.judul,{maks:204}),T(d.sub,{s:34,c:n.teks,lh:1.42,mt:20})])
   +d.data.map(([a,b],i)=>R(M,y0+i*h,L,2,n.garis)+Tumpuk(M,y0+i*h+(h-94)/2,L,[T(a,{s:28,w:500,c:n.redup,lh:1.35,f:'inter'}),T(b,{s:38,w:700,c:n.judul,lh:1.4})])).join('')+kakiStory(na==='navy'?W.biru:W.navy)},
 tebal(d){const na=d.nada||'biru',n=NADA[na];
  return bg(S,n.latar)+Foto(0,980,1080,600,d.gambar,{klip:'polygon(0 44px,284px 44px,328px 0,100% 0,100% 100%,0 100%)'})+kop(na)
   +Tumpuk(M,440,L,[Label(d.label,n,{s:32}),J(d.judul,132,n.judul,{maks:330,lh:1,ls:-.026,hl:n.aksen}),T(d.sub,{s:34,c:n.teks,lh:1.4,mt:24,lebar:860})])+kakiStory(na==='navy'?W.biru:W.navy)},
 polling(d){const n=NADA.navy;
  return bg(S,n.latar)+kop('navy')+Tumpuk(M,440,L,[Label(d.label,n,{s:32}),J(d.judul,100,'#fff',{maks:330}),T(d.sub,{s:34,c:n.teks,lh:1.42,mt:22})])
   +V(M,960,L,350,`<rect x="2" y="2" width="${L-4}" height="346" rx="6" fill="none" stroke="#5C7A9C" stroke-width="3" stroke-dasharray="16 12"/>`,'area-stiker')
   +Tumpuk(M,1070,L,[T(d.stiker,{s:32,w:700,c:'#fff',a:'center'}),T('Hapus bingkai ini setelah stiker Instagram dipasang',{s:26,c:n.redup,a:'center',mt:6})])+kakiStory(W.biru)},
 bandingkan(d){const n=NADA.terang;const lab=(y,t,c,k)=>R(0,y,220,62,c)+Tumpuk(0,y+10,220,[T(t,{s:30,w:700,c:k,a:'center',lh:1.4})]);
  return bg(S,n.latar)+kop('terang')+Tumpuk(M,412,L,[Label(d.label,n,{s:32,mb:10}),J(d.judul,72,n.judul,{maks:156})])
   +Foto(0,640,1080,400,d.sebelum,{tanda:1})+Foto(0,1050,1080,400,d.sesudah,{tanda:1})+lab(978,'Sebelum','#4A5665','#fff')+lab(1050,'Sesudah',W.emas,W.navy)+kakiStory()},
 progres(d){const n=NADA.navy;
  return bg(S,n.latar)+Foto(0,400,1080,410,d.gambar,{klip:profil(1080,410)})+kop('navy')
   +Tumpuk(M,828,L,[J(d.angka+'%',230,W.emas,{lh:1,ls:-.05}),T('realisasi fisik',{s:32,w:500,c:n.teks,f:'inter',lh:1.3})])
   +Tumpuk(M,1136,L,[Label(d.label,n,{s:32,mb:8}),J(d.judul,54,'#fff',{maks:118})])+V(M,1322,L-0,50,Skala(L,50,(+d.angka||0)/100,'#4B698B',W.emas),'skala')+kakiStory(W.biru)},
 ucapan(d){const na=d.nada||'navy',n=NADA[na];
  return bg(S,n.latar)+Foto(0,600,1080,970,typeof d.gambar==='string'?{ilustrasi:d.gambar,y:.43}:d.gambar)+R(0,600,1080,970,n.latar,{o:.25})+Gradasi(0,598,1080,640,n.latar,1,0)+hias(d,906,800)+kop(na)
   +Tumpuk(M,450,L,[T(d.pembuka,{s:50,w:500,c:n.judul,lh:1.25,mb:10}),J(d.judul,156,n.judul,{maks:480,lh:.98,ls:-.028,hl:n.aksen}),T(d.sub,{s:35,c:n.judul,lh:1.45,mt:28,lebar:700}),T(d.tanggal,{s:32,w:700,c:n.aksen,mt:24})])+kakiStory(na==='navy'?W.biru:W.navy)},
 'ucapan-lapis'(d){const k=.9,w=Math.round(630*k),h=Math.round(310*k),g=(x,n,f)=>Foto(x,S-h,w,h,{foto:`${d.lapis}/bn.png`}).replace('data-nama="foto"',`data-nama="${n}"`).replace('<img ',f?'<img class="cermin" ':'<img ').replace('width:100%;height:100%;',f?'width:100%;height:100%;transform:scaleX(-1);':'width:100%;height:100%;');
  // bagian bawah: pita identitas pendek, lalu rangkaian cemara sampai tepi kanvas (area UI Instagram, hanya hiasan)
  return lapis(d,S,'story',{a:.8,dasar:1402,py:384,ph:650,bawah:false})+kopTengah(250,.95)
   +Tumpuk(90,1056,900,[J(d.judul,90,W.navy,{a:'center',maks:200})])+Tumpuk(130,1264,820,[T(d.sub,{s:30,w:500,c:'#3A4B5F',lh:1.42,a:'center'})])
   +V(0,1424,1080,234,`<path d="M0 0 H752 L796 44 H1080 V230 H328 L284 186 H0Z" fill="${W.navy}"/><path d="M752 0 L796 44 H1080 M0 186 H284 L328 230 H1080" fill="none" stroke="${W.emas}" stroke-width="5"/>`,'pita')+Pendukung(M,1492)
   +g(0,'cemara-kiri',1)+g(1080-w,'cemara-kanan',0)},
 'ucapan-jendela'(d){return lapisTB(d,S,'story',{ay:488,ah:1033,jy:1431,px:636,pw:520,pb:1664})+KopRingkas(252)
   +Tumpuk(90,376,900,[J(d.judul,78,'#fff',{a:'center',maks:180})])+kakiPudar(S,1400,1560,1548,.88)},
 'ucapan-blok'(d){return Foto(0,0,1080,S,d.gambar)+R(0,0,1080,330,W.navy,{o:.96})+Gradasi(0,330,1080,220,W.navy,.96,0)+KopRingkas(252)
   +Tumpuk(M,424,760,[T(d.pembuka,{s:92,w:300,c:'#fff',lh:1,ls:-.02})])+Tumpuk(M,518,780,[J(d.judul,136,'#fff',{lh:1,ls:-.04})])
   +katakunci(M,694,34,d.sub,d.kunci,...d.ukur)+KanalBaris(1548)+Gradasi(0,1700,1080,220,W.navy,0,.6)},
 'ucapan-foto'(d){return Foto(0,0,1080,S,d.gambar)+kop('navy')
   +Tumpuk(M,440,L,[T(d.pembuka,{s:52,w:500,c:'#fff',lh:1.25}),J(d.judul,220,'#fff',{lh:1,ls:-.035})])
   +Tumpuk(M,752,600,[T(d.sub,{s:33,w:500,c:'#fff',lh:1.45}),T(d.tanggal,{s:31,w:700,c:'#F2CF72',mt:16,lh:1.4})])+kakiStory()},
 natal(d){return V(0,0,1080,S,natal(S,{cx:724,atas:752,dasar:1352,lebar:326,teks:[40,230,640,1010]}),'ilustrasi-natal')+kop('navy')
   +Tumpuk(M,440,L,[T(d.pembuka,{s:52,w:500,c:'#fff',lh:1.25}),J(d.judul,226,'#fff',{lh:1,ls:-.035})])
   +Tumpuk(M,772,430,[T(d.sub,{s:34,c:'#E6EEF7',lh:1.45}),T(d.tanggal,{s:31,w:700,c:'#F2CF72',mt:24,lh:1.4})])+kakiStory(W.biru)},
 repost(d){const n=NADA.biru;
  return bg(S,n.latar)+kop('biru')+Tumpuk(M,410,L,[J(d.judul,72,'#fff',{maks:80,lh:1.05})])
   +(d.feed?`<div class="v" data-nama="feed" style="position:absolute;left:214px;top:530px;width:652px;height:815px"><img src="${d.feed}" style="width:100%;height:100%"></div>`:'')+kakiStory()},
};

// ================= REELS 1080x1920 (grid profil 3:4 = y 240–1680, aman 4:5 = y 285–1635) =================
const reels={
 sinema(d){const n=NADA.navy;
  return Foto(0,0,1080,S,d.gambar)+Gradasi(0,0,1080,700,GELAP,.9,0)+Gradasi(0,660,1080,420,GELAP,0,.92)+R(0,1080,1080,840,GELAP,{o:.92})+Kop('navy',{y:310})
   +Tumpuk(M,1410,L,[Label(d.label,n,{s:36}),J(d.judul,136,'#fff',{maks:420,lh:1,ls:-.026,hl:W.emas})],{bawah:1})+R(M,1452,L,2,'#fff',{o:.25})+Pendukung(M,1492)},
 blok(d){const na=d.nada||'biru',n=NADA[na],pita=na==='navy'?W.biru:W.navy;
  return bg(S,n.latar)+Foto(0,880,1080,680,d.gambar,{klip:'polygon(0 44px,284px 44px,328px 0,100% 0,100% 100%,0 100%)'})+Kop(na,{y:310})
   +Tumpuk(M,476,L,[Label(d.label,n,{s:36}),J(d.judul,136,n.judul,{maks:290,lh:1,ls:-.026,hl:n.aksen})])
   +V(0,1430,1080,490,`<path d="M0 0 H752 L796 44 H1080 V490 H0Z" fill="${pita}"/><path d="M752 0 L796 44 H1080" fill="none" stroke="${W.emas}" stroke-width="5"/>`,'pita')+Pendukung(M,1498)},
 bingkai(d){const n=NADA[d.nada||'terang'];
  return bg(S,n.latar)+Foto(0,462,1080,510,d.gambar,{klip:profil(1080,510)})+Kop(d.nada||'terang',{y:310})
   +Tumpuk(M,1004,L,[Label(d.label,n,{s:36}),J(d.judul,124,n.judul,{maks:340,lh:1,ls:-.026,hl:n.aksen})])
   +R(0,1430,1080,490,d.nada==='navy'?W.biru:W.navy)+Pendukung(M,1498)},
};
export const UKURAN={feed:[1080,1350],story:[1080,1920],reels:[1080,1920]};
const L_={feed,story,reels};
export const render=d=>{const f=L_[d.format]?.[d.layout];if(!f)throw Error(`Layout ${d.format}/${d.layout} tidak ada. Pilihan: ${Object.keys(L_[d.format]||{})}`);const[w,h]=UKURAN[d.format];aturMode(d.mode);return (ambilTanda(),halaman(w,h,'#fff',f(d)+ambilTanda()))};
