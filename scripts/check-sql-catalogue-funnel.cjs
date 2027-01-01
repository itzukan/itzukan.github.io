const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const filename = path.join(__dirname,'../materials/sql/training-demo/reel-funnel.js');
const src = fs.readFileSync(filename, 'utf8');
const root='https://free.itzukan.com/materials/sql/training-demo/';
const paid='https://premium.itzukan.com/courses/sql30/';
const prefix='sql_lesson_catalog_';
const make=({query='?from=premium_catalog',choice=true,qa=false,dnt=false,gpc=false,oldReel=false,origin='https://free.itzukan.com',storageFail=false}={})=>{
 const events=[],handlers=new Map(),ss=new Map(),state={choice};
 if(oldReel)ss.set('itzukan_sql_reel_trial',String(Date.now()));
 const emit=(k,e={})=>(handlers.get(k)||[]).forEach(f=>f(e));
 const anchor=(location,hash='')=>({href:paid+hash,dataset:{clickLocation:location},addEventListener(k,f){this[k]=f}});
 const first=anchor('sql_demo_first_correct','#sql30CurriculumTitle'),complete=anchor('sql_demo_complete');
 const win={itzukanAnalyticsConsent:()=>state.choice,itzukanAnalyticsOptOut:qa,gtag:(...args)=>events.push(args),addEventListener(k,f){handlers.set(k,[...(handlers.get(k)||[]),f])}};
 const sandbox={window:win,navigator:{doNotTrack:dnt?'1':'0',globalPrivacyControl:gpc},location:{search:query,origin},document:{querySelector:x=>x.includes('trialFirstCorrect')?first:complete},sessionStorage:{getItem:k=>{if(storageFail)throw Error();return ss.get(k)||null},setItem:(k,v)=>{if(storageFail)throw Error();ss.set(k,v)},removeItem:k=>ss.delete(k)},URL,URLSearchParams,Date};
 vm.runInNewContext(src,sandbox);
 return {first,complete,events,ss,state,emit,learn:name=>emit('itzukan:learning',{detail:{name}})};
}
let a=make({oldReel:true});
assert.equal(a.first.href,paid+'?sql_lesson=catalog#sql30CurriculumTitle');
assert.equal(a.complete.href,paid+'?sql_lesson=catalog');
assert.equal(a.ss.has('itzukan_sql_reel_trial'),false);
for(const x of ['sql_run','sql_run','sql_correct','sql_correct','sql_demo_finished'])a.learn(x);
a.first.click();a.complete.click();
assert.deepEqual(a.events.map(x=>x[1]),['trial_view','first_run','first_ok','trial_complete','paid_click','paid_click'].map(x=>prefix+x));
assert.equal(a.events[4][2].click_location,'sql_demo_first_correct');
assert.equal(a.events[5][2].click_location,'sql_demo_complete');
assert.ok(a.events.every(e=>e[1].length<=40));
for (const opts of [{choice:false},{qa:true},{dnt:true},{gpc:true},{query:'?from=premium_catalog&utm_source=itzukan_qa'},{query:'?from=premium_catalog&utm_medium=qa'},{origin:'http://localhost'}]) {
 const x=make(opts); x.learn('sql_run'); x.learn('sql_correct'); x.learn('sql_demo_finished'); x.first.click?.();x.complete.click?.();assert.equal(x.events.length,0,JSON.stringify(opts));
 if(opts.qa||opts.dnt||opts.gpc||opts.query)assert.match(x.complete.href,/it_admin=1/);
}
let b=make({choice:false});b.learn('sql_run');b.state.choice=true;b.emit('itzukan:sql-consent');b.emit('itzukan:sql-consent');b.learn('sql_run');b.learn('sql_correct');b.state.choice=false;b.learn('sql_demo_finished');b.complete.click();assert.deepEqual(b.events.map(x=>x[1]),['trial_view','first_run','first_ok'].map(x=>prefix+x));
for(const [q,tag] of [['?from=sql_intro_group_by','sql_lesson=group_by'],['?from=sql_home','sql_lesson=home'],['?from=not-a-real-source','sql_lesson=untagged'],['?utm_source=instagram&utm_medium=social&utm_campaign=sql_trial_reel&utm_content=profile_link','utm_campaign=sql_trial_reel']]){
 const x=make({query:q});assert.ok(x.complete.href.includes(tag),q);assert.ok(x.events.every(e=>!e[1].startsWith(prefix)));
}
let f=make({storageFail:true});f.learn('sql_run');f.learn('sql_run');assert.equal(f.events.filter(e=>e[1]===prefix+'first_run').length,1);
// The normalization lesson must not inherit a recent SQL Reel campaign.
const normPrefix='sql_lesson_normalization_';
for (const oldReel of [false,true]) {
 const n=make({query:'?from=sql_intro_normalization',oldReel});
 assert.equal(n.first.href,paid+'?sql_lesson=normalization#sql30CurriculumTitle');
 assert.equal(n.complete.href,paid+'?sql_lesson=normalization');
 assert.equal(n.ss.has('itzukan_sql_reel_trial'),false);
 for(const event of ['sql_run','sql_run','sql_correct','sql_correct','sql_demo_finished']) n.learn(event);
 n.first.click(); n.complete.click();
 assert.deepEqual(n.events.map(x=>x[1]),['trial_view','first_run','first_ok','trial_complete','paid_click','paid_click'].map(x=>normPrefix+x));
 assert.deepEqual(n.events.filter(x=>x[1]===normPrefix+'paid_click').map(x=>x[2].click_location),['sql_demo_first_correct','sql_demo_complete']);
 assert.ok(n.events.every(x=>x[1].length<=40));
}
for (const opts of [{choice:false},{qa:true},{dnt:true},{gpc:true},{origin:'http://localhost'}]) {
 const n=make({query:'?from=sql_intro_normalization',oldReel:true,...opts});
 n.learn('sql_run'); n.learn('sql_correct'); n.learn('sql_demo_finished'); n.first.click?.(); n.complete.click?.();
 assert.equal(n.events.length,0);
 assert.equal(n.ss.has('itzukan_sql_reel_trial'),false);
}
// The understanding diagnostic uses the same consent and separation as the lesson funnels.
for (const oldReel of [false,true]) {
 const d=make({query:'?from=understanding_join&mission=11',oldReel});
 assert.equal(d.first.href,paid+'?sql_lesson=diag_join#sql30CurriculumTitle');
 assert.equal(d.complete.href,paid+'?sql_lesson=diag_join');
 assert.equal(d.ss.has('itzukan_sql_reel_trial'),false);
 for(const event of ['sql_run','sql_run','sql_correct','sql_correct','sql_demo_finished'])d.learn(event);
 d.first.click();d.complete.click();
 assert.deepEqual(d.events.map(x=>x[1]),['trial_view','first_run','first_ok','trial_complete','paid_click','paid_click'].map(x=>'sql_lesson_diag_join_'+x));
 assert.deepEqual(d.events.filter(x=>x[1]==='sql_lesson_diag_join_paid_click').map(x=>x[2].click_location),['sql_demo_first_correct','sql_demo_complete']);
 assert.ok(d.events.every(x=>x[1].length<=40));
}
for (const opts of [{choice:false},{qa:true},{dnt:true},{gpc:true},{origin:'http://localhost'},{query:'?from=understanding_join&utm_medium=qa'}]) {
 const d=make({query:'?from=understanding_join&mission=11',oldReel:true,...opts});
 d.learn('sql_run');d.learn('sql_correct');d.learn('sql_demo_finished');d.first.click?.();d.complete.click?.();assert.equal(d.events.length,0);
 assert.equal(d.ss.has('itzukan_sql_reel_trial'),false);
}
console.log('PASS catalogue and normalization source, stale reel, full funnel events, both offers, duplicates, consent/withdrawal, admin/QA/DNT/GPC/local, legacy sources, storage failure');
