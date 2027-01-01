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
let late=fixture({ready:'loading'});assert.equal(late.sent.length,0);late.ctx.topic=bank[1];late.callbacks[0]();assert.equal(late.sent[0][2].material_id,'understanding-raid');
console.log('PASS three topics/9 independent question stems, unique options, related lessons, event consent and QA suppression, initial deferred start');
