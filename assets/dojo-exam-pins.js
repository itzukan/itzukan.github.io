(() => {
  'use strict';
  const key = 'dojo.exam-pins.v1';
  const section = document.querySelector('#pinned-exams');
  const list = section.querySelector('ul');
  const status = document.querySelector('#pin-status');
  const exams = new Map();
  let transient = false, timer;

  function read() {
    try {
      const ids = JSON.parse(localStorage.getItem(key) || '[]');
      return new Set(Array.isArray(ids) ? ids.filter(id => exams.has(id)) : []);
    } catch {
      return new Set();
    }
  }

  function buttonFor(id, name) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'exam-pin';
    button.dataset.exam = id;
    button.setAttribute('aria-label', name + 'のピン留め');
    button.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 3h10l-1 3v5l3 3v2H5v-2l3-3V6Z"/><path d="M12 16v6"/></svg>';
    button.addEventListener('click', () => toggle(id, button));
    return button;
  }

  function mark(button, active) {
    button.setAttribute('aria-pressed', String(active));
    button.title = active ? 'ピン留めを外す' : '上部にピン留め';
  }

  // Reuse the original link, including any resume destination set after login.
  function syncLink(exam) {
    const copy = exam.copy;
    if (!copy) return;
    copy.href = exam.link.href;
    const badge = exam.link.querySelector('.series-resume');
    if (badge) copy.querySelector('.series-resume').hidden = badge.hidden;
  }

  for (const link of document.querySelectorAll('.series-group a.series-start')) {
    const id = link.pathname.match(/^\/materials\/([^/]+)\/practice\/$/)?.[1];
    if (!id || exams.has(id)) continue;
    const family = link.closest('.series-family')?.querySelector('h3')?.textContent.replace('📖', '').trim() || '';
    const label = link.querySelector('span:not(.series-book):not(.series-resume)');
    const name = (family + ' ' + label.textContent).trim();
    const button = buttonFor(id, name);
    link.parentElement.classList.add('exam-row');
    link.after(button);
    const exam = {link, name, button, family};
    exams.set(id, exam);
    if (link.dataset.resumeSeries) {
      new MutationObserver(() => syncLink(exam)).observe(link, {
        subtree: true, attributeFilter: ['href', 'hidden']
      });
    }
  }

  let pins = read();
  function render() {
    for (const [id, exam] of exams) {
      mark(exam.button, pins.has(id));
      if (!pins.has(id) && exam.copy) {
        exam.copy.parentElement.remove();
        exam.copy = null;
      }
    }
    for (const id of pins) {
      const exam = exams.get(id);
      if (exam.copy) continue;
      const row = document.createElement('li');
      row.className = 'exam-row';
      const copy = exam.copy = exam.link.cloneNode(true);
      copy.removeAttribute('data-resume-series');
      copy.removeAttribute('data-practice-href');
      if (exam.family) copy.firstElementChild.textContent = exam.name;
      const button = buttonFor(id, exam.name);
      mark(button, true);
      row.append(copy, button);
      list.append(row);
    }
    section.hidden = pins.size === 0;
  }

  function toggle(id, button) {
    const exam = exams.get(id);
    const row = button.parentElement;
    const neighbor = row.nextElementSibling || row.previousElementSibling;
    const fromTop = list.contains(button);
    const active = !pins.has(id);
    if (active) pins.add(id);
    else pins.delete(id);
    try {
      localStorage.setItem(key, JSON.stringify([...pins]));
      transient = false;
    } catch {
      transient = true;
    }
    render();
    status.textContent = exam.name + (active ? 'をピン留めしました。' : 'のピン留めを外しました。')
      + (transient ? '保存できないため、このページを開いている間だけ有効です。' : '');
    clearTimeout(timer); timer = setTimeout(() => { status.textContent = ""; }, transient ? 6000 : 2000);
    if (fromTop) (neighbor?.querySelector('button') || exam.button).focus();
  }

  function refresh() {
    if (transient) return;
    pins = read();
    render();
  }
  window.addEventListener('storage', e => { if (!e.key || e.key === key) refresh(); });
  window.addEventListener('pageshow', e => { if (e.persisted) refresh(); });
  render();
})();
