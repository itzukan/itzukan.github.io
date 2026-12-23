const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright-core');
const root=process.cwd(),origin='https://free.itzukan.com';
const aws='aws-cloud-practitioner',saa='aws-solutions-architect-associate',ip='it-passport';
const lessons=['aws-shared-responsibility','aws-region-az','aws-storage-s3-ebs-efs','aws-cloudwatch-cloudtrail-config','aws-budgets-cost-explorer','byod-rpa-bpm-bpr','maximin-strategy','pki-certificate-authority','malware-prevention-recovery'].map(x=>'/materials/topics/'+x+'/').concat('/materials/it-passport/raid-0-1/');
const events=p=>p.evaluate(()=>JSON.parse(sessionStorage.getItem('test_events')||'[]'));
const names=async p=>(await events(p)).filter(e=>e[0].startsWith('dojo_review_')).map(e=>e[0]);
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.NZ_QA_CHROMIUM||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 async function context(width,consent,signal){
  let c=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block'});
  await c.route('**/*',r=>{
   let u=new URL(r.request().url());if(u.origin!==origin||r.request().method()!=='GET')return r.abort();
   if(u.pathname==='/api/dojo-sync/session')return r.fulfill({json:{}});
   let f=path.resolve(root,'.'+decodeURIComponent(u.pathname)+(u.pathname.endsWith('/')?'index.html':''));
   return f.startsWith(root+path.sep)&&fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:404,body:'missing'});
  });
  await c.addInitScript(({consent,signal})=>{
   if(location.origin!=='https://free.itzukan.com')return;
   localStorage.setItem('itzukan_analytics_choice_v1',consent);
   localStorage.setItem('itzukan_dojo_analytics_v1',consent);
   if(signal)Object.defineProperty(navigator,'globalPrivacyControl',{get:()=>true});
   window.gtag=(type,name,data)=>{if(type==='event'){const es=JSON.parse(sessionStorage.getItem('test_events')||'[]');es.push([name,data]);sessionStorage.setItem('test_events',JSON.stringify(es));}};
  },{consent,signal});
  const p=await c.newPage();p.setDefaultTimeout(10000);
  return {c,p};
 }
 try{
  for(const width of [390,1280]){
   let {c,p}=await context(width,'granted');
   for(const l of lessons){
    assert.equal((await p.goto(origin+l)).status(),200);
    assert.ok(await p.locator('h1').isVisible());
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,l);
    let form=p.locator('form[data-answer]').last(),right=await form.getAttribute('data-answer');
    let wrong=form.locator('input:not([value="'+right+'"])').first();
    await wrong.check();await form.locator('button').click();assert.match(await form.locator('output').innerText(),/不正解/);
    await form.locator('input[value="'+right+'"]').check();await form.locator('button').click();assert.match(await form.locator('output').innerText(),/正解/);
    assert.ok(await p.locator('.dojo-review-return').first().isVisible());
    if(width===390&&l.includes('aws-region-az'))await p.screenshot({path:path.join(require('node:os').tmpdir(),'dojo-review-az-mobile.png'),fullPage:true});
   }
   console.log('PASS lessons 10 / '+width+'px, all correct + incorrect quizzes, no horizontal overflow');await c.close();
  }
  const round=async(exam,consent,signal=false)=>{
    const {c,p}=await context(390,consent,signal);
    try{
      await p.goto(origin+'/materials/'+exam+'/practice/');
      await p.locator('#ipa-count').selectOption('5');
      if(exam===ip)await p.locator('#ipa-year').selectOption('8');
      await p.locator('#ipa-shuffle').uncheck();
      await p.locator('#ipa-start').click();
      await p.locator('#ipa-choices button').first().click();
      await p.locator('#ipa-next').click();
      const prompt=await p.locator('#ipa-prompt').innerText();
      if(exam===aws)assert.match(prompt,/ゲストOS/);
      if(exam===saa)assert.match(prompt,/RDS/);
      if(exam===ip)assert.match(prompt,/BYOD/);
      await p.locator('#ipa-choices button').first().click();
      const study=p.locator('#ipa-study');assert.ok(await study.isVisible());
      assert.match(await study.getAttribute('href'),/from_dojo=/);
      await study.click();
      await p.waitForURL('**/materials/topics/**');
      const check=p.locator('form[data-answer]').first();
      await check.locator('input').first().check();await check.locator('button').click();
      await p.locator('a.dojo-review-return[data-review-exam="'+exam+'"]').click();
      await p.waitForURL('**/materials/'+exam+'/practice/**');
      await p.locator('#ipa-resume').click();
      assert.equal(await p.locator('#ipa-prompt').innerText(),prompt);
      await p.locator('#ipa-next').click();
      await p.locator('#ipa-choices button').first().click();
      let want=consent==='granted'&&!signal?['dojo_review_open','dojo_review_check','dojo_review_return_click','dojo_review_return_answer']:[];
      assert.deepEqual(await names(p),want);
      for(const [n,d] of (await events(p)).filter(e=>e[0].startsWith('dojo_review_'))){
        assert.equal(d.exam_id,exam);assert.ok(d.lesson_id);assert.equal(d.page_referrer,'');assert.ok(!d.page_location.includes('?'));assert.ok(!Object.hasOwn(d,'answer'));
      }
      console.log('PASS '+exam+' journey '+consent+(signal?' GPC':''));
    }finally{await c.close();}
  };
  for(const ex of [aws,saa,ip])await round(ex,'granted');
  await round(aws,'denied');await round(aws,'granted',true);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
