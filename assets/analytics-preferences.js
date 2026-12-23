/* IT図鑑無料版 scoped privacy controls. Never owns the measurement tag. */
(() => {
  'use strict';
  const keys = {
    general: 'itzukan_analytics_choice_v1',
    dojo: 'itzukan_dojo_analytics_v1',
    ap: 'itzukan_ap_practice_analytics_consent_v1',
    sql: 'itzukan_sql_trial_analytics_consent_v1'
  };
  const labels = {dojo:'資格道場', ap:'応用情報の過去問演習', sql:'SQL無料体験'};
  const scopeSettings = [...document.querySelectorAll('[data-itz-privacy-scope]')];
  const analytics = document.querySelector('script[src^="/assets/analytics.js"]');
  const path = location.pathname;
  const policy = path === '/privacy.html';

  function scopeForRoute() {
    if (!analytics) return null;
    if (/^\/materials\/ap\/practice(?:\/|\/index\.html)$/.test(path)) return 'ap';
    if (/^\/materials\/sql\/training-demo(?:\/|\/index\.html)$/.test(path)) return 'sql';
    const exam = analytics.dataset.dojoExam;
    if (!exam) return 'general';
    if (!/^[a-z0-9-]+$/.test(exam)) return null;
    const root = '/materials/' + exam + '/practice/';
    return path === root || path === root+'index.html' ? 'dojo' : null;
  }

  const scope = scopeForRoute();
  const scopedSignal = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  function isQa() {
    const params = new URLSearchParams(location.search);
    if (params.get('utm_source')?.trim().toLowerCase() === 'itzukan_qa' || params.get('utm_medium')?.trim().toLowerCase() === 'qa') return true;
    if (scope === 'dojo' || scope === 'ap') {
      try { return sessionStorage.getItem('itzukan_api_trial_source') === 'itzukan_qa'; } catch {}
    }
    return false;
  }
  const exerciseViews = ['#exercise','#ipa-run','#exam-exercise','#exam-review-exercise']
    .map(selector => document.querySelector(selector)).filter(Boolean);
  let banner, failed = false, focusBeforeBanner;
  const read = () => {
    try { return Object.fromEntries(Object.entries(keys).map(([name,key]) => [name,localStorage.getItem(key)])); }
    catch { return null; }
  };
  const valid = value => value === 'granted' || value === 'denied';

  function removeBanner(restoreFocus) {
    if (!banner) return;
    const focused = banner.contains(document.activeElement);
    banner.remove();
    banner = undefined;
    if (restoreFocus && focused) {
      let next = focusBeforeBanner;
      if (!next?.isConnected || next === document.body) {
        next = document.querySelector('main');
        if (next && !next.hasAttribute('tabindex')) next.setAttribute('tabindex', '-1');
      }
      next?.focus({preventScroll:true});
    }
  }

  function wire(node, name) {
    for (const button of node.querySelectorAll('button[data-itz-analytics-choice]')) {
      button.addEventListener('click', () => {
        const choice = button.dataset.itzAnalyticsChoice;
        if (!valid(choice) || !Object.hasOwn(keys,name)) return;
        const status = node.querySelector('[data-itz-analytics-status]');
        try {
          localStorage.setItem(keys[name],choice);
          // Remove the pilot's local day markers on explicit withdrawal.
          if (choice === 'denied' && (name === 'general' || name === 'dojo')) {
            for (const exam of ['aws-cloud-practitioner', 'aws-solutions-architect-associate']) {
              try { localStorage.removeItem('itzukan.dojo.answer-day.v1.' + exam); } catch {}
            }
          }
          failed = false;
        } catch {
          failed = true;
          status.hidden = false;
          status.textContent = 'このブラウザーに設定を保存できませんでした。';
          return;
        }
        window.dispatchEvent(new Event('itzukan:analytics-preferences'));
        render();
      });
    }
  }

  // Long tables may make a mobile page's layout viewport wider than its visible viewport.
  function fitVisibleViewport() {
    if (!banner) return;
    const v = window.visualViewport;
    const insets = v ? [v.offsetLeft, innerWidth - v.width - v.offsetLeft, innerHeight - v.height - v.offsetTop] : [0,0,0];
    for (const [i,edge] of ['left','right','bottom'].entries()) {
      banner.style.setProperty('--itz-visible-' + edge, Math.max(0,insets[i]) + 'px');
    }
  }

  function mountBanner() {
    if (banner) return;
    focusBeforeBanner = document.activeElement;
    banner = document.createElement('section');
    banner.className = 'itz-consent-banner';
    banner.setAttribute('aria-labelledby','itz-consent-title');
    const general = scope === 'general';
    // These strings are fixed local copy, not URL values or user inputs.
    const title = general ? 'アクセス解析について' : labels[scope] + 'のアクセス解析';
    const copy = general
      ? '通常ページでは、選択前も Google アナリティクスで閲覧を集計します。拒否すると、この無料サイトの計測を停止します。'
      : 'この演習の利用状況は、許可した場合のみ Google アナリティクスで集計します。拒否しても演習できます。';
    banner.innerHTML = '<div class="itz-consent-copy"><h2 id="itz-consent-title">'+title+'</h2><p>'+copy+
      '</p><a href="/privacy.html#analytics">プライバシーポリシー</a><p data-itz-analytics-status role="status" hidden></p></div>'+
      '<div class="itz-consent-actions"><button type="button" data-itz-analytics-choice="granted">許可する</button>'+
      '<button type="button" data-itz-analytics-choice="denied">許可しない</button></div>';
    document.body.appendChild(banner);
    fitVisibleViewport();
    // Trial content renders after defer; its intrinsic width can expand the layout viewport without a visual resize event.
    requestAnimationFrame(fitVisibleViewport);
    setTimeout(fitVisibleViewport, 160);
    setTimeout(fitVisibleViewport, 480);
    wire(banner,scope);
  }

  function render() {
    const values = read();
    for (const node of scopeSettings) {
      const name = node.dataset.itzPrivacyScope;
      if (!Object.hasOwn(keys,name)) continue;
      const status = node.querySelector('[data-itz-analytics-status]');
      const allow = node.querySelector('[data-itz-analytics-choice="granted"]');
      const deny = node.querySelector('[data-itz-analytics-choice="denied"]');
      const inheritedBlock = name !== 'general' && values?.general === 'denied';
      const signal = name !== 'general' && scopedSignal();
      allow.disabled = !values || inheritedBlock || signal;
      deny.disabled = !values;
      if (!values) status.textContent = 'ブラウザーに設定を保存できません。';
      else if (inheritedBlock) status.textContent = 'サイト全体で拒否中（この演習の選択は保持されています）';
      else if (signal) status.textContent = 'ブラウザーの設定により無効';
      else if (name === 'general') {
        status.textContent = values.general === 'denied' ? '無料サイト全体の計測：オフ'
          : values.general === 'granted' ? '通常ページの計測：許可済み' : '通常ページの計測：有効（未選択）';
      } else {
        status.textContent = values[name] === 'granted' ? 'この演習の計測：許可済み' : 'この演習の計測：オフ';
      }
    }
    const inExercise = exerciseViews.some(node => !node.hidden);
    const eligible = !policy && scope && values && values.general !== 'denied' &&
      !valid(values[scope]) && !window.itzukanAnalyticsOptOut &&
      (scope === 'general' || (!scopedSignal() && !isQa()));
    if (eligible && !inExercise) mountBanner();
    else if (inExercise || !failed) removeBanner(!inExercise);
  }

  for (const node of scopeSettings) wire(node,node.dataset.itzPrivacyScope);
  for (const view of exerciseViews) {
    new MutationObserver(render).observe(view,{attributes:true,attributeFilter:['hidden']});
  }
  window.addEventListener('storage', event => {
    if (event.key === null || Object.values(keys).includes(event.key)) { failed = false; render(); }
  });
  window.addEventListener('pageshow',render);
  window.addEventListener('resize',fitVisibleViewport);
  window.addEventListener('load',fitVisibleViewport,{once:true});
  if (scope === 'sql' && 'ResizeObserver' in window) {
    new ResizeObserver(fitVisibleViewport).observe(document.body);
  }
  window.visualViewport?.addEventListener('resize',fitVisibleViewport);
  window.visualViewport?.addEventListener('scroll',fitVisibleViewport);
  render();
})();
