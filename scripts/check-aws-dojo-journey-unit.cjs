/* Pure Node test for journey gate and event invariants, with no network or browser. */
const assert = require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const code=fs.readFileSync('assets/analytics.js','utf8');
const clf='aws-cloud-practitioner', saa='aws-solutions-architect-associate';
const scope='itzukan_dojo_analytics_v1', dayKey=exam=>'itzukan.dojo.answer-day.v1.'+exam;
const globalScope='itzukan_analytics_choice_v1';
function harness({exam=clf,choice='',query='',signal,origin='https://free.itzukan.com',prev}={}){
 const path='/materials/'+exam+'/practice/';
 const location=new URL(origin+path+query);
 const listeners={};
 const sample={open:false,addEventListener(k,f){listeners['sample:'+k]=f;}};
 const document={
  referrer:'',body:{dataset:{}},currentScript:{dataset:{dojoExam:exam}},
  querySelector:()=>null,getElementById:()=>exam===clf?sample:null,
  addEventListener:()=>{},createElement:()=>({}),head:{appendChild(){}}
 };
 function storage(){const entries=new Map();return {getItem:k=>entries.get(k)??null,setItem:(k,v)=>entries.set(k,String(v)),removeItem:k=>entries.delete(k)};}
 const localStorage=storage(),sessionStorage=storage();
 if(choice)localStorage.setItem(scope,choice);
 if(prev)localStorage.setItem(dayKey(exam),prev);
 const window={location,localStorage,sessionStorage,addEventListener:(k,f)=>listeners[k]=f};
 const navigator={globalPrivacyControl:signal==='gpc',doNotTrack:signal==='dnt'?'1':'0'};
 vm.runInNewContext(code,{URL,URLSearchParams,window,location,document,localStorage,sessionStorage,navigator});
 const names=()=>Array.from(window.dataLayer||[]).filter(x=>x[0]==='event' && (/^dojo_(journey|sample)_/.test(x[1]))).map(x=>{
  assert.deepEqual(JSON.parse(JSON.stringify(x[2])), {exam_id:exam,dojo_mode:x[1].startsWith('dojo_sample')?'sample':'public',page_location:origin+path,page_referrer:'',page_title:exam});
  return x[1].replace('dojo_journey_','');
 });
 const change=(choice,k=scope)=>{localStorage.setItem(k,choice);listeners['itzukan:analytics-preferences']?.();};
 const journey=window.itzukanDojoJourney;
 return {journey,names,change,sample,localStorage,window,open:()=>{sample.open=true;listeners['sample:toggle']?.();}};
}
const expect=(h,a)=>assert.deepEqual(h.names(),a);
{
 const h=harness();h.open();h.journey.sampleAnswered();h.journey.start();h.journey.answered();h.journey.complete();expect(h,[]);
 h.change('granted');expect(h,['visit']);h.journey.sampleAnswered();h.journey.sampleAnswered();
 expect(h,['visit','dojo_sample_open','dojo_sample_answer']);h.journey.start();h.journey.answered();h.journey.answered();h.journey.complete();h.journey.complete();
 expect(h,['visit','dojo_sample_open','dojo_sample_answer','start','first_answer','active_day','complete']);
 h.journey.start();h.journey.answered();h.journey.complete();
 expect(h,['visit','dojo_sample_open','dojo_sample_answer','start','first_answer','active_day','complete','start','first_answer','complete']);
}
{
 const h=harness({choice:'granted',exam:saa,prev:'2000-01-01'});h.journey.resumed();h.journey.answered();h.journey.complete();
 expect(h,['visit','resume','active_day','return_answer']);
 h.journey.start();h.journey.answered();h.change('denied');assert.equal(h.localStorage.getItem(dayKey(saa)),null);h.change('granted');h.journey.complete();
 expect(h,['visit','resume','active_day','return_answer','start','first_answer']);
 h.journey.start();h.journey.answered();h.journey.abandon();h.journey.complete();
 expect(h,['visit','resume','active_day','return_answer','start','first_answer','start','first_answer','active_day']);
}
for(const option of [{choice:'denied'},{query:'?utm_medium=qa'},{query:'?it_admin=1'},{signal:'dnt'},{signal:'gpc'},{origin:'http://localhost'}]){
 const h=harness({choice:'granted',...option});h.journey?.start();h.journey?.answered();h.journey?.complete();h.open();h.journey?.sampleAnswered();
 expect(h,[]);
}
{
 const h=harness({choice:'granted',exam:'aws-developer-associate'});assert.equal(h.journey,undefined);h.window.itzukanDojoAnswered();assert.ok(h.window.dataLayer.some(x=>x[1]==='dojo_first_answer'));
}
console.log('PASS all isolated analytics gates, payloads, once-per-round, resume, return day, withdrawal, sample and non-pilot checks');
