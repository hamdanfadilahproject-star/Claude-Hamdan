// node buat.mjs [id|feed|story|reels ...]  [--2x]   -> PNG + QC otomatis
import konten from './konten.mjs';import {render,UKURAN} from './sistem/layout.mjs';import {AKAR,url} from './sistem/komponen.mjs';
import {createRequire} from 'module';import fs from 'fs';import path from 'path';
const {chromium}=createRequire('/')('playwright');
const arg=process.argv.slice(2),x2=arg.includes('--2x'),pilih=arg.filter(a=>!a.startsWith('--'));
const daftar=konten.filter(d=>d.format!=='live'&&(!pilih.length||pilih.some(p=>d.id===p||d.format===p||d.id.startsWith(p))));
if(!daftar.length){console.error('Tidak ada desain yang cocok:',pilih);process.exit(1)}
const b=await chromium.launch();let gagal=0;
for(const d of daftar){const[w,h]=UKURAN[d.format];
 if(d.dariFeed){d.feed=url(`output/feed/${d.dariFeed}.png`);if(!fs.existsSync(path.join(AKAR,'output/feed',d.dariFeed+'.png')))throw Error('Render feed dulu: '+d.dariFeed)}
 const tmp=path.join(AKAR,`.tmp-${d.id}.html`);fs.writeFileSync(tmp,render(d));
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:x2?2:1});await p.goto('file://'+tmp);await p.waitForFunction('window.siap');
 const masalah=await p.evaluate(([fmt,W,H,lay])=>{const e=[];const box=x=>x.getBoundingClientRect();
  const garis=el=>{const r=document.createRange();r.selectNodeContents(el);return [...r.getClientRects()].filter(c=>c.width>1)};
  const kot=[...document.querySelectorAll('.t')].map(t=>{const g=garis(t),fs=parseFloat(getComputedStyle(t).fontSize);const y0=Math.min(...g.map(c=>c.top)),y1=Math.max(...g.map(c=>c.bottom));const s=Math.max(0,(g[0].height-fs*.98)/2);return{t:t.innerText.replace(/\n/g,' ').slice(0,34),x0:Math.min(...g.map(c=>c.left)),x1:Math.max(...g.map(c=>c.right)),y0:y0+s,y1:y1-s,fs,maks:t.dataset.maks,sh:t.scrollHeight}});
  const logo=[...document.querySelectorAll('.logo')].map(l=>{const r=box(l);const rasio=l.naturalWidth/l.naturalHeight;if(Math.abs(r.width/r.height/rasio-1)>.006)e.push('proporsi logo berubah '+l.dataset.file);return{t:l.dataset.file,x0:r.left,x1:r.right,y0:r.top,y1:r.bottom}});
  for(const w of['pemkot','berakhlak','nyaman'])if(!logo.some(l=>l.t.includes(w)))e.push('logo hilang: '+w);
  for(const t of['@dpu_balikpapan','dpu.balikpapan.go.id','DINAS PEKERJAAN UMUM','KOTA BALIKPAPAN'])if(!kot.some(k=>k.t===t))e.push('identitas hilang: '+t);
  if(lay!=='ucapan')for(const f of document.querySelectorAll('[data-nama="foto"]')){const r=box(f);for(const k of kot)if(k.x0<r.right&&k.x1>r.left&&(k.y0<r.top&&k.y1>r.top+2||k.y0<r.bottom-2&&k.y1>r.bottom&&r.bottom<1170))e.push('teks memotong tepi foto: '+k.t)}
  const aman=fmt==='feed'?[50,H-38]:fmt==='story'?[245,1590]:[285,1635];
  for(const k of[...kot,...logo]){if(k.t==='Ganti dengan foto')continue;if(k.x0<0||k.x1>W-55&&k.fs||k.y0<aman[0]||k.y1>aman[1])e.push('di luar area aman: '+k.t);if(k.fs&&k.fs<17.9)e.push('teks terlalu kecil: '+k.t);if(k.maks&&k.sh>+k.maks+2)e.push('judul terlalu panjang: '+k.t)}
  const s=[...kot,...logo];for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++){const a=s[i],c=s[j];if(Math.min(a.x1,c.x1)-Math.max(a.x0,c.x0)>3&&Math.min(a.y1,c.y1)-Math.max(a.y0,c.y0)>3)e.push(`bertumpuk: "${a.t}" × "${c.t}"`)}
  return e},[d.format,w,h,d.layout]);
 const out=path.join(AKAR,'output',d.format);fs.mkdirSync(out,{recursive:true});await p.screenshot({path:path.join(out,d.id+(x2?'@2x':'')+'.png')});
 await p.close();fs.unlinkSync(tmp);if(masalah.length)gagal++;const teks=[];(function r(o){for(const v of Object.values(o))typeof v==='object'&&v?r(v):teks.push(String(v))})(d);const isian=teks.some(t=>/[\[\]]|^00( |$)|Ganti seluruh/.test(t)),perluFoto=d.mode==='A'&&!JSON.stringify(d).includes('"foto":');
 console.log(masalah.length?'✗':'✓',d.id.padEnd(28),'mode',d.mode,isian||perluFoto?`TEMPLATE (perlu ${[isian&&'isi resmi',perluFoto&&'foto asli'].filter(Boolean).join(' + ')})`:'SIAP TAYANG',masalah.length?'\n   '+masalah.join('\n   '):'')}
await b.close();console.log(`${daftar.length} desain, ${gagal} bermasalah`);process.exit(gagal?1:0);
