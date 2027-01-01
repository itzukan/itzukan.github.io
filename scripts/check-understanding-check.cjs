'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..');
let state={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'assets/understanding-check-data.js'),'utf8'),state);
const bank=state.window.itzukanUnderstandingBank;assert.equal(bank.length,3);
const names=new Set;for(const t of bank){assert(!names.has(t.id));names.add(t.id);assert.equal(new Set([t.stem,t.retest,t.retry.retest]).size,3);for(const [choices,key] of [[t.opts,t.ans],[t.reOpts,t.reAns],[t.retry.reOpts,t.retry.reAns]]){assert.equal(choices.length,4);assert.equal(new Set(choices).size,4);assert(key>=0&&key<4)}assert(fs.existsSync(path.join(root,t.lesson.slice(1),'index.html')))}
const expectedRoutes={
  raid:'/materials/topics/ransomware-backup/#backup-321-title',
  join:'/materials/sql/training-demo/?mission=11&from=understanding_join',
  kms:'/materials/aws-solutions-architect-associate/practice/#ipa-public'
};
for(const t of bank){
  assert.equal(t.nextFree.url,expectedRoutes[t.id]);
  assert(t.nextFree.title&&t.nextFree.detail&&t.nextFree.label);
  const url=new URL(t.nextFree.url,'https://free.itzukan.com');
  assert.equal(url.origin,'https://free.itzukan.com');
  const html=fs.readFileSync(path.join(root,url.pathname.slice(1),'index.html'),'utf8');
  if(url.hash)assert(html.includes('id="'+url.hash.slice(1)+'"'));
  if(t.id==='join')assert.equal(url.searchParams.get('mission'),'11');
}
const script=fs.readFileSync(path.join(root,'assets/understanding-check.js'),'utf8');
const track=script.slice(script.indexOf('function track(name)'),script.indexOf('function renderSteps'));
function fixture({choice='granted',origin='https://free.itzukan.com',optout=false,dnt='0',gpc=false,query='',ready='complete',event='understanding_start'}={}){let sent=[],callbacks=[];let ctx={topic:bank[0],location:{origin,search:query},navigator:{doNotTrack:dnt,globalPrivacyControl:gpc},localStorage:{getItem:()=>choice},URLSearchParams,window:{itzukanAnalyticsOptOut:optout,gtag:(...args)=>sent.push(args)},document:{readyState:ready,addEventListener:(name,fn,opts)=>{assert.equal(name,'DOMContentLoaded');assert(opts.once);callbacks.push(fn)}}};vm.runInNewContext(track+'\ntrack('+JSON.stringify(event)+');',ctx);return{sent,callbacks,ctx}}
let f=fixture();assert.equal(f.sent.length,1);assert.equal(f.sent[0][1],'understanding_start');assert.equal(f.sent[0][2].material_id,'understanding-raid');
for(const opts of [{choice:'denied'},{choice:null},{origin:'http://localhost'},{optout:true},{dnt:'1'},{gpc:true},{query:'?utm_medium=qa'},{query:'?utm_source=ITZUKAN_QA'},{query:'?it_admin=1'}])assert.equal(fixture(opts).sent.length,0);
const nextEvent='understanding_next_free_click';
const next=fixture({event:nextEvent});assert.equal(next.sent.length,1);assert.equal(next.sent[0][1],nextEvent);assert.deepEqual(Object.keys(next.sent[0][2]).sort(),['learning_route','material_id']);
for(const opts of [{choice:'denied'},{choice:null},{origin:'http://localhost'},{optout:true},{dnt:'1'},{gpc:true},{query:'?utm_medium=qa'},{query:'?utm_source=ITZUKAN_QA'},{query:'?it_admin=1'}])assert.equal(fixture({...opts,event:nextEvent}).sent.length,0);
assert(script.indexOf("'+drawNextFree()+'")<script.indexOf('<section class="panel pack">'));
// Final misses are review-only; keep the original retest and success gates.
function play(topic){
  let listener,html='',sent=[];
  const app={get innerHTML(){return html},set innerHTML(v){html=v},addEventListener:(event,fn)=>listener=fn,querySelectorAll:()=>[]};
  const home={hidden:true,addEventListener:()=>{}},grade={disabled:true};
  const {ctx}=fixture();
  Object.assign(ctx,{document:{readyState:'complete',getElementById:id=>({app,home,grade}[id])},location:{origin:'https://free.itzukan.com',search:'?topic='+topic.id}});
  ctx.window.itzukanUnderstandingBank=bank;
  ctx.window.gtag=(kind,name,props)=>sent.push([name,props]);
  ctx.window.scrollTo=()=>{};
  vm.runInNewContext(script,ctx);
  const click=({id='',dataset={},nextFree=false})=>listener({target:{closest:s=>s==='a[data-next-free]'?(nextFree?{}:null):{id,dataset}}});
  const answer=index=>{click({dataset:{option:String(index)}});click({id:'grade'});};
  return{answer,click,html:()=>html,names:()=>sent.map(([n])=>n)};
}
for(const t of bank){
  const wrong=n=>(n+1)%4;
  for(const diagnosticAnswer of [t.ans,wrong(t.ans)]){
    const m=play(t);
    m.answer(diagnosticAnswer);
    assert(m.html().includes('無料の再テストに進む'));
    assert(!m.html().includes('まず、図でしくみを確認しよう'));
    m.click({id:'retest'});
    m.answer(wrong(t.reAns));
    assert(m.html().includes('別の初見問題で再テストする'));
    assert(!m.html().includes('まず、図でしくみを確認しよう'));
    m.click({id:'retest'});
    m.answer(wrong(t.retry.reAns));
    assert.match(m.html(),new RegExp('<a class="btn mobile-full" href="'+t.lesson+'"'));
    assert(m.html().includes('まず、図でしくみを確認しよう'));
    assert(m.html().includes('<button class="btn secondary mobile-full" id="choose-again">テーマ選択に戻る'));
    for(const text of ['図解を読んだら、条件を変えた初見問題で理解を確認できます。','data-next-free','id="pack"','id="retest"'])assert(!m.html().includes(text),text);
    assert.deepEqual(m.names(),['understanding_start',diagnosticAnswer===t.ans?'understanding_initial_correct':'understanding_initial_incorrect','understanding_retest_incorrect','understanding_retest_incorrect']);
    // Even a click on the success-only selector in a non-success state cannot emit it.
    m.click({nextFree:true});
    assert(!m.names().includes(nextEvent));
    m.click({id:'choose-again'});
    assert.equal((m.html().match(/data-start=/g)||[]).length,3);
  }
  for(const second of [false,true]){
    const m=play(t);
    m.answer(wrong(t.ans));m.click({id:'retest'});
    m.answer(second?wrong(t.reAns):t.reAns);
    if(second){m.click({id:'retest'});m.answer(t.retry.reAns);}
    assert(m.html().includes('✓ 再テスト正解！'));
    assert(m.html().includes('data-next-free href="'+t.nextFree.url.replaceAll('&','&amp;')+'"'));
    assert(m.html().includes('id="pack"'));
    m.click({nextFree:true});
    assert.equal(m.names().filter(n=>n===nextEvent).length,1);
    m.click({id:'pack'});
    assert(m.html().includes('現在は購入できません'));
    assert.equal(m.names().at(-1),'understanding_pack_view');
  }
}
let late=fixture({ready:'loading'});assert.equal(late.sent.length,0);late.ctx.topic=bank[1];late.callbacks[0]();assert.equal(late.sent[0][2].material_id,'understanding-raid');
console.log('PASS three topics/9 independent question stems, unique options, related lessons, event consent and QA suppression, initial deferred start, final-miss and success flows');
