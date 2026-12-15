const { chromium } = require('playwright');
(async () => { const [url, out] = process.argv.slice(2); const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 500) { await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(150); }
  await p.waitForTimeout(1200); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(600);
  await p.screenshot({ path: out + '/m-full.jpg', fullPage: true, quality: 55 });
  await p.click('button[aria-label="Open menu"]'); await p.waitForTimeout(700); await p.screenshot({ path: out + '/m-menu.png' });
  await p.click('#mobile-menu a[href="#dining"]'); await p.waitForTimeout(1800);
  const r = await p.evaluate(() => ({ top: Math.round(document.getElementById('dining').getBoundingClientRect().top), menu: !!document.getElementById('mobile-menu'), overflow: document.body.style.overflow }));
  console.log('after menu click', JSON.stringify(r)); await p.screenshot({ path: out + '/m-after-nav.png' }); await b.close(); })();
