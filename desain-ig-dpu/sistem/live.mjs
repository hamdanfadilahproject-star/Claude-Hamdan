// LIVE REPORT HARIAN: overlay 1080x1920 dengan lubang foto transparan (alpha 0).
import {W,M,NADA,T,J,R,V,Tumpuk,Foto,Gambar,Pendukung,halaman} from './komponen.mjs';import {panorama} from './panorama.mjs';
export const MERAH='#D42020',ATAS=470,BAWAH=1390,G=8;       // foto y 470–1390, celah antarfoto 8 px
export const KOLOM={x:M,y:1408,w:952,h:92,tx:M+84,tw:840,s:44},PANDUAN='KETIK LOKASI DI SINI'; // kolom lokasi: sama di semua layout, di luar area foto
const siaran=(c)=>`<circle cx="17" cy="14" r="4.5" fill="${c}"/><g fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M10.5 7.5 a9.2 9.2 0 0 0 0 13"/><path d="M23.5 7.5 a9.2 9.2 0 0 1 0 13"/><path d="M5 2.5 a16.3 16.3 0 0 0 0 23"/><path d="M29 2.5 a16.3 16.3 0 0 1 0 23"/></g>`;
const lencana=(x,y)=>R(x,y,152,54,MERAH,{r:6})+V(x+16,y+13,34,28,siaran('#fff'),'ikon-siaran')+Tumpuk(x+60,y+8,84,[T('LIVE',{s:28,w:800,c:'#fff',lh:1.35,ls:.02})]);
const identitas=(x,y,n)=>Gambar(x,y,118*409/488,118,'logo/pemkot.png')+Tumpuk(x+121,y+23,520,[T('DINAS PEKERJAAN UMUM',{s:32,w:800,c:n.judul,lh:1.2}),T('PEMERINTAH KOTA BALIKPAPAN',{s:25,w:600,c:n.judul,lh:1.35,f:'pjs'})]);
const judul=(x,y,c,s=66)=>Tumpuk(x,y,640,[T('LIVE REPORT',{s,w:800,c,lh:1.1,ls:-.01})]);
const garisCetak=(h,c='#fff')=>V(0,0,1080,h,Array.from({length:28},(_,i)=>`<rect x="${i*40}" y="${h-(i%5==0?34:18)}" width="2" height="${i%5==0?34:18}" fill="${c}" opacity=".16"/>`).join(''),'skala');
// gaya kop: kartu melayang (foto tampak di belakang), pita putih, atau pita gelap
const kop={
 kartu:()=>R(40,246,1000,146,'#FFFFFF')+identitas(M,260,NADA.putih)+lencana(864,292)+V(40,392,620,92,`<path d="M0 0 H620 L560 92 H0Z" fill="${W.navy}"/><path d="M620 0 L560 92" stroke="${W.emas}" stroke-width="6"/>`,'tab')+judul(M,402,'#fff'),
 putih:(a=W.navy)=>R(0,0,1080,234,a)+garisCetak(234)+R(0,234,1080,142,'#FFFFFF')+identitas(M,246,NADA.putih)+R(0,376,1080,ATAS-376,a)+judul(M,387,'#fff')+lencana(864,396),
 gelap:(a=W.navy,b=W.biru)=>R(0,0,1080,376,a)+garisCetak(234)+identitas(M,246,NADA.navy)+R(0,376,1080,ATAS-376,b)+judul(M,387,'#fff')+lencana(864,396),
};
const kaki=(p,a,b)=>{const y=BAWAH;return V(0,y,1080,1920-y,`<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".32" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1080" height="${1920-y}" fill="url(#lg)"/><rect width="1080" height="5" fill="${W.emas}"/>`,'dasar')
 +V(0,1590,1080,330,panorama[p](),'ornamen')+Pendukung(M,1514)};
const label=(lokasi,panduan)=>{const k=KOLOM;return R(k.x,k.y,k.w,k.h,'#FFFFFF',{r:22})+V(k.x+24,k.y+18,44,56,`<path d="M22 2 C11 2 3 10 3 21 C3 35 22 54 22 54 C22 54 41 35 41 21 C41 10 33 2 22 2Z" fill="${W.biru}"/><circle cx="22" cy="21" r="8" fill="#fff"/>`,'ikon-lokasi')
 +(lokasi?Tumpuk(k.tx,k.y,k.tw,[`<div style="height:${k.h}px;display:flex;align-items:center">${T(lokasi,{s:k.s,w:800,c:panduan?'#5A6675':W.navy,lh:1.14}).replace('class="t"','class="t lokasi"')}</div>`]):'')};
const H=BAWAH-ATAS,s2=(1080-G)/2;
// sel foto: [x,y,w,h]
const bagi=(n)=>{const h=(H-G*(n-1))/n;return Array.from({length:n},(_,i)=>[0,ATAS+i*(h+G),1080,h].map(Math.round))};
export const LIVE={
 satu:{nama:'Satu foto besar',sel:[[0,0,1080,BAWAH]],kop:()=>kop.kartu(),kaki:()=>kaki('kota',W.navy,'#2E73BE')},
 'dua-tegak':{nama:'Dua foto tegak',sel:[[0,ATAS,s2,H],[s2+G,ATAS,s2,H]],kop:()=>kop.putih(),kaki:()=>kaki('jembatan',W.navy,'#2E73BE')},
 tiga:{nama:'Tiga foto bertumpuk',sel:bagi(3),kop:()=>kop.gelap(),kaki:()=>kaki('saluran',W.navy,'#2E73BE')},
 empat:{nama:'Empat foto kolase',sel:[[0,ATAS,s2,456],[s2+G,ATAS,s2,456],[0,ATAS+456+G,s2,456],[s2+G,ATAS+456+G,s2,456]],kop:()=>kop.putih(W.biru),kaki:()=>kaki('gedung',W.biru,'#6FA5DA')},
 utama:{nama:'Satu foto utama, dua pendukung',sel:[[0,ATAS,1080,560],[0,ATAS+560+G,s2,H-560-G],[s2+G,ATAS+560+G,s2,H-560-G]],kop:()=>kop.gelap(W.biru,W.navy),kaki:()=>kaki('jalan',W.navy,'#2E73BE')},
 'dua-mendatar':{nama:'Dua foto mendatar',sel:bagi(2),kop:()=>kop.putih(),kaki:()=>kaki('sungai',W.navy,'#2E73BE')},
};
const celah=l=>{const s=LIVE[l].sel,o=[];for(const[x,y,w,h]of s){if(x+w<1080)o.push(R(x+w,y,G,Math.min(h+G,BAWAH-y),'#FFFFFF'));if(y+h<BAWAH-20&&s.length>1)o.push(R(x,y+h,w,G,'#FFFFFF'))}return o.join('')};
// d: {layout, lokasi, foto:[{foto,fokus}|{ilustrasi}] , contoh}
export const isiLive=d=>{const L=LIVE[d.layout];if(!L)throw Error('Layout live: '+Object.keys(LIVE));
 return (d.foto||[]).map((f,i)=>{const[x,y,w,h]=L.sel[i];return Foto(x,y,w,h,f)}).join('')+celah(d.layout)+L.kaki()+L.kop()+label(d.lokasi,d.panduan)
  +(d.contoh?R(784,1328,232,40,W.navy,{r:4})+Tumpuk(784,1336,232,[T('Contoh, bukan foto asli',{s:18,w:600,c:'#fff',lh:1.3,a:'center',f:'inter'})]):'')};
export const renderLive=d=>halaman(1080,1920,'transparent',isiLive(d)).replace("window.siap=1","for(const e of document.querySelectorAll('.lokasi')){e.style.whiteSpace='nowrap';let s=parseFloat(e.style.fontSize);while(e.scrollWidth>840&&s>34)e.style.fontSize=(s-=1)+'px';if(e.scrollWidth>840){e.style.whiteSpace='normal';e.style.textWrap='balance';while(e.scrollHeight>82&&s>22)e.style.fontSize=(s-=1)+'px'}}window.siap=1");
