const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(process.argv[2], { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  await p.evaluate(() => window.__lenis.scrollTo(document.documentElement.scrollHeight, { immediate: true })); await p.waitForTimeout(1500);
  const issues = []; let k = 0;
  for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, -260); await p.waitForTimeout(90);
    if (i % 8 === 7) { await p.screenshot({ path: `qa/look/up-${k++}.jpg`, quality: 50 }); }
    const bad = await p.evaluate(() => { const s = [...document.querySelectorAll('main > section')]; const out = [];
      for (let j = 1; j < s.length; j++) { const d = s[j].getBoundingClientRect().top - s[j - 1].getBoundingClientRect().bottom; if (Math.abs(d) > 1) out.push(s[j].id + ':' + Math.round(d)); }
      const hh = document.querySelector('[data-site-header]').getBoundingClientRect(); if (hh.top !== 0) out.push('header moved ' + hh.top); return out; });
    if (bad.length) issues.push(bad.join(',')); }
  console.log('scroll-up issues:', issues.length ? [...new Set(issues)] : 'none', 'final scrollY', await p.evaluate(() => Math.round(scrollY))); await b.close(); })();
