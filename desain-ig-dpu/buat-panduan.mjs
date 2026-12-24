// node buat-panduan.mjs -> output/panduan/*.png + brand-design-system.pdf + output/grid-preview.png
import {W,NADA,T,J,R,V,Tumpuk,Gambar,Foto,Kop,Pendukung,Kanal,Skala,profil,url,AKAR,halaman} from './sistem/komponen.mjs';
import konten from './konten.mjs';import {createRequire} from 'module';import fs from 'fs';import path from 'path';
const {chromium}=createRequire('/')('playwright');const X=96,Lb=1728;
const n=NADA.putih,p=(x,y,w,t,o={})=>Tumpuk(x,y,w,[T(t,{s:25,c:n.teks,lh:1.5,...o})]);
const h3=(x,y,w,t,c=W.navy)=>Tumpuk(x,y,w,[T(t,{s:30,w:700,c,lh:1.3})]);
const jud=(t,s,m=n)=>Tumpuk(X,72,1400,[J(t,68,m.judul),T(s,{s:28,c:m.teks,lh:1.45,mt:14,lebar:1200})]);
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const kon=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return((x+.05)/(y+.05)).toFixed(1).replace('.',',')+' : 1'};
const panah=(x1,y1,x2,y2,c='#C2410C')=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="2"/>`;
const gambar=(x,y,w,h,f,r=0)=>`<img src="${url(f)}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px">`;
const hal=[
['01-sampul',W.navy,Kop('navy',{x:X,y:90,k:1.3})+Tumpuk(X,400,1100,[J('Brand Design System Instagram',120,'#fff',{lh:1.02}),T('Panduan identitas visual untuk Feed, Story, dan Cover Reels',{s:34,c:NADA.navy.teks,mt:28})])+V(0,820,1920,260,`<path d="M0 0 H1330 L1410 80 H1920 V260 H0Z" fill="${W.biru}"/><path d="M1330 0 L1410 80 H1920" fill="none" stroke="${W.emas}" stroke-width="6"/>`)+Pendukung(X,920)],
['02-logo','#fff',jud('Logo resmi','Pemkot dipakai asli. Dua logo pendukung diturunkan menjadi putih murni dari file asli, tanpa digambar ulang.')
 +R(X,280,540,430,W.abu)+Gambar(X+118,315,302,360,'logo/pemkot.png')+R(X+594,280,540,430,W.navy)+Gambar(X+654,453,420,420*629/3035,'logo/berakhlak-putih.png')+R(X+1188,280,540,430,W.navy)+Gambar(X+1288,430,340,340*687/1712,'logo/balikpapan-nyaman-putih.png')
 +h3(X,740,540,'Pemerintah Kota Balikpapan')+p(X,786,520,'Warna, bentuk, dan tulisan tidak diubah. Hanya latar putih di luar garis emas terluar yang dibuat transparan. File asli 409 × 488 px, jadi jangan dicetak besar.')
 +h3(X+594,740,540,'BerAKHLAK')+p(X+594,786,520,'Tagar “bangga melayani bangsa” dipertahankan karena bagian dari file asli. Kecocokan bentuk dengan asli 99,7%. Warna #FFFFFF.')
 +h3(X+1188,740,540,'Balikpapan Nyaman')+p(X+1188,786,520,'Simbol dan tulisan tangan dipertahankan. Kecocokan bentuk dengan asli 99,9%. Warna #FFFFFF.')],
['03-penempatan-logo','#fff',jud('Enam elemen identitas','Wajib pada setiap Feed dan Cover Reels. Letaknya terkunci di sistem, sehingga sama di semua desain.')
 +R(X,270,760,200,W.abu)+Kop('terang',{x:X+64,y:306})+R(X,494,760,190,W.navy)+`<div style="position:absolute;left:${X}px;top:494px;width:760px;height:190px;overflow:hidden"></div>`
 +R(X,494,1080,190,W.navy)+Pendukung(X+64,552)
 +Tumpuk(X,724,840,['1. Logo Pemkot, asli dan berwarna','2. Tulisan DINAS PEKERJAAN UMUM KOTA BALIKPAPAN','3. BerAKHLAK putih'].map(t=>T(t,{s:27,w:500,c:n.teks,lh:1.65})))+Tumpuk(X+780,724,700,['4. Balikpapan Nyaman putih','5. Instagram @dpu_balikpapan','6. Situs dpu.balikpapan.go.id'].map(t=>T(t,{s:27,w:500,c:n.teks,lh:1.65})))
 +h3(X+1150,270,570,'Ukuran pada kanvas 1080 px')+Tumpuk(X+1150,318,570,['Logo Pemkot tinggi 128 px (utama)','Nama instansi 30 px, dua baris','BerAKHLAK lebar 260 px (kecil)','Balikpapan Nyaman lebar 124 px (kecil)','Kanal digital 22 px','Margin sisi 64 px'].map(t=>T(t,{s:25,c:n.teks,lh:1.6})))
 +R(X,890,Lb,2,n.garis)+p(X,912,820,'Jangan: mengubah warna, memiringkan, memberi bayangan, memotong, atau menaruh logo Pemkot di atas wajah atau objek pekerjaan.')+p(X+900,912,820,'Dua logo putih dan kanal digital selalu di atas navy atau biru. Di latar terang, kanal digital memakai navy.')],
['04-warna','#fff',jud('Warna','Navy dan biru memimpin, emas hanya untuk satu penekanan per desain.')
 +[['Deep Navy','#12345B','#fff',500],['Government Blue','#155AA8','#fff',420],['White','#FFFFFF',W.navy,240],['Light Grey','#F3F5F7',W.navy,240],['Gold','#D9AF45',W.navy,164],['Eng. Grey','#7C8795','#0B1D33',164]].reduce((a,[nm,c,t,w])=>{a.s+=R(a.x,290,w,360,c)+(c==='#FFFFFF'?V(a.x,290,w,360,`<rect x="1" y="1" width="${w-2}" height="358" fill="none" stroke="${n.garis}" stroke-width="2"/>`):'')+Tumpuk(a.x+22,556,w-26,[T(nm,{s:w<200?22:27,w:700,c:t,lh:1.3}),T(c,{s:22,w:500,c:t,lh:1.4})]);a.x+=w;return a},{x:X,s:''}).s
 +h3(X,700,800,'Kontras teks (minimum 4,5 : 1)')+[['Putih di atas navy','#fff',W.navy],['Putih di atas biru','#fff',W.biru],['Emas di atas navy',W.emas,W.navy],['Navy di atas abu',W.navy,W.abu],['Navy di atas emas',W.navy,W.emas]].map(([t,a,b],i)=>R(X+i*346,760,330,120,b)+Tumpuk(X+i*346+20,776,300,[T(t,{s:24,w:600,c:a,lh:1.4}),T(kon(a==='#fff'?'#ffffff':a,b),{s:32,w:800,c:a,lh:1.4})])).join('')
 +p(X,920,Lb,'Emas dan abu teknik tidak dipakai untuk teks di atas putih karena kontrasnya kurang. Emas di atas biru diganti #F2CF72 agar terbaca.')],
['05-tipografi','#fff',jud('Tipografi','Dua keluarga huruf, keduanya gratis dan tersedia di Canva.')
 +Tumpuk(X,280,820,[T('Plus Jakarta Sans',{s:30,w:700,c:W.biru}),J('Jalan baik, kota bergerak',104,W.navy,{mt:10})])+Tumpuk(X,640,820,[T('Inter',{s:30,w:700,c:W.biru}),T('Saluran drainase dibersihkan secara berkala agar air hujan mengalir lancar menuju sungai dan laut.',{s:34,c:n.teks,lh:1.5,mt:10})])
 +[['Judul Feed','Plus Jakarta Sans ExtraBold','64–132 px'],['Judul Reels','Plus Jakarta Sans ExtraBold','124–136 px'],['Label kategori','Plus Jakarta Sans Bold','28–36 px'],['Keterangan','Inter Regular','26–35 px'],['Tanggal, lokasi, kanal','Inter SemiBold','22–30 px']].map(([a,b,c],i)=>R(1040,300+i*118,784,2,n.garis)+Tumpuk(1040,318+i*118,520,[T(a,{s:28,w:700,c:W.navy,lh:1.35}),T(b,{s:24,c:n.teks,lh:1.4})])+Tumpuk(1560,332+i*118,264,[T(c,{s:28,w:700,c:W.navy,a:'right'})])).join('')
 +p(X,930,Lb,'Judul paling banyak tiga baris dan mengecil otomatis bila panjang. Kalimat memakai huruf kapital di awal saja, rata kiri.')],
['06-grid','#fff',jud('Grid dan area aman','Garis oranye menandai batas yang tidak boleh dilewati teks dan logo.')
 +(()=>{const box=(x,w,h,f,g)=>gambar(x,270,w,h,f)+V(x,270,w,h,g);const s=.5,a=[X,540,675],b=[790,380,675.6],c=[1290,380,675.6];const k=380/1080,o='stroke="#F97316" stroke-width="3" fill="none" stroke-dasharray="10 7"';
 return box(a[0],a[1],a[2],'output/feed/feed-08-edukasi.png',`<rect x="32" y="28" width="476" height="628" ${o}/>`)+box(b[0],b[1],b[2],'output/story/story-04-edukasi.png',`<path d="M0 ${250*k}H380M0 ${1580*k}H380" ${o}/>`)+box(c[0],c[1],c[2],'output/reels/reels-03-edukasi.png',`<rect x="2" y="${240*k}" width="376" height="${1440*k}" ${o}/>`)})()
 +Tumpuk(X,956,600,[T('Feed 1080 × 1350',{s:26,w:700,c:W.navy}),T('Margin 64 px; tetap aman di grid 3:4',{s:23,c:n.teks})])+Tumpuk(790,956,440,[T('Story 1080 × 1920',{s:26,w:700,c:W.navy}),T('Isi di antara y 250 dan 1580',{s:23,c:n.teks})])+Tumpuk(1290,956,540,[T('Cover Reels 1080 × 1920',{s:26,w:700,c:W.navy}),T('Isi di dalam potongan grid 3:4 dan 4:5',{s:23,c:n.teks})])],
['07-elemen-grafis',W.abu,jud('Elemen grafis','Dua bentuk yang diambil dari pekerjaan Dinas PU, bukan hiasan umum.',NADA.terang)
 +h3(X,280,800,'Profil saluran')+Foto(X,340,820,360,'drainase',{klip:profil(820,360)})+p(X,730,800,'Tepi yang turun miring meniru penampang trapesium drainase. Dipakai pada tepi foto dan pita identitas di bawah.')
 +h3(1004,280,800,'Skala ukur')+R(1004,340,820,360,W.navy)+Tumpuk(1044,380,700,[J('65%',130,W.emas)])+V(1044,580,740,62,Skala(740,62,.65,'#4B698B',W.emas))+p(1004,730,800,'Garis berskala seperti rambu ukur. Hanya dipakai untuk menunjukkan progres yang nyata. Angka di sini contoh.')
 +p(X,900,Lb,'Hindari: cahaya berpendar, bayangan tebal, gradasi hiasan, dan ikon yang tidak menjelaskan apa pun.')],
['08-foto','#fff',jud('Foto dan dua mode kerja','Foto dokumentasi asli selalu didahulukan daripada ilustrasi.')
 +R(X,280,840,430,W.navy)+Tumpuk(X+44,316,750,[T('Mode A: dokumentasi nyata',{s:36,w:700,c:'#fff'}),T('Untuk kegiatan, pekerjaan lapangan, progres, rapat, Kepala Dinas, dan sebelum–sesudah.',{s:27,c:NADA.navy.teks,lh:1.5,mt:12}),T('Wajib foto asli. Slot kosong ditandai “Ganti dengan foto” dan dilaporkan belum siap tayang.',{s:27,c:NADA.navy.teks,lh:1.5,mt:18})])
 +R(984,280,840,430,W.biru)+Tumpuk(1028,316,750,[T('Mode B: grafis kreatif',{s:36,w:700,c:'#fff'}),T('Untuk edukasi, kampanye, ucapan, pengumuman, dan infografis.',{s:27,c:NADA.biru.teks,lh:1.5,mt:12}),T('Ilustrasi bersifat umum dan tidak menggambarkan proyek tertentu. Gambar AI yang tampak seperti proyek nyata diberi tanda “Ilustrasi”.',{s:27,c:NADA.biru.teks,lh:1.5,mt:18})])
 +h3(X,750,840,'Boleh')+p(X,796,800,'Koreksi warna, pencahayaan, kontras, ketajaman, noise, perspektif, dan pemotongan.')+h3(984,750,840,'Tidak boleh')+p(984,796,800,'Menambah, menghapus, atau merekonstruksi objek. Foto sebelum–sesudah diolah dengan setelan yang sama persis.')],
];
const b=await chromium.launch();const out=path.join(AKAR,'output/panduan');fs.mkdirSync(out,{recursive:true});
const tmp=path.join(AKAR,'.tmp-panduan.html');const pg=await b.newPage({viewport:{width:1920,height:1080}});const imgs=[];
for(const[id,c,isi]of hal){fs.writeFileSync(tmp,halaman(1920,1080,c,isi));await pg.goto('file://'+tmp);await pg.waitForFunction('window.siap');const f=path.join(out,id+'.png');await pg.screenshot({path:f});imgs.push(isi+'§'+c)}
// PDF vektor, satu halaman per bagian
fs.writeFileSync(tmp,halaman(1920,1080,'#fff',imgs.map(s=>{const[i,c]=s.split('§');return `<section style="position:relative;width:1920px;height:1080px;overflow:hidden;background:${c};break-after:page">${i}</section>`}).join('')).replace('overflow:hidden;background','background').replace('height:1080px;position','position').replace('</style>','@page{size:1920px 1080px;margin:0}*{print-color-adjust:exact}</style>'));
await pg.goto('file://'+tmp);await pg.waitForFunction('window.siap');await pg.pdf({path:path.join(AKAR,'output/brand-design-system.pdf'),width:'1920px',height:'1080px',printBackground:true});
// Grid profil 3 kolom, sel 3:4 seperti tampilan Instagram
const urut=['feed-08','feed-01','reels-07','feed-13','feed-03','feed-12','reels-06','feed-07','feed-15','feed-10','feed-11','reels-03','feed-20','feed-19','feed-14'];
const sel=urut.map(k=>{const d=konten.find(d=>d.id.startsWith(k));return `<div style="aspect-ratio:3/4;overflow:hidden;position:relative"><img src="${url(`output/${d.format}/${d.id}.png`)}" style="width:100%;height:100%;object-fit:cover">${d.format==='reels'?'<svg style="position:absolute;right:16px;top:16px" width="36" height="36" viewBox="0 0 36 36"><rect x="3" y="3" width="30" height="30" rx="8" fill="none" stroke="#fff" stroke-width="3"/><path d="M14 11 L25 18 L14 25Z" fill="#fff"/></svg>':''}</div>`}).join('');
fs.writeFileSync(tmp,`<body style="margin:0;background:#fff"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;width:1290px">${sel}</div>`);
await pg.setViewportSize({width:1290,height:1000});await pg.goto('file://'+tmp);await pg.screenshot({path:path.join(AKAR,'output/grid-preview.png'),fullPage:true});
fs.unlinkSync(tmp);await b.close();
