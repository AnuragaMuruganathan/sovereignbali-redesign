const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await p.goto(process.argv[2], { waitUntil: 'networkidle' }); await p.waitForTimeout(1000);
  const r = await p.evaluate(() => { const hidden = [...document.querySelectorAll('[data-reveal]')].filter(e => +getComputedStyle(e).opacity < 0.5 || getComputedStyle(e).clipPath.includes('100%')).length;
    return { lenis: !!window.__lenis, hiddenReveals: hidden, heroImg: document.querySelector('#home img').getAttribute('src') }; });
  await p.waitForTimeout(7500); const after = await p.evaluate(() => document.querySelector('#home img').getAttribute('src'));
  console.log(JSON.stringify({ ...r, heroAfter7s: after })); await b.close(); })();
