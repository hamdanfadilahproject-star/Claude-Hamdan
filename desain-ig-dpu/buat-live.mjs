// Template : node buat-live.mjs                      -> output/live-report/{template,contoh,master-svg}
// Harian   : --lokasi ditulis persis seperti dari pengguna; tanpa --lokasi kolom dibiarkan kosong
//            node buat-live.mjs --lokasi "JALAN X" --foto foto/a-olah.jpg foto/b-olah.jpg [--fokus "50% 40%" "50% 60%"] [--layout utama] [--nama 2026-01-05-jalan-x]
import {LIVE,PANDUAN,renderLive} from './sistem/live.mjs';import {AKAR} from './sistem/komponen.mjs';import {createRequire} from 'module';import fs from 'fs';import path from 'path';
const {chromium}=createRequire('/')('playwright');const o={};let k;for(const a of process.argv.slice(2))a.startsWith('--')?o[k=a.slice(2)]=[]:o[k].push(a);
const b=await chromium.launch();const dir=p=>{const d=path.join(AKAR,'output/live-report',p);fs.mkdirSync(d,{recursive:true});return d};
const buka=async(d,skala=1)=>{const f=path.join(AKAR,`.tmp-live-${d.layout}-${Math.random().toString(36).slice(2)}.html`);fs.writeFileSync(f,renderLive(d));const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:skala});await p.goto('file://'+f);await p.waitForFunction('window.siap');fs.unlinkSync(f);return p};
const qc=p=>p.evaluate(()=>{const e=[];const B=x=>x.getBoundingClientRect();for(const l of document.querySelectorAll('.logo')){const r=B(l);if(Math.abs(r.width/r.height/(l.naturalWidth/l.naturalHeight)-1)>.006)e.push('proporsi logo '+l.dataset.file)}
 const a=[...document.querySelectorAll('.t,.logo')].map(x=>{let r=B(x);if(x.className!=='logo'){const g=document.createRange();g.selectNodeContents(x);r=g.getBoundingClientRect()}return{n:x.dataset.file||x.innerText,r}});
 for(const{n,r}of a)if(r.left<40||r.right>1040||r.top<240||r.bottom>1595)e.push('di luar area aman: '+n);
 for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const x=a[i].r,y=a[j].r;if(Math.min(x.right,y.right)-Math.max(x.left,y.left)>3&&Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>9)e.push(`bertumpuk: ${a[i].n} × ${a[j].n}`)}
 const t=document.body.innerText;for(const w of['DINAS PEKERJAAN UMUM','PEMERINTAH KOTA BALIKPAPAN','LIVE REPORT','@dpu_balikpapan','dpu.balikpapan.go.id'])if(!t.includes(w))e.push('hilang: '+w);if(document.querySelectorAll('.logo').length!==3)e.push('jumlah logo');return e});
let gagal=0;const lapor=(n,m)=>{if(m.length)gagal++;console.log(m.length?'✗':'✓',n,m.join('; '))};
// SVG master: setiap elemen tetap terpisah, teks tetap teks
const svg=async(d,out)=>{const p=await buka(d);const isi=await p.evaluate(()=>{const X=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');return [...document.querySelectorAll('.r,.v,.logo,.t')].map((e,i)=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);
  if(e.matches('.r'))return `<rect id="bidang-${i}" x="${r.left}" y="${r.top}" width="${r.width}" height="${r.height}" rx="${parseFloat(c.borderRadius)||0}" fill="${c.backgroundColor}" opacity="${c.opacity}"/>`;
  if(e.matches('.logo'))return `<image data-file="${e.dataset.file}" x="${r.left}" y="${r.top}" width="${r.width}" height="${r.height}"/>`;
  if(e.matches('.v'))return `<g id="${e.dataset.nama}-${i}" transform="translate(${r.left},${r.top})">${e.querySelector('svg').innerHTML}</g>`;
  const s=parseFloat(c.fontSize),g=document.createRange();g.selectNodeContents(e);const q=g.getBoundingClientRect();return `<text${e.matches('.lokasi')?' id="teks-lokasi"':''} x="${c.textAlign==='center'?(r.left+r.right)/2:q.left}" y="${(q.top+q.bottom)/2+s*.36}" font-family="${c.fontFamily.replace(/"/g,"'")}" font-size="${s}" font-weight="${c.fontWeight}" letter-spacing="${parseFloat(c.letterSpacing)||0}" fill="${c.color}"${c.textAlign==='center'?' text-anchor="middle"':''}>${X(e.innerText)}</text>`}).join('\n')});await p.close();
 fs.writeFileSync(out,`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">\n${isi.replace(/data-file="([^"]+)"/g,(_,f)=>`id="${path.basename(f,'.png')}" href="data:image/png;base64,${fs.readFileSync(path.join(AKAR,f)).toString('base64')}"`)}\n</svg>`)};
if(o.foto){ // ---------- harian
 const {execFileSync}=await import('child_process');const uk=o.foto.map(f=>JSON.parse(execFileSync('python3',['-c','import sys,json;from PIL import Image,ImageOps;print(json.dumps(ImageOps.exif_transpose(Image.open(sys.argv[1])).size))',path.join(AKAR,f)])+''));
 const datar=uk.filter(([w,h])=>w>h).length,n=o.foto.length;
 const layout=o.layout?.[0]||(n===1?'satu':n===2?(datar?'dua-mendatar':'dua-tegak'):n===3?(uk.every(([w,h])=>w/h>2)?'tiga':'utama'):'empat');
 if(!LIVE[layout])throw Error('Layout: '+Object.keys(LIVE));if(LIVE[layout].sel.length!==n)throw Error(`Layout ${layout} perlu ${LIVE[layout].sel.length} foto, diberi ${n}. Pilih foto terbaik.`);
 const d={layout,lokasi:o.lokasi?.[0]||'',foto:o.foto.map((f,i)=>({foto:f,fokus:o.fokus?.[i]}))};const p=await buka(d);const out=path.join(dir('harian'),(o.nama?.[0]||new Date().toISOString().slice(0,10)+'-'+(d.lokasi||'tanpa-lokasi').toLowerCase().replace(/[^a-z0-9]+/g,'-'))+'.png');
 lapor(`${layout} (${LIVE[layout].nama})`,await qc(p));await p.screenshot({path:out});fs.writeFileSync(out.replace(/png$/,'json'),JSON.stringify({...d,id:path.basename(out,'.png'),format:'live'}));console.log(out);
}else{ // ---------- template
 const contoh={satu:['lapangan'],'dua-tegak':['jalan','drainase'],tiga:['jalan','drainase','jembatan'],empat:['lapangan','drainase','jalan','gedung'],utama:['lapangan','drainase','jalan'],'dua-mendatar':['jalan','lapangan']};
 await Promise.all(Object.keys(LIVE).map(async(l,i)=>{const id=`live-0${i+1}-${l}`;
  let p=await buka({layout:l});await p.screenshot({path:path.join(dir('template'),id+'.png'),omitBackground:true});await p.close();
  p=await buka({layout:l,lokasi:PANDUAN,panduan:1,foto:contoh[l].map(x=>({ilustrasi:x})),contoh:1});lapor(id,await qc(p));await p.screenshot({path:path.join(dir('contoh'),id+'-contoh.png')});await p.close();
  await svg({layout:l,lokasi:PANDUAN,panduan:1},path.join(dir('master-svg'),id+'.svg'))}));
 fs.writeFileSync(path.join(dir('template'),'sel-foto.json'),JSON.stringify(Object.fromEntries(Object.entries(LIVE).map(([l,v],i)=>[`live-0${i+1}-${l}`,v.sel])),null,1));
}
await b.close();process.exit(gagal?1:0);
