// node build.js [filter]  → render semua desain ke 06_FINAL_EXPORT (PNG+JPG) dan 07_EDITABLE_SOURCE (PDF teks hidup)
// Template (04_TEMPLATE) hanya dirender ke 04_TEMPLATE/Pratinjau.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const root = __dirname, f = process.argv[2] || '';
const src = ['01_INSTAGRAM_FEED/Single_Post', '01_INSTAGRAM_FEED/Carousel', '02_INSTAGRAM_STORY', '04_TEMPLATE'];
(async () => {
  const b = await chromium.launch(); let bad = 0;
  const jobs = src.flatMap(d => fs.readdirSync(path.join(root, d)).filter(x => x.endsWith('.html') && x.includes(f)).map(x => [d, x]));
  await Promise.all(jobs.map(async ([d, x]) => {
    const story = /story/.test(x), H = story ? 1920 : 1350, n = x.replace('.html', '');
    const p = await b.newPage({ viewport: { width: 1080, height: H } });
    const err = []; p.on('requestfailed', r => err.push('gagal muat ' + r.url())); p.on('pageerror', e => err.push(e.message));
    await p.goto('file://' + path.join(root, d, x)); await p.evaluate(() => document.fonts.ready);
    err.push(...await p.evaluate(story => {
      const e = [], t = document.body.innerText, W = innerWidth, H = innerHeight;
      if (!t.includes('vespasnindonesia.com')) e.push('website hilang');
      if (!t.includes('@vespaasn_kaltim')) e.push('Instagram hilang');
      const em = document.querySelector('[data-emblem]');
      if (!em) e.push('logo hilang'); else { const r = em.getBoundingClientRect(); if (!em.naturalWidth || Math.abs(r.width / r.height - em.naturalWidth / em.naturalHeight) > .01 || r.width < 120) e.push('logo rusak/kecil/gepeng'); }
      const w = document.createTreeWalker(document.body, 4); let n;
      while (n = w.nextNode()) { if (!n.data.trim() || /^(SCRIPT|STYLE)$/.test(n.parentNode.tagName)) continue; const g = document.createRange(); g.selectNodeContents(n); for (const r of g.getClientRects()) if (r.left < 40 || r.right > W - 40 || r.top < (story ? 250 : 40) || r.bottom > H - (story ? 340 : 40)) { e.push('di luar area aman: ' + n.data.trim()); break; } }
      return e;
    }, story));
    const out = d === '04_TEMPLATE' ? '04_TEMPLATE/Pratinjau' : '06_FINAL_EXPORT', o = path.join(root, out); fs.mkdirSync(o, { recursive: true });
    await p.screenshot({ path: `${o}/${n}.png` });
    if (out !== '04_TEMPLATE/Pratinjau') await p.screenshot({ path: `${o}/${n}.jpg`, type: 'jpeg', quality: 93 });
    await p.pdf({ path: path.join(root, '07_EDITABLE_SOURCE', n + '.pdf'), width: '1080px', height: H + 'px', printBackground: true, pageRanges: '1' });
    console.log(err.length ? 'PERIKSA' : 'OK     ', n, err.join(' | ')); bad += err.length; await p.close();
  }));
  await b.close(); process.exit(bad ? 1 : 0);
})();
