const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),cp=require('node:child_process');
const source=fs.readFileSync('assets/dojo-review-lessons.js','utf8');
const origin='https://free.itzukan.com', clf='aws-cloud-practitioner', path='/materials/topics/aws-shared-responsibility/';
const old=f=>cp.execFileSync('git',['show','HEAD:'+f],{encoding:'utf8'});
let links=0;
for(const f of ['assets/aws-cloud-practitioner-data.js','assets/aws-solutions-architect-associate-data.js']){
 function data(s){let c={window:{}};vm.runInNewContext(s,c);return JSON.parse(JSON.stringify(c.window.itzukanIpaEditions));}
 const a=data(old(f)),b=data(fs.readFileSync(f,'utf8'));
 for(const ed of Object.keys(a)){assert.equal(b[ed].questions.length,a[ed].questions.length);
 for(let i=0;i<a[ed].questions.length;i++){
  let x=a[ed].questions[i],y=b[ed].questions[i];if(!x.url&&y.url){assert.ok(fs.existsSync('.'+y.url+'index.html'));delete y.url;delete y.topic;links++}
  assert.deepEqual(x,y);
 }}
}
const f='assets/it-passport-ipa-public.js';
let a=old(f),b=fs.readFileSync(f,'utf8');
for(const m of a.matchAll(/const (series\w+) = (\[[\s\S]*?\n  \]);/g)){
 let x=JSON.parse(JSON.stringify(vm.runInNewContext(m[2]))),y=JSON.parse(JSON.stringify(vm.runInNewContext(b.match(new RegExp('const '+m[1]+' = (\\[[\\s\\S]*?\\n  \\]);'))[1])));
 assert.equal(y.length,x.length);
 x.forEach((q,i)=>{let s=y[i];if(!q.url&&s.url){assert.ok(fs.existsSync('.'+s.url+'index.html'));delete s.url;delete s.topic;links++}assert.deepEqual(q,s)});
}
assert.equal(links,27);console.log('PASS 27 new review links, all existing public questions/keys/choices/reasons unchanged');

const ls=new Map(),ss=new Map(),events=[];
const storage=m=>({getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)});
function context(url,{granted=true,gpc=false,dnt=false,admin=false}={}){
 ls.set('itzukan_analytics_choice_v1',granted?'granted':'denied');ls.set('itzukan_dojo_analytics_v1',granted?'granted':'denied');
 if(admin)ls.set('itzukan_ga4_admin_optout','1');else ls.delete('itzukan_ga4_admin_optout');
 let l=new URL(url,origin),docListeners={},winListeners={};
 const link={href:origin+'/materials/'+clf+'/practice/',dataset:{reviewExam:clf}};
 const form={matches:()=>true,querySelector:()=>({value:'1'})};
 const document={querySelector:()=>null,querySelectorAll:()=>[link],addEventListener:(n,cb)=>docListeners[n]=cb};
 const window={addEventListener:(n,cb)=>winListeners[n]=cb,gtag:(kind,n,data)=>events.push([n,data])};
 const fake={window,document,URL,URLSearchParams,location:l,localStorage:storage(ls),sessionStorage:storage(ss),navigator:{globalPrivacyControl:gpc,doNotTrack:dnt?'1':'0'},Date,JSON};
 vm.runInNewContext(source,fake);return {window,docListeners,winListeners,link,form};
}
const test=(opts,qs='')=>{
 events.length=0;ss.clear();
 const dojo='/materials/'+clf+'/practice/';
 let c=context(dojo+qs,opts);
 const href=c.window.itzukanPrepareReviewLink(path);
 assert.match(href,/from_dojo=aws-cloud-practitioner/);
 assert.equal(c.window.itzukanPrepareReviewLink('https://example.com/'),'https://example.com/');
 c.docListeners.click({target:{closest:()=>({href:origin+href,hidden:false})}});
 c=context(href,opts);
 c.docListeners.submit({target:c.form});c.docListeners.submit({target:c.form});
 c.docListeners.click({target:{closest:()=>c.link}});
 c=context(dojo+qs,opts);
 c.window.itzukanReviewAnswered();c.window.itzukanReviewAnswered();
 const yes=opts.granted!==false&&!opts.gpc&&!opts.dnt&&!opts.admin&&!qs;
 assert.deepEqual(events.map(e=>e[0]),yes?['dojo_review_open','dojo_review_check','dojo_review_return_click','dojo_review_return_answer']:[]);
 for(let [n,d] of events){assert.equal(d.exam_id,clf);assert.equal(d.lesson_id,'topic-aws-shared-responsibility');assert.equal(d.page_referrer,'');assert.ok(!d.page_location.includes('?'));assert.equal(Object.keys(d).length,5)}
};
test({});test({granted:false});test({gpc:true});test({dnt:true});test({admin:true});test({},'?utm_source=itzukan_qa&utm_medium=qa');console.log('PASS learning funnel event lifecycle, no duplicate sends, denial/GPC/DNT/admin/QA exclusions');
