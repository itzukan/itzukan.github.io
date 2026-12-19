(() => {
  'use strict';
  const key = 'itzukan_sql_trial_analytics_consent_v1';
  const globalChoiceKey = 'itzukan_analytics_choice_v1';
  const allowed = () => {
    try {
      return localStorage.getItem(globalChoiceKey) !== 'denied' && localStorage.getItem(key) === 'granted';
    } catch { return false; }
  };
  window.itzukanAnalyticsConsent = allowed;
  let previous = allowed();
  function update() {
    const next = allowed();
    if (previous !== next) {
      previous = next;
      window.dispatchEvent(new Event('itzukan:sql-consent'));
    }
  }
  window.addEventListener('itzukan:analytics-preferences', update);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === globalChoiceKey || event.key === null) update();
  });
  window.addEventListener('pageshow', update);
})();