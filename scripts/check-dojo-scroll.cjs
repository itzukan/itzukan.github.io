// Run from the repo root with playwright-core and the selected browser installed:
// node scripts/check-dojo-scroll.cjs [webkit|chromium]
const assert = require('node:assert/strict');
const fs = require('node:fs');
const browserType = process.argv[2] || 'chromium';
const origin = 'https://free.itzukan.com';

async function check() {
  const browser = await require('playwright-core')[browserType].launch(browserType === 'chromium' ? { channel: 'chrome' } : {});
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true,
      serviceWorkers: 'block',
    });
    // Serve the checkout only. No Google, sync or production requests.
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin || route.request().method() !== 'GET') return route.abort();
      if (url.pathname === '/api/dojo-sync/session') return route.fulfill({ json: {} });
      const path = '.' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : '');
      return fs.existsSync(path) ? route.fulfill({ path }) : route.abort();
    });
    await page.goto(origin + '/materials/practice/');
    await page.evaluate(() => {
      localStorage.setItem('itzukan.aws-developer-associate.public.v1', JSON.stringify({
        questions: ['1:4', '1:5', '1:6'], index: 1, answers: [0],
      }));
    });
    await page.tap('#aws-group button');
    await page.tap('.series-start[href="/materials/aws-developer-associate/practice/"]');
    await page.tap('#ipa-resume');
    assert.match(await page.innerText('#ipa-prompt'), /Step Functions/);
    await page.locator('#ipa-choices button').first().tap();
    await page.locator('#ipa-next').evaluate(button => button.scrollIntoView({ block: 'center' }));
    await page.tap('#ipa-next');
    await page.waitForFunction(() => {
      const prompt = document.getElementById('ipa-prompt');
      const top = prompt.getBoundingClientRect().top;
      return !prompt.textContent.includes('Step Functions') && document.activeElement === prompt &&
        top >= 40 && top <= 120;
    }, null, { timeout: 2500 });
    assert.equal(await page.locator('.dojo-analytics:not([open])').count(), 1);
    await page.tap('.dojo-analytics summary');
    assert.equal(await page.locator('.dojo-analytics button:visible').count(), 2);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  } finally {
    await browser.close();
  }
}
check().catch(error => { console.error(error); process.exitCode = 1; });
