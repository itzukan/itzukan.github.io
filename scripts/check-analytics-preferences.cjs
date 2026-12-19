/* Run from the repo root with Playwright Core: node scripts/check-analytics-preferences.cjs */
const assert = require('node:assert/strict');
const {existsSync} = require('node:fs');
const {resolve,sep} = require('node:path');
const {chromium}=require(process.env.NZ_QA_PLAYWRIGHT || 'playwright-core');
const origin = 'https://free.itzukan.com';
const top = '/materials/';
const lesson = '/materials/fe-b-security/share-permissions/';
const dojo = '/materials/aws-developer-associate/practice/';
const ap = '/materials/ap/practice/';
const sql = '/materials/sql/training-demo/';
const policy = '/privacy.html';
const banner = '.itz-consent-banner';
const vendor = 'script[src^="https://www.googletagmanager.com/gtag/js"]';
const disabled = 'ga-disable-G-J0PDHL2KZL';
const keys = {general:'itzukan_analytics_choice_v1', dojo:'itzukan_dojo_analytics_v1',
  ap:'itzukan_ap_practice_analytics_consent_v1', sql:'itzukan_sql_trial_analytics_consent_v1'};
const button = (parent, choice) => parent + ' [data-itz-analytics-choice="'+choice+'"]';
const region = scope => '[data-itz-privacy-scope="'+scope+'"]';
const root = process.cwd();
let browser;
const flags = new Set();
async function run(label, options, test) {
  const {width=390, init, persisted, signal} = options;
  const context=await browser.newContext({viewport:{width,height:845},hasTouch:true,isMobile:true,serviceWorkers:'block'});
  await context.route('**/*', route => {
    const url=new URL(route.request().url());
    if(url.origin!==origin || route.request().method()!=='GET'){
      flags.add(url.hostname);
      return route.abort();
    }
    if(url.pathname==='/api/dojo-sync/session') return route.fulfill({json:{}});
    const path=resolve(root,'.'+decodeURIComponent(url.pathname)+(url.pathname.endsWith('/')?'index.html':''));
    return path.startsWith(root+sep)&&existsSync(path) ? route.fulfill({path}) : route.fulfill({status:404,body:'missing'});
  });
  if(init) await context.addInitScript(init,{which:signal});
  const page=await context.newPage();
  page.setDefaultTimeout(8500);
  const go = async (path, target=page) => {
    const res=await target.goto(origin+path,{waitUntil:'load'});
    assert.equal(res.status(),200,path);
  };
  const anyGa = async (target=page) => (await target.locator(vendor).count()) > 0;
  const state = async (scope,target=page) => target.evaluate(key => localStorage.getItem(key),keys[scope]);
  try {
    if(persisted) {
      await go(policy);
      await page.evaluate(entries=>{for(const [key,value] of entries) localStorage.setItem(key,value);},Object.entries(persisted));
    }
    await test({page,context,go,anyGa,state});
    console.log('PASS',label);
  } finally { await context.close(); }
}

(async()=>{
 browser=await chromium.launch({channel:'chrome',headless:true});
 try {
  await run('general default, equal controls, global rejection plus unmeasured policy',{},async({page,go,anyGa,state})=>{
    await go('/');
    assert.equal(new URL(page.url()).pathname,top);
    assert.equal(await anyGa(),true,'existing default');
    assert.equal(await page.locator(banner).count(),1);
    const allow=page.locator(button(banner,'granted')), deny=page.locator(button(banner,'denied'));
    assert.deepEqual(await allow.evaluate(e=>[getComputedStyle(e).color,getComputedStyle(e).backgroundColor]),
      await deny.evaluate(e=>[getComputedStyle(e).color,getComputedStyle(e).backgroundColor]));
    await allow.focus(); await page.keyboard.press('Tab');
    assert.ok(await deny.evaluate(e=>document.activeElement===e));
    await page.keyboard.press('Enter');
    assert.equal(await page.locator(banner).count(),0);
    assert.equal(await page.evaluate(key=>window[key],disabled),true);
    assert.equal(await state('general'),'denied');
    await go(lesson);
    assert.equal(await anyGa(),false);assert.equal(await page.locator(banner).count(),0);
    await page.locator('footer a[href="/privacy.html"]').click();
    assert.equal(await anyGa(),false);assert.equal(await page.locator(banner).count(),0);
    await page.locator(button(region('general'),'granted')).click();
    assert.equal(await anyGa(),false);
    for(const scope of ['dojo','ap','sql']) assert.equal(await state(scope),null);
    await go(lesson);assert.equal(await anyGa(),true);
  });
  await run('legacy separate decisions held through site-wide reject and allow',{
    persisted:{[keys.dojo]:'granted',[keys.ap]:'denied',[keys.sql]:'granted'}
  },async({page,context,go,anyGa,state})=>{
    for(const [path,expected] of [[dojo,true],[ap,false],[sql,true]]){
      await go(path);assert.equal(await anyGa(),expected,path);assert.equal(await page.locator(banner).count(),0);
    }
    const open=await context.newPage();
    await go(dojo,open);assert.equal(await anyGa(open),true);
    await go(policy);
    await page.locator(button(region('general'),'denied')).click();
    await open.waitForFunction(key=>window[key]===true,disabled);
    assert.equal(await state('dojo'),'granted');
    assert.equal(await state('ap'),'denied');
    assert.equal(await state('sql'),'granted');
    for(const path of [top,dojo,ap,sql]){
      await go(path);assert.equal(await anyGa(),false,path);assert.equal(await page.locator(banner).count(),0);
    }
    await go(policy);
    await page.locator(button(region('general'),'granted')).click();
    assert.equal(await anyGa(),false);
    for(const [path,expected] of [[top,true],[dojo,true],[ap,false],[sql,true]]){
      await go(path);assert.equal(await anyGa(),expected,path);
    }
  });
  for(const [scope,path] of Object.entries({dojo,ap,sql})) await run('explicit scoped allow/reject: '+scope,{},async({page,go,anyGa,state})=>{
    await go(path);
    assert.equal(await anyGa(),false);
    assert.equal(await page.locator(banner).count(),1);
    assert.equal(await page.locator('.dojo-analytics,.trial-analytics').count(),0);
    if(scope === 'sql') {
      // Existing SQL tables widen its layout viewport; hit-test within the visible mobile viewport.
      const selector=button(banner,'granted');
      await page.waitForTimeout(700); // allow the trial's intrinsic layout and entrance animation to settle
      const point = await page.evaluate(sel=>{
        const b=document.querySelector(sel), r=b.getBoundingClientRect();
        const x=r.x+r.width/2, y=r.y+r.height/2;
        const top=document.elementFromPoint(x,y);
        return {x,y,bottom:r.bottom,viewport:visualViewport.height,hit:top===b,found:top?.tagName};
      },selector);
      assert.ok(point.hit && point.bottom <= point.viewport,JSON.stringify(point));
      await page.touchscreen.tap(point.x,point.y);
    } else {
      await page.locator(button(banner,'granted')).click();
    }
    assert.equal(await anyGa(),true);
    assert.equal(await state(scope),'granted');
    assert.equal(await state('general'),null);
    for(const name of Object.keys(keys).filter(k=>k!==scope)) assert.equal(await state(name),null);
    await page.reload(); assert.equal(await page.locator(banner).count(),0);
    await go(policy);
    await page.locator(button(region(scope),'denied')).click();
    await go(path);
    assert.equal(await anyGa(),false);assert.equal(await page.locator(banner).count(),0);
  });
  for(const width of [320,390]) await run('resume/next unaffected with undecided scope at '+width,{width},async({page,go})=>{
    await go('/materials/practice/');
    await page.evaluate(() => {
      localStorage.setItem('itzukan.aws-developer-associate.public.v1',JSON.stringify({
        questions:['1:4','1:5','1:6'],index:1,answers:[0]
      }));
    });
    await go(dojo);
    const rect=await page.locator(banner).boundingBox();
    assert.ok(rect.x>=0 && rect.x+rect.width<=width && rect.height<230);
    await page.locator('#ipa-resume').tap();
    assert.equal(await page.locator(banner).count(),0);
    assert.match(await page.innerText('#ipa-prompt'),/Step Functions/);
    await page.locator('#ipa-choices button').first().tap();
    await page.locator('#ipa-next').evaluate(el=>el.scrollIntoView({block:'center'}));
    await page.locator('#ipa-next').tap();
    await page.waitForFunction(()=>{
      const p=document.getElementById('ipa-prompt');
      const y=p.getBoundingClientRect().top;
      return !p.textContent.includes('Step Functions') && document.activeElement===p && y>=40 && y<=120;
    },null,{timeout:4500});
    assert.equal(await page.locator(banner).count(),0);
    const saved = await page.evaluate(()=>JSON.parse(localStorage.getItem('itzukan.aws-developer-associate.public.v1')));
    assert.equal(saved.index,2);
    await page.reload();
    await page.locator('#ipa-resume').tap();
    assert.equal(await page.locator(banner).count(),0);
    assert.match(await page.innerText('#ipa-step'),/第3問/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  });
  await run('existing admin and QA exclusions unaffected',{},async({page,go,anyGa})=>{
    await go('/materials/?it_admin=1'); assert.equal(await anyGa(),false);
    assert.equal(await page.locator(banner).count(),0);
    await go(policy); await page.locator(button(region('general'),'granted')).click();
    await go(top); assert.equal(await anyGa(),false);
    assert.equal(await page.evaluate(()=>localStorage.getItem('itzukan_ga4_admin_optout')),'1');
    await go('/materials/?it_admin=0'); assert.equal(await anyGa(),true);
    await go('/materials/it-passport/practice/?utm_medium=qa');
    assert.equal(await anyGa(),false); assert.equal(await page.locator(banner).count(),0);
  });
  for(const signal of ['gpc','dnt']) await run('signal keeps prior behavior: '+signal,{
    init:({which})=>{Object.defineProperty(navigator,which==='gpc'?'globalPrivacyControl':'doNotTrack',{get:()=>which==='gpc'?true:'1'});},
    persisted:{[keys.dojo]:'granted',[keys.ap]:'granted',[keys.sql]:'granted'},
    signal
  },async({page,go,anyGa})=>{
    await go(top);assert.equal(await anyGa(),true);
    for(const p of [dojo,ap,sql]){await go(p);assert.equal(await anyGa(),false);assert.equal(await page.locator(banner).count(),0);}
  });
  await run('blocked storage preserves general default, scoped scripts fail closed',{
    init:()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('storage unavailable');}})
  },async({page,go,anyGa})=>{
    await go(top);assert.equal(await anyGa(),true);assert.equal(await page.locator(banner).count(),0);
    for(const p of [dojo,ap,sql]){await go(p);assert.equal(await anyGa(),false);}
    await go(policy);assert.ok(await page.locator(button(region('general'),'granted')).isDisabled());
  });
  assert.ok(flags.has('www.googletagmanager.com'),'GA requests were intercepted');
 } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
