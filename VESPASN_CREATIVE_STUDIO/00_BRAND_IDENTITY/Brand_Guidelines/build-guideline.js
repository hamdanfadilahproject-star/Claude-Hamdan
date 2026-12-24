const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + __dirname + '/brand-guideline.html'); await p.evaluate(() => document.fonts.ready);
  for (const [i, s] of (await p.$$('section')).entries()) { if (process.argv[2]) await s.screenshot({ path: `${process.argv[2]}/g${i + 1}.png` });
    const o = await s.evaluate(e => e.scrollHeight > 1081 || e.scrollWidth > 1921); if (o) console.log('meluap: halaman', i + 1); }
  await p.pdf({ path: __dirname + '/Brand-Guideline_VespASN-Kaltim.pdf', printBackground: true, preferCSSPageSize: true }); await b.close(); })();
