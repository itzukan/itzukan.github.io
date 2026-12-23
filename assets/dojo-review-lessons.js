(() => {
  'use strict';
  const aws = ['aws-cloud-practitioner', 'aws-solutions-architect-associate'];
  const ip = ['it-passport'];
  const paths = new Map([
    ...['aws-shared-responsibility','aws-region-az','aws-storage-s3-ebs-efs','aws-cloudwatch-cloudtrail-config','aws-budgets-cost-explorer'].map(s => ['/materials/topics/'+s+'/', ['topic-'+s, aws]]),
    ...['byod-rpa-bpm-bpr','maximin-strategy','pki-certificate-authority','malware-prevention-recovery'].map(s => ['/materials/topics/'+s+'/', ['topic-'+s,ip]]),
    ['/materials/it-passport/raid-0-1/', ['it-passport-raid-0-1',ip]]
  ]);
  const pathname=location.pathname.replace(/\/index\.html$/, '/');
  const examIds=[...aws,...ip];
  const exam=examIds.find(name => pathname === '/materials/'+name+'/practice/');
  const lesson=paths.get(pathname);
  const query=new URLSearchParams(location.search);
  const from=lesson?.[1].includes(query.get('from_dojo')) ? query.get('from_dojo') : null;
  const key='itzukan.dojo.review-return.v1';
  const qa=query.get('utm_source')?.toLowerCase()==='itzukan_qa'||query.get('utm_medium')?.toLowerCase()==='qa';
  function allowed() {
    try {
      return ['https://free.itzukan.com','https://itzukan.github.io'].includes(location.origin)
        && !qa && query.get('it_admin')!=='1' && localStorage.getItem('itzukan_ga4_admin_optout')!=='1'
        && !window.itzukanAnalyticsOptOut && navigator.globalPrivacyControl!==true && navigator.doNotTrack!=='1'
        && sessionStorage.getItem('itzukan_api_trial_source')!=='itzukan_qa'
        && localStorage.getItem('itzukan_dojo_analytics_v1')==='granted'
        && localStorage.getItem('itzukan_analytics_choice_v1')==='granted';
    } catch {return false;}
  }
  function clear() { try{sessionStorage.removeItem(key)}catch{} }
  function emit(name,scope,material){
    if(!allowed()||typeof window.gtag!=='function')return false;
    const canonical=exam?'/materials/'+exam+'/practice/':pathname;
    window.gtag('event',name,{exam_id:scope,lesson_id:material,page_location:location.origin+canonical,page_title:exam||material,page_referrer:''});
    return true;
  }
  function keepQA(url){
    if(qa){url.searchParams.set('utm_source','itzukan_qa');url.searchParams.set('utm_medium','qa');}
    if(query.get('it_admin')==='1')url.searchParams.set('it_admin','1');
    return url;
  }
  // At most one marker for a deliberate return; only a successful post-return answer consumes it.
  // No question ID, score, choice or user identifier is stored or transmitted.
  function readMarker() {
    try {
      const m=JSON.parse(sessionStorage.getItem(key));
      if(!m||m.exam!==exam||!paths.has(m.path)||!paths.get(m.path)[1].includes(m.exam)||Date.now()-m.at>30*60*1000||Date.now()<m.at){clear();return null;}
      return m;
    }catch{clear();return null;}
  }
  if(exam){
    window.itzukanPrepareReviewLink=(value)=>{
      const u=new URL(value,location.origin);
      const target=paths.get(u.pathname);
      if(u.origin!==location.origin||!target?.[1].includes(exam))return value;
      u.searchParams.set('from_dojo',exam);
      return keepQA(u).pathname+u.search+u.hash;
    };
    document.addEventListener('click', e=>{
      const link=e.target.closest?.('#ipa-study');
      if(!link||link.hidden)return;
      const u=new URL(link.href,location.origin), target=paths.get(u.pathname);
      if(u.origin===location.origin&&target?.[1].includes(exam)&&u.searchParams.get('from_dojo')===exam)emit('dojo_review_open',exam,target[0]);
    });
    window.itzukanReviewAnswered=()=>{
      if(!allowed()){clear();return;}
      const m=readMarker();
      if(m&&emit('dojo_review_return_answer',exam,paths.get(m.path)[0]))clear();
    };
  }
  if(lesson&&from){
    const list=document.querySelector('.dojo-review-return-list');
    const links=[...document.querySelectorAll('a.dojo-review-return')];
    // Prioritize the qualification the learner came from; do not replace existing destinations.
    for(const link of links){
      const e=link.dataset.reviewExam;
      if(e===from){
        if(list && link.parentElement?.parentElement===list)list.prepend(link.parentElement);
        link.textContent='元の道場へ戻る（続きから） →';
      }
      const u=keepQA(new URL(link.href,location.origin));link.href=u.pathname+u.search+u.hash;
    }
    let checked=false;
    document.addEventListener('submit',e=>{
      const form=e.target;
      if(!checked&&form.matches?.('form[data-answer]')&&form.querySelector('input[name="answer"]:checked')){
        checked=emit('dojo_review_check',from,lesson[0]);
      }
    });
    document.addEventListener('click', e=>{
      const link=e.target.closest?.('a.dojo-review-return[data-review-exam]');
      if(!link||link.dataset.reviewExam!==from)return;
      if(emit('dojo_review_return_click',from,lesson[0])){
        try{sessionStorage.setItem(key,JSON.stringify({exam:from,path:pathname,at:Date.now()}));}catch{}
      }else clear();
    });
  }
  window.addEventListener('itzukan:analytics-preferences',()=>{if(!allowed())clear();});
  window.addEventListener('storage',()=>{if(!allowed())clear();});
})();
