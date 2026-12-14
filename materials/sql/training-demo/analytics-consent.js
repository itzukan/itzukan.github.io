(() => {
  'use strict';
  const key = 'itzukan_sql_trial_analytics_consent_v1';
  let choice = 'unset';
  try { choice = localStorage.getItem(key) || 'unset'; } catch {}
  window.itzukanAnalyticsConsent = () => choice === 'granted';
  const status = document.getElementById('sql-analytics-status');
  function render() {
    status.textContent = choice === 'granted' ? 'アクセス解析：許可しています' : 'アクセス解析：無効です';
  }
  function update(next, save) {
    const was = choice;
    choice = next;
    if (save) {
      try { localStorage.setItem(key, next); } catch {}
    }
    render();
    if (was !== choice) window.dispatchEvent(new Event('itzukan:sql-consent'));
  }
  document.getElementById('sql-analytics-allow').addEventListener('click', () => update('granted', true));
  document.getElementById('sql-analytics-deny').addEventListener('click', () => update('denied', true));
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) update(event.newValue || 'unset', false);
  });
  render();
})();