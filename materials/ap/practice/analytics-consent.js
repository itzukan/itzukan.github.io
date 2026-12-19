(() => {
  'use strict';
  const key = 'itzukan_ap_practice_analytics_consent_v1';
  const globalChoiceKey = 'itzukan_analytics_choice_v1';
  const allowed = () => {
    try {
      return localStorage.getItem(globalChoiceKey) !== 'denied' && localStorage.getItem(key) === 'granted' &&
        navigator.globalPrivacyControl !== true && navigator.doNotTrack !== '1';
    } catch { return false; }
  };
  window.itzukanAnalyticsConsent = allowed;
  let previous = allowed();
  function update() {
    const next = allowed();
    if (previous !== next) {
      previous = next;
      window.dispatchEvent(new Event('itzukan:ap-consent'));
    }
  }
  window.addEventListener('itzukan:analytics-preferences', update);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === globalChoiceKey || event.key === null) update();
  });
  window.addEventListener('pageshow', update);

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
