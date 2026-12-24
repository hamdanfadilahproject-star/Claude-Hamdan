// node ekspor-pptx.mjs [id|feed|story|reels] -> output/editable/<id>.pptx  (impor ke Canva: teks, bidang, foto, logo terpisah)
import konten from './konten.mjs';import {render,UKURAN} from './sistem/layout.mjs';import {LIVE,KOLOM,PANDUAN,renderLive} from './sistem/live.mjs';import {AKAR,url} from './sistem/komponen.mjs';
import {createRequire} from 'module';import fs from 'fs';import path from 'path';import Pptx from 'pptxgenjs';
const {chromium}=createRequire('/')('playwright');const pilih=process.argv.slice(2);
const semua=[...konten,...Object.keys(LIVE).map((l,i)=>({id:`live-0${i+1}-${l}`,format:'live',layout:l,lokasi:PANDUAN}))];
const json=pilih[0]?.endsWith('.json')?JSON.parse(fs.readFileSync(pilih[0])):null;if(json)json.lokasi||=PANDUAN; // Live Report harian, dapat diedit
const daftar=json?[json]:semua.filter(d=>!pilih.length||pilih.some(p=>d.format===p||d.id.startsWith(p)));
const hex=c=>{const m=c.match(/[\d.]+/g);return m.slice(0,3).map(v=>(+v).toString(16).padStart(2,'0')).join('').toUpperCase()};
const b=await chromium.launch();const I=v=>v/96;
for(const d of daftar){const[w,h]=(UKURAN[d.format]||[1080,1920]);if(d.dariFeed)d.feed=url(`output/feed/${d.dariFeed}.png`);
 const tmp=path.join(AKAR,`.tmp-p-${d.id}.html`);fs.writeFileSync(tmp,d.format==='live'?renderLive(d):render(d));
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.5});await p.goto('file://'+tmp);await p.waitForFunction('window.siap');
 const el=await p.evaluate(()=>[...document.querySelectorAll('.r,.v,.logo,.t')].map((e,i)=>{e.dataset.i=i;const c=getComputedStyle(e),r=e.getBoundingClientRect(),o={i,x:r.left,y:r.top,w:r.width,h:r.height};
  if(e.classList.contains('r'))return{...o,j:'r',c:c.backgroundColor,o:+c.opacity,r:parseFloat(c.borderRadius)||0};
  if(e.classList.contains('logo'))return{...o,j:'l',f:e.dataset.file};if(e.classList.contains('v'))return{...o,j:'v',n:e.dataset.nama};
  // pecah teks menjadi baris sesuai hasil tata letak agar komposisi tetap sama
  const br=[];let y=null;const jalan=(n,warna)=>{for(const k of n.childNodes){if(k.nodeName==='BR'){br.push([]);y=null;continue}if(k.nodeType===1){jalan(k,getComputedStyle(k).color);continue}
    for(const m of k.textContent.matchAll(/\S+\s*/g)){const g=document.createRange();g.setStart(k,m.index);g.setEnd(k,m.index+m[0].trimEnd().length);const t=g.getClientRects()[0].top;if(y===null||Math.abs(t-y)>4){if(y!==null||!br.length)br.push([]);y=t}const l=br.at(-1);if(l.length&&l.at(-1).c===warna)l.at(-1).t+=m[0];else l.push({t:m[0],c:warna})}}};
  jalan(e,c.color);return{...o,j:'t',lok:e.classList.contains('lokasi'),br,s:parseFloat(c.fontSize),b:+c.fontWeight,f:c.fontFamily.includes('Inter')?'Inter':'Plus Jakarta Sans',lh:parseFloat(c.lineHeight),ls:parseFloat(c.letterSpacing)||0,a:c.textAlign}}));
 const x=new Pptx();x.defineLayout({name:'ig',width:I(w),height:I(h)});x.layout='ig';x.title=d.id;const s=x.addSlide();
 await p.addStyleTag({content:'body{background:transparent!important}.sembunyi .r,.sembunyi .v,.sembunyi .logo,.sembunyi .t{visibility:hidden}.sembunyi .tampil{visibility:visible!important}'});await p.evaluate(()=>document.body.classList.add('sembunyi'));
 for(const e of el){const pos={x:I(e.x),y:I(e.y),w:I(e.w),h:I(e.h)};if(e.w<1||e.h<1)continue;
  if(e.j==='r')s.addShape(e.r?'roundRect':'rect',{...pos,fill:{color:hex(e.c),transparency:Math.round((1-e.o)*100)},line:{type:'none'},...(e.r?{rectRadius:I(e.r)}:{}),objectName:'bidang'});
  else if(e.j==='l')s.addImage({...pos,path:path.join(AKAR,e.f),objectName:path.basename(e.f,'.png'),altText:path.basename(e.f,'.png')});
  else if(e.j==='v'){await p.evaluate(i=>{document.querySelector('.tampil')?.classList.remove('tampil');document.querySelector(`[data-i="${i}"]`).classList.add('tampil')},e.i);
   const g=await p.screenshot({omitBackground:true,clip:{x:e.x,y:e.y,width:e.w,height:e.h}});s.addImage({...pos,data:'image/png;base64,'+g.toString('base64'),objectName:e.n})}
  else{const runs=[];e.br.forEach((l,k)=>l.forEach((r,q)=>runs.push({text:q===l.length-1?r.t.trimEnd():r.t,options:{color:hex(r.c),breakLine:q===l.length-1&&k<e.br.length-1}})));
   if(e.lok){const k=KOLOM;s.addText(runs,{x:I(k.tx),y:I(k.y),w:I(k.tw),h:I(k.h),fontFace:e.f,fontSize:e.s*.75,bold:true,align:'left',valign:'middle',margin:0,wrap:true,fit:'shrink',objectName:'LOKASI (ketik di sini)'});continue}
   const ex=e.a==='right'?30:0,ek=e.a==='center'?0:30;s.addText(runs,{...pos,x:I(e.x-ex),w:I(e.w+ek),fontFace:e.f,fontSize:e.s*.75,bold:e.b>=600,charSpacing:e.ls*.75,lineSpacing:e.lh*.75,align:e.a==='start'?'left':e.a,valign:'top',margin:0,wrap:true,objectName:'teks'})}}
 const od=path.join(AKAR,json?'output/live-report/harian':'output/editable');fs.mkdirSync(od,{recursive:true});await x.writeFile({fileName:path.join(od,d.id+'.pptx')});await p.close();fs.unlinkSync(tmp);console.log('✓',d.id)}
await b.close();
