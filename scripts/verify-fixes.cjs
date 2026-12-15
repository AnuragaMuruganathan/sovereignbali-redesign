const { chromium } = require('playwright');
(async () => { const url = process.argv[2]; const b = await chromium.launch(); const out = {};
  let p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  await p.keyboard.press('Tab'); out.firstTab = await p.evaluate(() => document.activeElement.textContent.trim() + ' visible:' + (document.activeElement.getBoundingClientRect().top >= 0));
  await p.keyboard.press('Enter'); await p.waitForTimeout(600); out.afterSkip = await p.evaluate(() => document.activeElement.id);
  // nav jump focus
  await p.click('[data-site-header] nav a[href="#events"]'); await p.waitForTimeout(1600);
  out.afterNav = await p.evaluate(() => ({ focus: document.activeElement.id, top: Math.round(document.getElementById('events').getBoundingClientRect().top) }));
  // room tabs keyboard
  await p.click('[data-site-header] nav a[href="#rooms"]'); await p.waitForTimeout(1600);
  await p.focus('#tab-deluxe'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(300);
  out.tabs = await p.evaluate(() => ({ focused: document.activeElement.id, selected: document.querySelector('[role=tab][aria-selected=true]').id, tabStops: [...document.querySelectorAll('[role=tab]')].filter(t => t.tabIndex === 0).length }));
  await p.keyboard.press('End'); out.tabsEnd = await p.evaluate(() => document.querySelector('[role=tab][aria-selected=true]').id);
  out.ringOnIvory = await p.evaluate(() => getComputedStyle(document.activeElement, null).outlineColor);
  out.btnGaps = await p.evaluate(() => [...new Set([...document.querySelectorAll('main .btn')].map(b => getComputedStyle(b.parentElement).columnGap))]);
  out.facilities = await p.evaluate(() => ({ expanded: [...document.querySelectorAll('#facilities button[aria-expanded]')].map(b => b.getAttribute('aria-expanded')).join(','), srDescs: document.querySelectorAll('#facilities p.sr-only').length, focusablePanels: document.querySelectorAll('#facilities article[tabindex]').length }));
  await p.close();
  // mobile menu
  p = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  await p.click('button[aria-controls], button[aria-label="Open menu"]'); await p.waitForTimeout(600);
  out.menuOpen = await p.evaluate(() => ({ mainInert: document.querySelector('main').inert, footerInert: document.querySelector('footer').inert }));
  await p.screenshot({ path: 'qa/look/m-menu-fixed.png' });
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  out.menuEsc = await p.evaluate(() => ({ focus: document.activeElement.getAttribute('aria-label'), mainInert: document.querySelector('main').inert }));
  await b.close(); console.log(JSON.stringify(out, null, 1)); })();
