// Carry only known, non-identifying attribution values to the API trial.
(function () {
  'use strict';
  var storageKey = 'itzukan_api_trial_source';
  var query = new URLSearchParams(window.location.search);
  var source = query.get('utm_source')?.trim().toLowerCase();
  var medium = query.get('utm_medium')?.trim().toLowerCase();
  var referrer = document.referrer ? new URL(document.referrer) : null;
  var referrerHost = referrer?.hostname || '';
  var routeSource = '';
  if (source === 'itzukan_qa' || medium === 'qa') {
    routeSource = 'itzukan_qa';
  } else if (source === 'instagram' || (!source &&
      (referrerHost === 'instagram.com' || referrerHost.endsWith('.instagram.com')))) {
    routeSource = 'instagram';
  } else if (!source && referrer?.origin === window.location.origin) {
    try { routeSource = window.sessionStorage.getItem(storageKey) || ''; } catch (e) {}
  }

  try {
    if (routeSource) window.sessionStorage.setItem(storageKey, routeSource);
    else window.sessionStorage.removeItem(storageKey);
  } catch (e) {}

  if (routeSource !== 'instagram' && routeSource !== 'itzukan_qa') return;
  var link = document.querySelector('a[data-analytics-event="api_trial_click"]');
  if (!link) return;
  var target = new URL(link.href);
  target.searchParams.set('utm_source', routeSource);
  target.searchParams.set('utm_medium', routeSource === 'itzukan_qa' ? 'qa' : 'social');
  target.searchParams.set('utm_campaign', 'api_key_to_trial');
  link.href = target.href;
}());

/* IT図鑑 GA4: opt-out for the administrator's browser.
   Visit /?it_admin=1 once per browser to disable tracking.
   Visit /?it_admin=0 to re-enable tracking.
   Do not add a separate GA4 tag in GTM or HTML. */
(function () {
  'use strict';
  // Keep GA4 off for local, LAN, and other preview origins.
  var origin = window.location.origin;
  if (origin !== 'https://free.itzukan.com' && origin !== 'https://itzukan.github.io') {
    window.itzukanAnalyticsOptOut = true;
    window['ga-disable-G-J0PDHL2KZL'] = true;
    return;
  }

  var key = 'itzukan_ga4_admin_optout';
  var query = new URLSearchParams(window.location.search);
  var setting = query.get('it_admin');
  try {
    if (setting === '1') window.localStorage.setItem(key, '1');
    if (setting === '0') window.localStorage.removeItem(key);
  } catch (e) {
    // Storage may be disabled. URL flag still works for this page.
  }
  var dojoQa = ['it-passport', 'fe', 'fe-b', 'fe-b-security'].includes(document.body.dataset.dojo) &&
    (query.get('utm_source')?.trim().toLowerCase() === 'itzukan_qa' || query.get('utm_medium')?.trim().toLowerCase() === 'qa');
  var excluded = setting === '1' || dojoQa;
  if (setting !== '0' && !excluded) {
    try { excluded = window.localStorage.getItem(key) === '1'; } catch (e) {}
  }
  window.itzukanAnalyticsOptOut = excluded;
  if (excluded) {
    window['ga-disable-G-J0PDHL2KZL'] = true;
    return;
  }

  var sqlTrial = /^\/materials\/sql\/training-demo(?:\/|\/index\.html)$/.test(window.location.pathname);
  var apPractice = /^\/materials\/ap\/practice(?:\/|\/index\.html)$/.test(window.location.pathname);
  // Only the practice directory's static entries supply this attribute.
  var exam = document.currentScript?.dataset.dojoExam;
  var path = '/materials/' + exam + '/practice/';
  if (exam && (!/^[a-z0-9-]+$/.test(exam) ||
      ![path, path + 'index.html'].includes(location.pathname))) return;
  var consentKey = 'itzukan_dojo_analytics_v1';
  function readChoice() {
    try { return localStorage.getItem(consentKey) === 'granted'; } catch { return false; }
  }

  var clean = exam && {
    page_location: origin + path, page_referrer: '', page_title: exam,
    send_page_view: ['ap', 'it-passport', 'fe', 'fe-b', 'fe-b-security', 'sc',
      'aws-cloud-practitioner', 'aws-solutions-architect-associate'].includes(exam)
  };
  if (exam) {
    window.addEventListener('storage', e => {
      if (e.key === key && e.newValue === '1') {
        window.itzukanAnalyticsOptOut = true;
        sync();
      }
    });
    var answered = false;
    window.itzukanDojoAnswered = function () {
      if (answered) return;
      answered = true;
      if (!initialized || !permitted()) return;
      try {
        var once = 'itzukan.dojo.first.' + exam;
        if (sessionStorage.getItem(once)) return;
        sessionStorage.setItem(once, '1');
        window.gtag('event', 'dojo_first_answer', {
          exam_id: exam, page_location: clean.page_location, page_referrer: '', page_title: exam
        });
      } catch {} // Analytics must never interrupt grading.
    };
  }
  var consentRequired = sqlTrial || apPractice || !!exam;
  var markedQa = query.get('utm_source')?.trim().toLowerCase() === 'itzukan_qa' ||
    query.get('utm_medium')?.trim().toLowerCase() === 'qa';
  if (exam) {
    try {
      markedQa ||= sessionStorage.getItem('itzukan_api_trial_source') === 'itzukan_qa';
    } catch {}
  }
  const globalChoiceKey = "itzukan_analytics_choice_v1";
  function globallyDenied() {
    try { return localStorage.getItem(globalChoiceKey) === "denied"; } catch { return false; }
  }
  var permitted = () => !globallyDenied() && (!consentRequired || (
    (exam && !apPractice ? readChoice() : typeof window.itzukanAnalyticsConsent === "function" && window.itzukanAnalyticsConsent()) &&
    (!exam || !window.itzukanAnalyticsOptOut) && navigator.globalPrivacyControl !== true &&
    navigator.doNotTrack !== "1" && !markedQa));
  var initialized = false;

  // Pilot on the two AWS public-round pages only. Keep the legacy
  // dojo_first_answer metric (tab/exam) separate from this fresh-round funnel.
  var journey = ['aws-cloud-practitioner', 'aws-solutions-architect-associate'].includes(exam)
    ? createJourney() : null;
  function createJourney() {
    var visitSent = false;
    var round = null;
    var sampleOpen = false;
    var sampleAnswer = false;
    var dayKey = 'itzukan.dojo.answer-day.v1.' + exam;
    var sample = exam === 'aws-cloud-practitioner' && document.getElementById('clf-sample');

    function emit(event, mode) {
      if (!initialized || !permitted()) return false;
      try {
        window.gtag('event', event, {
          exam_id: exam, dojo_mode: mode,
          page_location: clean.page_location, page_referrer: '', page_title: exam
        });
        return true;
      } catch { return false; }
    }

    function visit() {
      if (!visitSent) visitSent = emit('dojo_journey_visit', 'public');
    }

    function openedSample() {
      if (sample?.open && !sampleOpen) sampleOpen = emit('dojo_sample_open', 'sample');
    }

    function answeredDay() {
      if (!initialized || !permitted()) return;
      // JST calendar date only, no ID, question history, score or answer.
      // The date is a local de-duplication marker, never sent to GA4.
      try {
        var today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
        var previous = localStorage.getItem(dayKey);
        if (previous === today) return;
        localStorage.setItem(dayKey, today);
        if (emit('dojo_journey_active_day', 'public') &&
            /^\d{4}-\d{2}-\d{2}$/.test(previous || '') && previous < today) {
          emit('dojo_journey_return_answer', 'public');
        }
      } catch {} // Storage blocked: do not infer a return.
    }

    if (sample) sample.addEventListener('toggle', openedSample);
    window.itzukanDojoJourney = {
      start: function () {
        round = null;
        if (visitSent && emit('dojo_journey_start', 'public')) round = { first: false };
      },
      resumed: function () {
        round = null;
        if (visitSent) emit('dojo_journey_resume', 'public');
      },
      answered: function () {
        if (round && !round.first) {
          round.first = emit('dojo_journey_first_answer', 'public');
        }
        answeredDay();
      },
      complete: function () {
        var finished = round;
        round = null;
        if (finished?.first) emit('dojo_journey_complete', 'public');
      },
      abandon: function () { round = null; },
      sampleAnswered: function () {
        if (!sample?.open || sampleAnswer) return;
        openedSample();
        if (sampleOpen) sampleAnswer = emit('dojo_sample_answer', 'sample');
      }
    };
    return {
      visit: visit,
      suspend: function () {
        round = null;
        // Do not finish an observed round using actions after withdrawal.
        sampleOpen = false;
        sampleAnswer = false;
        if (!markedQa && !window.itzukanAnalyticsOptOut) {
          try {
            if (globallyDenied() || localStorage.getItem(consentKey) === 'denied') {
              localStorage.removeItem(dayKey);
            }
          } catch {}
        }
      }
    };
  }

  function sync() {
    window['ga-disable-G-J0PDHL2KZL'] = !permitted();
    if (!permitted()) {
      journey?.suspend();
      return;
    }
    if (initialized) {
      journey?.visit();
      return;
    }
    initialized = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    if (exam) window.gtag('config', 'G-J0PDHL2KZL', clean);
    else window.gtag('config', 'G-J0PDHL2KZL');

    var script = document.createElement('script');
    if (exam) script.referrerPolicy = 'no-referrer';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-J0PDHL2KZL';
    document.head.appendChild(script);
    journey?.visit();
  }
  window.addEventListener("itzukan:analytics-preferences", sync);
  window.addEventListener("storage", event => {
    if (event.key === null || event.key === globalChoiceKey || (exam && event.key === consentKey)) sync();
  });
  window.addEventListener("pageshow", sync);
  sync();
  if (sqlTrial) window.addEventListener('itzukan:sql-consent', sync);
  if (apPractice) {
    window.addEventListener('itzukan:ap-consent', sync);
    window.addEventListener('itzukan:ap-first-answer', function () {
      if (permitted() && initialized) window.gtag('event', 'ap_practice_first_answer');
    });
  }

  document.addEventListener('click', function (event) {
    if (exam || !permitted()) return;
    var target = event.target;
    if (!target || !target.closest) return;
    var link = target.closest('a[data-material-id]');
    if (!link) return;
    var material = link.getAttribute('data-material-id');
    var type = link.getAttribute('data-analytics-event');
    if (!material || (type !== 'material_click' && type !== 'pdf_click' && type !== 'api_trial_click')) return;
    var data = { material_id: material, link_url: link.href };
    var clickLocation = link.getAttribute('data-click-location');
    if (clickLocation) data.click_location = clickLocation;
    if (type === 'material_click') {
      var learningRoute = link.getAttribute('data-learning-route');
      if (learningRoute) data.learning_route = learningRoute;
    }
    if (type === 'pdf_click') data.platform = link.getAttribute('data-platform') || 'unknown';
    window.gtag('event', type, data);
  });
}());

// Shared feedback UI for public learning materials; GA4 opt-out remains effective.
(function(){if(!/^\/materials\/(network|api|sql|security|html-javascript)\//.test(location.pathname))return;function load(){var s=document.createElement('script');s.src='/assets/material-feedback.js';document.body.appendChild(s);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load,{once:true});else load();})();
