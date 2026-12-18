// Run from the repository root with Node, playwright-core and Chrome.
// Resolve the same question IDs as the practice pages, entirely offline.
// Only IDs and choice counts go into the directory, never prompts or answers.
const fs = require('node:fs');
const { chromium } = require('playwright-core');
const read = file => fs.readFileSync(file, 'utf8');
const links = read('materials/practice/index.html').matchAll(/class="series-start" href="(\/materials\/[^/]+\/practice\/)"/g);
const catalog = {};
const origin = 'http://localhost';

async function build(browser) {
  const page = await browser.newPage({serviceWorkers:'block'});
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    const path = '.' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : '');
    if (url.origin !== origin || !fs.existsSync(path) || !/\.(js|html)$/.test(path) ||
        /(analytics|tracking)\.js$/.test(path)) return route.abort();
    // Expose the resolved banks only inside this isolated build browser.
    if (path.endsWith('/it-passport-ipa-public.js')) {
      return route.fulfill({contentType:'application/javascript',body:read(path)
        .replace('const year = panel', 'window.indexEditions = editions; const year = panel')});
    }
    if (path.endsWith('/it-passport-practice.js')) {
      return route.fulfill({contentType:'application/javascript',body:read(path)
        .replace('exam?.setBank(partial ? [] : bank);', 'if (!partial) window.indexBank = bank;')});
    }
    return route.fulfill({path});
  });

  for (const [,path] of links) {
    await page.goto(origin + path);
    if (await page.locator('#practice-question').count())
      await page.waitForFunction(() => window.indexBank?.length);
    catalog[path.split('/')[2]] = await page.evaluate(() => {
      const record = {};
      for (const [edition, {questions}] of Object.entries(window.indexEditions)) {
        const sizes = Array(Math.max(...questions.map(q => q.number))).fill('0');
        for (const q of questions) sizes[q.number - 1] = q.choices.length.toString(36);
        record[edition] = sizes.join('');
      }
      if (window.indexBank) {
        record.materials = window.indexBank.map(q => {
          // Old guest snapshots may identify a question only by path and prompt.
          let hash = 2166136261;
          for (const c of q.path + '\n' + q.prompt) hash = Math.imul(hash ^ c.codePointAt(0), 16777619);
          return q.id + ':' + (hash >>> 0).toString(36) + ':' + q.choices.length;
        }).sort().join(' ');
      }
      return record;
    });
  }
  if (!Object.keys(catalog).length) throw Error('Empty directory');
  fs.writeFileSync('assets/dojo-question-index.json', JSON.stringify(catalog, null, 2) + '\n');
}

(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  try { await build(browser); } finally { await browser.close(); }
})();
