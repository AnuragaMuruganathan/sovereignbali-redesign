const { chromium } = require('playwright');
(async () => { const [url, w, h] = process.argv.slice(2); const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: +h } }); const res = [];
  p.on('response', async r => { try { const len = (await r.body()).length; res.push({ u: r.url().replace(url, ''), len, t: r.request().resourceType() }); } catch {} });
  await p.addInitScript(() => { window.__lcp = 0; window.__cls = 0;
    new PerformanceObserver(l => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  const m = await p.evaluate(() => ({ lcp: Math.round(window.__lcp), cls: +window.__cls.toFixed(3), fcp: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0) }));
  const sum = t => (res.filter(r => !t || r.t === t).reduce((a, r) => a + r.len, 0) / 1024).toFixed(0) + 'KB';
  console.log(`${w}x${h} initial`, JSON.stringify(m), 'total', sum(), 'img', sum('image'), 'js', sum('script'), 'font', sum('font'), 'css', sum('stylesheet'));
  console.log('initial images:', res.filter(r => r.t === 'image').map(r => r.u.replace('/img/', '') + ' ' + (r.len / 1024 | 0) + 'K').join(', '));
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 400) { await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(120); }
  await p.waitForTimeout(1500); const cls2 = await p.evaluate(() => +window.__cls.toFixed(3));
  console.log('after full scroll: total', sum(), 'img', sum('image'), 'requests', res.length, 'CLS', cls2); await b.close(); })();
