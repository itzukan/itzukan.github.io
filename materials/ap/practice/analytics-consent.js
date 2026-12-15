(() => {
  'use strict';
  const key = 'itzukan_ap_practice_analytics_consent_v1';
  let choice = 'unset';
  try { choice = localStorage.getItem(key) || 'unset'; } catch {}
  const allowed = () => choice === 'granted' && navigator.globalPrivacyControl !== true &&
    navigator.doNotTrack !== '1';
  window.itzukanAnalyticsConsent = allowed;
  const status = document.getElementById('ap-analytics-status');
  const render = () => {
    status.textContent = allowed() ? 'アクセス解析：許可しています' : 'アクセス解析：無効です';
  };
  function update(next, save) {
    const was = choice;
    choice = next;
    if (save) {
      try { localStorage.setItem(key, next); } catch {}
    }
    render();
    if (was !== choice) window.dispatchEvent(new Event('itzukan:ap-consent'));
  }
  document.getElementById('ap-analytics-allow').addEventListener('click', () => update('granted', true));
  document.getElementById('ap-analytics-deny').addEventListener('click', () => update('denied', true));
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) update(event.newValue || 'unset', false);
  });
  render();

  const choices = document.getElementById('ipa-choices');
  const step = document.getElementById('ipa-step');
  const candidates = new WeakSet();
  choices.addEventListener('click', event => {
    const button = event.target.closest?.('button');
    if (button && button.parentElement === choices && !button.disabled &&
        /^第1問\s*\//.test(step.textContent)) candidates.add(event);
  }, true);
  choices.addEventListener('click', event => {
    // The choice's own handler accepts the answer and disables its buttons before bubbling.
    if (!candidates.has(event)) return;
    const button = event.target.closest('button');
    if (button.disabled && button.dataset.answerSelected === 'true' && allowed()) {
      window.dispatchEvent(new Event('itzukan:ap-first-answer'));
    }
  });
})();
