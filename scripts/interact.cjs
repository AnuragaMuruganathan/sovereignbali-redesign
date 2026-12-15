// Clicks through every interactive element and screenshots the result. Usage: node scripts/interact.cjs <url> <outDir>
const { chromium } = require('playwright');
(async () => {
  const [url, out] = process.argv.slice(2);
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  const go = async id => { await p.evaluate(id => window.__scrollToId(id), id); await p.waitForTimeout(1600); };

  // rooms: click photo -> next photo; bar -> third photo; drag rail
  await go('rooms');
  const altOf = () => p.$eval('#rooms article button img', i => i.alt);
  const a0 = await altOf(); await p.click('#rooms article button[aria-label^="Next photo"]'); await p.waitForTimeout(900);
  const a1 = await p.$$eval('#rooms article:first-child button img', is => is.map(i => i.alt));
  await p.click('#rooms article:first-child [aria-label^="Show photo"] >> nth=2'); await p.waitForTimeout(900);
  const a2 = await p.$$eval('#rooms article:first-child button img', is => is.map(i => i.alt));
  console.log('rooms photo', a0, '->', a1.at(-1), '->', a2.at(-1));
  const rail = await p.$('#rooms [role=region]'); const bx = await rail.boundingBox();
  const s0 = await rail.evaluate(e => e.scrollLeft);
  await p.mouse.move(bx.x + 700, bx.y + 200); await p.mouse.down(); await p.mouse.move(bx.x + 400, bx.y + 200, { steps: 8 }); await p.mouse.move(bx.x + 200, bx.y + 200, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(900);
  const s1 = await rail.evaluate(e => e.scrollLeft);
  const a3 = await p.$$eval('#rooms article:first-child button img', is => is.map(i => i.alt));
  console.log('rail drag scrollLeft', s0, '->', s1, '| photo unchanged after drag:', a3.at(-1) === a2.at(-1));
  await p.screenshot({ path: out + '/i-rooms.png' });

  // events planner
  await go('events');
  await p.click('#events label:has-text("Wedding")');
  await p.fill('#guests', '220'); await p.waitForTimeout(500);
  console.log('events', await p.$eval('#events output', o => o.textContent), '|', await p.$eval('#events [aria-live] p', x => x.textContent.slice(0, 40)), '|', decodeURIComponent(await p.$eval('#events a[href^="mailto"]', a => a.href)).slice(0, 80));
  await p.fill('#guests', '60'); await p.waitForTimeout(500);
  console.log('events 60', await p.$eval('#events [aria-live] p', x => x.textContent.slice(0, 30)));
  await p.fill('#guests', '220'); await p.waitForTimeout(500);
  await p.screenshot({ path: out + '/i-events.png' });

  // destinations compass
  await go('destinations');
  await p.hover('#destinations [aria-label^="Uluwatu Temple"]'); await p.waitForTimeout(1100);
  console.log('dest selected', await p.$eval('#destinations [aria-pressed=true]', b => b.getAttribute('aria-label')), '| caption', await p.$eval('#destinations [aria-live] p', x => x.textContent));
  await p.screenshot({ path: out + '/i-dest.png' });

  // contact routes + copy
  await go('contact');
  await p.click('#contact button:has-text("From the airport")'); await p.waitForTimeout(3500);
  console.log('map src', (await p.$eval('#contact iframe', f => f.src)).slice(0, 70));
  await p.click('#contact button[aria-label="Copy email"]'); await p.waitForTimeout(300);
  console.log('clipboard', await p.evaluate(() => navigator.clipboard.readText()), '| label', await p.$eval('#contact li:last-child button', x => x.getAttribute('aria-label')));
  await p.screenshot({ path: out + '/i-contact.png' });
  console.log('errors', errs.slice(0, 5));
  await b.close();
})();
