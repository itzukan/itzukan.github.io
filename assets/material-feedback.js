(function(){
'use strict';
var m=location.pathname.match(/^\/materials\/(network|api|api-key|sql|security|html-javascript|git)\//);
var explicit=document.querySelector('[data-feedback-material]')?.dataset.feedbackMaterial;
if(!m&&!explicit)return;
var demo=m?.[1]==='sql'&&location.pathname.includes('/training-demo/');
var playground=m?.[1]==='sql'&&location.pathname.includes('/playground/');
var gitTrial=m?.[1]==='git'&&location.pathname.includes('/trial/');
var material_id=explicit||(demo?'sql-demo':playground?'sql-playground':gitTrial?'git-trial':m[1]+'-intro');
function emit(name,extra){if(window.itzukanAnalyticsOptOut || window['ga-disable-G-J0PDHL2KZL'])return;if(typeof window.gtag==='function')window.gtag('event',name,Object.assign({material_id:material_id},extra||{}));}
var box=document.createElement('section');box.setAttribute('aria-label','教材のフィードバック');
box.style.cssText='max-width:760px;margin:32px auto;padding:24px;background:var(--display-surface,#142239);color:var(--display-ink,#f8fafc);border:1px solid var(--display-border,#334761);border-radius:16px;font:16px/1.7 system-ui,sans-serif';
var h=document.createElement('h2');h.textContent='教材の感想を教えてください';box.append(h);
var p=document.createElement('p');p.textContent='匿名・2問だけ。教材の改善に使います。';box.append(p);
var form=document.createElement('form');
function question(title,name,choices){var field=document.createElement('fieldset');field.style.cssText='border:0;padding:8px 0';var legend=document.createElement('legend');legend.textContent=title;field.append(legend);choices.forEach(function(c){var label=document.createElement('label');label.style.cssText='display:block;margin:7px 0';var input=document.createElement('input');input.type='radio';input.name=name;input.value=c[0];input.required=true;label.append(input,document.createTextNode(' '+c[1]));field.append(label);});form.append(field);}
question('役に立ちましたか？','helpfulness',[['helpful','役に立った'],['neutral','普通'],['not_helpful','役に立たなかった']]);
question('難易度はどうでしたか？','difficulty',[['easy','簡単すぎた'],['just_right','ちょうどよかった'],['hard','難しかった']]);
var submit=document.createElement('button');submit.type='submit';submit.textContent='匿名で回答する';submit.style.cssText='padding:12px 20px;background:var(--display-solid-action,#0891b2);color:white;border:0;border-radius:10px;cursor:pointer';form.append(submit);
var comment=document.createElement('div');comment.style.cssText='margin:16px 0;padding:14px;border:1px solid #334761;border-radius:10px';var commentLabel=document.createElement('p');commentLabel.textContent='ご意見・ご要望（任意）';commentLabel.style.cssText='font-weight:600;margin:0 0 8px';var commentLink=document.createElement('a');commentLink.href='https://docs.google.com/forms/d/e/1FAIpQLSeaO0WpxR7a0r2RlXo9MyA-9mh5cVbe6ruD6P-G4c0lglzu5A/viewform?usp=pp_url&entry.1974892640='+encodeURIComponent(material_id);commentLink.target='_blank';commentLink.rel='noopener noreferrer';commentLink.textContent='コメントを送る（Googleフォーム）';commentLink.style.cssText='color:var(--display-link,#67e8f9);text-decoration:underline';var commentNote=document.createElement('p');commentNote.textContent='コメントは任意です。別画面のGoogleフォームから送信できます。';commentNote.style.cssText='font-size:13px;margin:8px 0 0';comment.append(commentLabel,commentLink,commentNote);form.append(comment);
var privacy=document.createElement('p');privacy.textContent='名前・メールアドレスは送信しません。';privacy.style.fontSize='13px';form.append(privacy);box.append(form);
form.onsubmit=function(e){e.preventDefault();var f=new FormData(form),help=f.get('helpfulness'),diff=f.get('difficulty');if(!['helpful','neutral','not_helpful'].includes(help)||!['easy','just_right','hard'].includes(diff))return;emit('feedback_submit',{helpfulness:help,difficulty:diff});form.textContent='回答ありがとうございました！';};
var main=document.querySelector('main')||document.body;var next=main.querySelector('.itz-next');var footer=main.querySelector('footer');if(next)main.insertBefore(box,next);else if(footer)main.insertBefore(box,footer);else main.append(box);
if(demo){box.hidden=true;try{var done=JSON.parse(localStorage.getItem('itzukan-sql-course-preview-completed-v1')||'[]');box.hidden=![8,11,14].every(function(n){return done.includes(n);});}catch(e){}}
window.addEventListener('itzukan:learning',function(e){var d=e.detail||{};if(!demo||!['sql_run','sql_correct','sql_demo_complete'].includes(d.name)||![8,11,14].includes(Number(d.mission_id)))return;emit(d.name,{mission_id:Number(d.mission_id)});if(d.name==='sql_demo_complete')box.hidden=false;});
})();
