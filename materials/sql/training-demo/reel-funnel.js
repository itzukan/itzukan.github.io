(() => {
  'use strict';

  const query = new URLSearchParams(location.search);
  const campaign = {
    utm_source: 'instagram',
    utm_medium: 'social',
    utm_campaign: 'sql_trial_reel',
    utm_content: 'profile_link',
  };
  const tagged = Object.entries(campaign).every(([name, value]) => query.get(name) === value);
  const sources = new Map([
    ['sql_intro_primary_foreign_key', 'keys'],
    ['sql_intro_normalization', 'normalization'],
    ['sql_intro_left_join', 'left_join'],
    ['understanding_join', 'diag_join'],
    ['sql_left_join_on_where', 'on_where'],
    ['sql_index_search_update', 'index_search_update'],
    ['sql_intro_group_by', 'group_by'],
    ['sql_where_having', 'where_having'],
    ['sql_monthly_sales', 'monthly_sales'],
    ['sql_home', 'home'],
    ['premium_catalog', 'catalog'],
  ]);
  const source = sources.get(query.get('from'));
  const storageKey = 'itzukan_sql_reel_trial';
  const qa = window.itzukanAnalyticsOptOut || query.get('utm_medium') === 'qa' ||
    query.get('utm_source') === 'itzukan_qa' || navigator.globalPrivacyControl || navigator.doNotTrack === '1';
  let active = tagged;
  try {
    if (tagged) sessionStorage.setItem(storageKey, String(Date.now()));
    else if (query.has('utm_source') || query.has('utm_campaign') || source) {
      sessionStorage.removeItem(storageKey);
    }
    else active = Date.now() - Number(sessionStorage.getItem(storageKey)) < 30 * 60 * 1000;
  } catch { /* The tagged landing URL is still usable without storage. */ }

  const completionOffer = document.querySelector('#trialContinuation a');
  const offers = [document.querySelector('#trialFirstCorrect a'), completionOffer];
  for (const offer of offers) {
    const destination = new URL(offer.href);
    if (active) {
      for (const [name, value] of Object.entries(campaign)) destination.searchParams.set(name, value);
    } else {
      destination.searchParams.set('sql_lesson', source || 'untagged');
    }
    if (qa) destination.searchParams.set('it_admin', '1');
    offer.href = destination.href;
  }
  if (qa || location.origin !== 'https://free.itzukan.com') return;

  const permitted = () => window.itzukanAnalyticsConsent?.() === true && typeof window.gtag === 'function';
  const lessonPrefix = source === 'home' ? 'sql_home' : source && `sql_lesson_${source}`;
  const progressPrefix = active ? 'sql_reel' : (lessonPrefix || 'sql_untagged');
  const firstSteps = new Map([
    ['sql_run', 'first_run'],
    ['sql_correct', 'first_ok'],
  ]);
  const trackedSteps = new Set();
  window.addEventListener('itzukan:learning', event => {
    const step = firstSteps.get(event.detail?.name);
    if (!permitted() || !step || trackedSteps.has(step)) return;
    trackedSteps.add(step);

    const eventName = `${progressPrefix}_${step}`;
    const key = `itzukan:sql-trial:${eventName}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch { /* The in-page set still prevents repeat events. */ }
    window.gtag('event', eventName);
  });

  const trackView = name => {
    let sent = false;
    const send = () => { if (!sent && permitted()) { sent = true; window.gtag('event', name); } };
    send();
    window.addEventListener('itzukan:sql-consent', send);
  };
  if (lessonPrefix && !active) {
    const prefix = source === 'index_search_update' ? 'sql_lesson_index' : lessonPrefix;
    const track = step => permitted() && window.gtag('event', `${prefix}_${step}`);
    trackView(prefix + "_trial_view");
    window.addEventListener('itzukan:learning', event => {
      if (event.detail?.name === 'sql_demo_finished') track('trial_complete');
    });
    // Earlier funnels count only the completion offer for historical comparisons.
    const trackedOffers = ['on_where', 'index_search_update', 'catalog', 'normalization', 'diag_join'].includes(source) ? offers : [completionOffer];
    for (const offer of trackedOffers) {
      offer.addEventListener('click', () => {
        if (permitted()) window.gtag('event', `${prefix}_paid_click`, {click_location: offer.dataset.clickLocation});
      });
    }
  }

  if (!active) return;
  trackView('sql_reel_trial_view');
  window.addEventListener('itzukan:learning', event => {
    if (permitted() && event.detail?.name === 'sql_demo_complete') window.gtag('event', 'sql_reel_trial_complete');
  });
  completionOffer.addEventListener('click', () => permitted() && window.gtag('event', 'sql_reel_paid_click'));
})();
