// Token + komponen dasar. Semua elemen diposisikan absolut supaya bisa diekspor menjadi objek terpisah (PPTX/Canva).
import {ilustrasi,FOKUS} from './ilustrasi.mjs';
import fs from 'fs'; import path from 'path'; import {fileURLToPath,pathToFileURL} from 'url';
export const AKAR=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
export const url=p=>pathToFileURL(path.join(AKAR,p)).href;
export const W={navy:'#12345B',biru:'#155AA8',putih:'#FFFFFF',abu:'#F3F5F7',emas:'#D9AF45',teknik:'#7C8795'};
export const M=64;                                            // margin sisi
// nada = pasangan warna latar/teks. redup selalu lolos kontras 4.5:1.
export const NADA={
 terang:{latar:W.abu,judul:W.navy,teks:'#3A4B5F',aksen:W.biru,garis:'#C6CFD9',redup:'#5A6675'},
 putih:{latar:W.putih,judul:W.navy,teks:'#3A4B5F',aksen:W.biru,garis:'#D3DAE2',redup:'#5A6675'},
 navy:{latar:W.navy,judul:W.putih,teks:'#D5E0EC',aksen:W.emas,garis:'#3D5B7E',redup:'#A9BCD1'},
 biru:{latar:W.biru,judul:W.putih,teks:'#E6EEF7',aksen:'#F2CF72',garis:'#4A82C2',redup:'#DCE8F5'}};
const st=o=>Object.entries(o).filter(([,v])=>v!==undefined&&v!==null).map(([k,v])=>`${k}:${v}`).join(';');
const px=v=>typeof v==='number'?v+'px':v;
export const aman=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>').replace(/\*(.+?)\*/g,'<b class="hl">$1</b>');
// teks: s=ukuran w=tebal c=warna lh ls f=font a=rata maks=tinggi maksimum (judul mengecil otomatis)
export const T=(isi,{s=30,w=400,c='#000',lh=1.4,ls=0,f,a,maks,hl,mt=0,mb=0,lebar}={})=>isi==null||isi===''?'':
 `<div class="t" ${maks?`data-maks="${maks}"`:''} style="${st({'font-size':s+'px','font-weight':w,color:c,'line-height':lh,'letter-spacing':ls+'em','font-family':f==='inter'||(!f&&w<600&&s<44)?"'Inter'":undefined,'text-align':a,'margin-top':mt+'px','margin-bottom':mb+'px','max-width':lebar?lebar+'px':undefined,'--hl':hl||c})}">${aman(isi)}</div>`;
export const J=(isi,s,c,o={})=>T(isi,{s,w:800,c,lh:1.06,ls:-.022,...o});        // judul
export const R=(x,y,w,h,c,{r=0,o=1}={})=>`<div class="r" style="${st({position:'absolute',left:px(x),top:px(y),width:px(w),height:px(h),background:c,'border-radius':r+'px',opacity:o})}"></div>`;
// tumpukan teks; dari atas (y) atau dari bawah (bawah = jarak dasar tumpukan dari atas kanvas)
export const Tumpuk=(x,y,w,isi,{bawah,a}={})=>`<div class="tumpuk" style="${st({position:'absolute',left:px(x),width:px(w),top:bawah?undefined:px(y),bottom:bawah?`calc(100% - ${y}px)`:undefined,'text-align':a})}">${isi.filter(Boolean).join('')}</div>`;
export const V=(x,y,w,h,isi,nama='grafis')=>`<div class="v" data-nama="${nama}" style="${st({position:'absolute',left:px(x),top:px(y),width:px(w),height:px(h)})}"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${isi}</svg></div>`;
let id=0,modeA=false,sudah=false,tandaFoto='';
export const ambilTanda=()=>{const t=tandaFoto;tandaFoto='';return t};
// MODE A = dokumentasi nyata: slot yang belum berisi foto asli selalu ditandai
export const aturMode=m=>{modeA=m==='A';sudah=false};
export const Gradasi=(x,y,w,h,c,a,b)=>{const i='s'+(++id);return V(x,y,w,h,`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="${b}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${i})"/>`,'gradasi')};
// Foto: {foto:'foto/x.jpg', fokus:'50% 40%'} atau {ilustrasi:'jalan'}. klip = polygon CSS.
export const Foto=(x,y,w,h,g,{klip,tanda=false,r=0}={})=>{ g=typeof g==='string'?{ilustrasi:g}:g; const perlu=modeA&&!g.foto&&(tanda||!sudah);if(perlu)sudah=true;
 const vh=Math.min(1350,1080*h/w),y0=Math.max(0,Math.min(1350-vh,1350*(g.y??FOKUS[g.ilustrasi]??.5)-vh/2));
 if(g.foto&&!fs.existsSync(path.join(AKAR,g.foto)))throw Error('Foto tidak ditemukan: '+g.foto);
 const isi=g.foto?`<img src="${url(g.foto)}" style="width:100%;height:100%;object-fit:cover;object-position:${g.fokus||'50% 50%'}">`:ilustrasi[g.ilustrasi]().replace('0 0 1080 1350',`0 ${y0.toFixed(1)} 1080 ${vh.toFixed(1)}`);
 if(perlu){const ty=y+(w>1000&&y===0&&h>1500?250:20);tandaFoto+=R(x+w-226,ty,206,40,W.navy,{r:4})+Tumpuk(x+w-226,ty+8,206,[T('Ganti dengan foto',{s:18,w:600,c:'#fff',lh:1.3,a:'center',f:'inter'})])}
 return `<div class="v" data-nama="foto" style="${st({position:'absolute',left:px(x),top:px(y),width:px(w),height:px(h),overflow:'hidden','clip-path':klip,'border-radius':r?r+'px':undefined})}">${isi}</div>`};
// Ciri grafis utama: "profil saluran" = tepi yang turun membentuk penampang trapesium drainase
export const profil=(w,h,{x1=.62,turun=44}={})=>`polygon(0 0,100% 0,100% ${h-turun}px,${w*x1+turun}px ${h-turun}px,${w*x1}px ${h}px,0 ${h}px)`;
export const Gambar=(x,y,w,h,f)=>`<img class="logo" data-file="${f}" src="${url(f)}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px">`;

// ---- SISTEM LOGO (dikunci: jangan ubah per desain) ----
export const Kop=(nada='terang',{x=M,y=56,k=1}={})=>{const n=NADA[nada],h=128*k,w=h*409/488;
 return Gambar(x,y,w,h,'logo/pemkot.png')+Tumpuk(x+w+22*k,y+27*k,480*k,[
  T('DINAS PEKERJAAN UMUM',{s:30*k,w:800,c:n.judul,lh:1.22,ls:.005}),T('KOTA BALIKPAPAN',{s:30*k,w:500,c:n.judul,lh:1.22,ls:.005,f:'pjs'})])};
export const KANAL={instagram:'@dpu_balikpapan',situs:'dpu.balikpapan.go.id'};
export const Kanal=(x,y,c='#FFFFFF',k=1)=>{const g=`fill="none" stroke="${c}" stroke-width="2.4"`,b=(yy,ikon,t,n)=>V(x,yy,28*k,28*k,`<g transform="scale(${k})">${ikon}</g>`,n)+Tumpuk(x+38*k,yy-1*k,260*k,[T(t,{s:22*k,w:600,c,lh:1.35,f:'inter'})]);
 return b(y,`<rect x="3" y="3" width="22" height="22" rx="6.5" ${g}/><circle cx="14" cy="14" r="5.2" ${g}/><circle cx="20" cy="8" r="1.6" fill="${c}"/>`,KANAL.instagram,'ikon-instagram')
  +b(y+42*k,`<circle cx="14" cy="14" r="11" ${g}/><ellipse cx="14" cy="14" rx="4.8" ry="11" ${g}/><path d="M3 14H25" ${g}/>`,KANAL.situs,'ikon-situs')};
// VERSI RINGKAS (mengikuti feed @dpu_balikpapan): logo instansi kecil kiri atas, pendukung kecil kanan atas, satu baris kanal di bawah
export const KopRingkas=(y=52,nada='navy')=>Kop(nada,{y,k:.62})+Gambar(722,y+20,88,88*687/1712,'logo/balikpapan-nyaman-putih.png')+R(822,y+21,2,34,'#FFFFFF',{o:.4})+Gambar(836,y+20,180,180*629/3035,'logo/berakhlak-putih.png');
export const KanalBaris=(y,c='#FFFFFF')=>{const g=`fill="none" stroke="${c}" stroke-width="2.4"`,b=(x,ikon,t,n)=>V(x,y,26,26,`<g transform="scale(.93)">${ikon}</g>`,n)+Tumpuk(x+36,y-2,236,[T(t,{s:22,w:600,c,lh:1.35,f:'inter'})]);
 return b(M,`<rect x="3" y="3" width="22" height="22" rx="6.5" ${g}/><circle cx="14" cy="14" r="5.2" ${g}/><circle cx="20" cy="8" r="1.6" fill="${c}"/>`,KANAL.instagram,'ikon-instagram')
  +b(754,`<circle cx="14" cy="14" r="11" ${g}/><ellipse cx="14" cy="14" rx="4.8" ry="11" ${g}/><path d="M3 14H25" ${g}/>`,KANAL.situs,'ikon-situs')};
// Baris identitas bawah: dua logo putih + kanal digital resmi. Dipakai semua format.
// Hierarki: Pemkot + nama instansi dominan; dua logo pendukung kecil (tinggi < setengah logo Pemkot).
export const Pendukung=(x,y)=>Gambar(x,y+12,260,260*629/3035,'logo/berakhlak-putih.png')+R(x+280,y+14,2,50,'#FFFFFF',{o:.4})+Gambar(x+302,y+14,124,124*687/1712,'logo/balikpapan-nyaman-putih.png')+Kanal(x+684,y+4);
// Kaki feed: pita berprofil saluran + dua logo putih + info
export const Kaki=(H,{warna=W.navy,polos=false,tinggi=190}={})=>{const y=H-tinggi;
 return (polos?'':V(0,y,1080,tinggi,`<path d="M0 0 H752 L796 44 H1080 V${tinggi} H0Z" fill="${warna}"/><path d="M752 0 L796 44 H1080" fill="none" stroke="${W.emas}" stroke-width="5"/>`,'pita'))+
 Pendukung(M,y+64)};
// Tanggal dan lokasi, di bawah keterangan
export const Ket=(d,n,s=25)=>{const t=[d.tanggal,d.lokasi].filter(Boolean).join('  |  ');return t?T(t,{s,w:600,c:n.judul,lh:1.4,mt:16,f:'inter'}):''};
// Label kategori
export const Label=(isi,n,o={})=>T(isi,{s:28,w:700,c:n.aksen,lh:1.3,mb:18,...o});
// Skala ukur: garis berskala seperti rambu ukur. arah v/h, nilai 0..1 menandai capaian
export const Skala=(w,h,nilai,c,isi)=>{let s='';const n=50;for(let i=0;i<=n;i++){const x=1.5+i*(w-3)/n,b=i%10==0?h:i%5==0?h*.68:h*.42;s+=`<rect x="${x-1.5}" y="${h-b}" width="3" height="${b}" fill="${i/n<=nilai+1e-6?isi:c}"/>`}return s};
export const halaman=(w,h,latar,isi)=>`<!doctype html><html lang="id"><meta charset="utf-8"><style>
@font-face{font-family:'Plus Jakarta Sans';src:url(${url('font/plus-jakarta-sans-latin-wght-normal.woff2')});font-weight:200 800}
@font-face{font-family:'Inter';src:url(${url('font/inter-latin-wght-normal.woff2')});font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}body{width:${w}px;height:${h}px;position:relative;overflow:hidden;background:${latar};font-family:'Plus Jakarta Sans'}
.t{text-wrap:pretty;word-spacing:.03em}.v>svg{width:100%;height:100%;display:block}.hl{font-weight:inherit;color:var(--hl)}
</style><body>${isi}</body><script>document.fonts.ready.then(()=>{for(const e of document.querySelectorAll('[data-maks]')){let s=parseFloat(e.style.fontSize);while((e.scrollHeight>+e.dataset.maks||e.scrollWidth>e.clientWidth)&&s>28)e.style.fontSize=(s-=1)+'px'}window.siap=1})</script></html>`;
