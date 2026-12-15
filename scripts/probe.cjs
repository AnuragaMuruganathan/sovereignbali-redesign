const { chromium } = require('playwright');
(async () => { const [url, w, h, js] = process.argv.slice(2); const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: +h } }); await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  console.log(JSON.stringify(await p.evaluate(js), null, 1)); await b.close(); })();
