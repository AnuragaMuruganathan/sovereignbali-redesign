// Screenshot each section after a real menu-style jump. Usage: node scripts/sections.cjs <url> <outDir> <w> <h>
const { chromium } = require('playwright');
(async () => {
  const [url, out, w = '1440', h = '900'] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: +h } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1800);
  const ids = await p.$$eval('main > section', s => s.map(x => x.id));
  for (const id of ids) {
    await p.evaluate(id => window.__scrollToId(id), id); await p.waitForTimeout(1900);
    const r = await p.evaluate(id => { const el = document.getElementById(id); const b = el.getBoundingClientRect(); const hh = document.querySelector('[data-site-header]').offsetHeight; return { top: Math.round(b.top), h: Math.round(b.height), hh, sh: el.scrollHeight }; }, id);
    console.log(id, JSON.stringify(r));
    await p.screenshot({ path: `${out}/${w}-${id}.png` });
  }
  await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(1500);
  await p.screenshot({ path: `${out}/${w}-bottom.png` });
  console.log('errors:', errs.slice(0, 8));
  await b.close();
})();
