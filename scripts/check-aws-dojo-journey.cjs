/* Offline UI test. Every request is intercepted; no GA4/vendor traffic leaves the browser.
   Run from repository root: NZ_QA_CHROMIUM=/usr/bin/chromium node scripts/check-aws-dojo-journey.cjs */
const assert = require('node:assert/strict');
const {existsSync} = require('node:fs');
const {resolve,sep} = require('node:path');
const {chromium} = require(process.env.NZ_QA_PLAYWRIGHT || 'playwright-core');
const origin='https://free.itzukan.com';
const root=process.cwd();
const clf='aws-cloud-practitioner', saa='aws-solutions-architect-associate';
const dojo=exam=>'/materials/'+exam+'/practice/';
const scope='itzukan_dojo_analytics_v1', key=exam=>'itzukan.dojo.answer-day.v1.'+exam;
const banner=choice=>'.itz-consent-banner [data-itz-analytics-choice="'+choice+'"]';
const eventPrefix='dojo_journey_';
const vendor='script[src^="https://www.googletagmanager.com/gtag/js"]';
let browser;
let blocked=0;
async function run(label,test,{width=390,signal}={}) {
 const context=await browser.newContext({viewport:{width,height:845},hasTouch:true,isMobile:true,serviceWorkers:'block'});
 await context.route('**/*',route=>{
   const url=new URL(route.request().url());
   if(url.origin!==origin || route.request().method()!=='GET'){blocked++;return route.abort();}
   if(url.pathname==='/api/dojo-sync/session')return route.fulfill({json:{}});
   const path=resolve(root,'.'+decodeURIComponent(url.pathname)+(url.pathname.endsWith('/')?'index.html':''));
   return path.startsWith(root+sep)&&existsSync(path)?route.fulfill({path}):route.fulfill({status:404,body:'missing'});
 });
 if(signal)await context.addInitScript(signal=>Object.defineProperty(navigator,signal==='dnt'?'doNotTrack':'globalPrivacyControl',{get:()=>signal==='dnt'?'1':true}),signal);
 const page=await context.newPage();
 page.setDefaultTimeout(10000);
 const go=async(path,target=page)=>assert.equal((await target.goto(origin+path)).status(),200,path);
 try{await test({page,context,go});console.log('PASS',label);}finally{await context.close();}
}
async function events(page){
 return page.evaluate(()=>Array.from(window.dataLayer||[]).filter(x=>x[0]==='event').map(x=>[x[1],x[2]]));
}
async function names(page,exam) {
 const es=(await events(page)).filter(([name])=>name.startsWith(eventPrefix)||name.startsWith('dojo_sample_'));
 for(const [name,p] of es)assert.deepEqual(p,{exam_id:exam,dojo_mode:name.startsWith('dojo_sample_')?'sample':'public',page_location:origin+dojo(exam),page_referrer:'',page_title:exam});
 return es.map(([name])=>name.replace(eventPrefix,''));
}
const expect=async(page,exam,expected)=>assert.deepEqual(await names(page,exam),expected);
const grant=page=>page.locator(banner('granted')).click();
async function start(page){
 await page.locator('#ipa-count').selectOption('5');
 await page.locator('#ipa-start').click();
 await page.locator('#ipa-choices button').first().waitFor({state:'visible'});
}
async function answer(page){await page.locator('#ipa-choices button').first().click();await page.locator('#ipa-next').waitFor({state:'visible'});}
async function next(page){await page.locator('#ipa-next').click();}
async function finish(page,n=5){for(let i=0;i<n;i++){await answer(page);await next(page);}assert.match(await page.locator('#ipa-summary').innerText(),/5問完了/);}
(async()=>{
 browser=await chromium.launch({...(process.env.NZ_QA_CHROMIUM?{executablePath:process.env.NZ_QA_CHROMIUM}:{channel:'chrome'}),headless:true,args:['--no-sandbox']});
 try {
  await run('CLF directory entry, consent, real sample submission, fresh round',async({page,go})=>{
    await go('/materials/practice/');
    assert.ok(await page.locator('a[href="'+dojo(clf)+'"]').count());
    await go(dojo(clf));
    await expect(page,clf,[]);
    assert.equal(await page.locator(vendor).count(),0);
    await grant(page);await expect(page,clf,['visit']);
    await page.locator('#clf-sample summary').click();
    await page.waitForFunction(()=>window.dataLayer.some(x=>x[1]==='dojo_sample_open'));
    await page.locator('#clf-sample-question input').first().check();
    await page.locator('#clf-sample-question button').click();
    await page.locator('#clf-sample-question input').nth(1).check();
    await page.locator('#clf-sample-question button').click();
    await expect(page,clf,['visit','dojo_sample_open','dojo_sample_answer']);
    assert.ok(!(await events(page)).some(([n])=>n==='dojo_first_answer'));
    await start(page);await finish(page);
    await expect(page,clf,['visit','dojo_sample_open','dojo_sample_answer','start','first_answer','active_day','complete']);
    assert.ok((await events(page)).some(([n])=>n==='dojo_first_answer'));
  });
  await run('SAA 320px fresh, subsequent rounds, resumed portion, later answer day',async({page,go})=>{
    await go(dojo(saa));await grant(page);await start(page);await finish(page);
    await expect(page,saa,['visit','start','first_answer','active_day','complete']);
    await start(page);await answer(page);await next(page);
    await expect(page,saa,['visit','start','first_answer','active_day','complete','start','first_answer']);
    await page.reload();await page.locator('#ipa-resume').click();
    await expect(page,saa,['visit','resume']);
    await finish(page,4);
    await expect(page,saa,['visit','resume']);
    await page.evaluate(key=>localStorage.setItem(key,'2000-01-01'),key(saa));
    await start(page);await finish(page);
    await expect(page,saa,['visit','resume','start','first_answer','active_day','return_answer','complete']);
  },{width:320});
  await run('consent withdrawn mid-round in policy tab and regranted: no orphan completion',async({page,context,go})=>{
    await go(dojo(clf));await grant(page);await start(page);await answer(page);await next(page);
    await expect(page,clf,['visit','start','first_answer','active_day']);
    const policy=await context.newPage();await go('/privacy.html',policy);
    await policy.locator('[data-itz-privacy-scope="dojo"] [data-itz-analytics-choice="denied"]').click();
    await page.waitForFunction(()=>window['ga-disable-G-J0PDHL2KZL']===true);
    assert.equal(await page.evaluate(k=>localStorage.getItem(k),key(clf)),null);
    await answer(page);await next(page);
    await policy.locator('[data-itz-privacy-scope="dojo"] [data-itz-analytics-choice="granted"]').click();
    await page.waitForFunction(()=>window['ga-disable-G-J0PDHL2KZL']===false);
    await finish(page,3);
    await expect(page,clf,['visit','start','first_answer','active_day','active_day']);
  });
  for(const scenario of ['undecided','denied','qa','admin','gpc','dnt'])await run('suppression: '+scenario,async({page,go})=>{
    if(['qa','admin','gpc','dnt'].includes(scenario)){
      await go('/privacy.html');await page.evaluate(k=>localStorage.setItem(k,'granted'),scope);
    }
    await go(dojo(clf)+(scenario==='qa'?'?utm_medium=qa':scenario==='admin'?'?it_admin=1':''));
    if(scenario==='denied')await page.locator(banner('denied')).click();
    await start(page);await finish(page);
    await expect(page,clf,[]);
    assert.equal(await page.locator(vendor).count(),0);
    assert.equal(await page.evaluate(k=>localStorage.getItem(k),key(clf)),null);
  },{signal:['gpc','dnt'].includes(scenario)?scenario:undefined});
  await run('non-pilot exam retains legacy instrumentation only',async({page,go})=>{
    const exam='aws-developer-associate';
    await go(dojo(exam));await grant(page);await start(page);await answer(page);
    await expect(page,exam,[]);
    assert.ok((await events(page)).some(([n])=>n==='dojo_first_answer'));
  });
  assert.ok(blocked>0);console.log('PASS all vendor/network requests intercepted (attempts aborted:',blocked,')');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
