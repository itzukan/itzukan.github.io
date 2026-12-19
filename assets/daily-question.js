(() => {
  const panel = document.querySelector('.daily-question');
  const dayLength = 24 * 60 * 60 * 1000;
  const tokyoOffset = 9 * 60 * 60 * 1000;
  const firstAnswerKey = 'itzukan-daily-question-first-measured-answer';
  const returnKey = 'itzukan-daily-question-last-measured-return';
  let currentDay;
  let question;
  let storageKey;
  let timer;
  let data;
  let loading;
  const form = panel.querySelector('form');
  const context = panel.querySelector('.daily-context');
  const code = panel.querySelector('.daily-code');
  const choices = panel.querySelector('.daily-choices');
  const result = panel.querySelector('.daily-result');
  const lesson = panel.querySelector('.daily-lesson');
  const theme = panel.querySelector('.daily-theme strong');
  const content = panel.querySelector('#daily-question-content');
  const toggle = panel.querySelector('.daily-toggle');

  function setExpanded(expanded) {
    content.hidden = !expanded;
    toggle.setAttribute('aria-expanded', String(expanded));
    const verdict = result.dataset.correct === 'true' ? '✓ 正解' : '✕ 不正解';
    toggle.textContent = expanded ? '解説を閉じる' : verdict + ' · 解説を見る';
  }

  toggle.addEventListener('click', () => setExpanded(content.hidden));

  lesson.textContent = '図解で詳しく見る →';

  function canMeasure() {
    const query = new URLSearchParams(location.search);
    return window.itzukanAnalyticsOptOut === false &&
      !window["ga-disable-G-J0PDHL2KZL"] &&
      typeof window.gtag === 'function' &&
      query.get('it_admin') !== '1' &&
      query.get('utm_source')?.trim().toLowerCase() !== 'itzukan_qa' &&
      query.get('utm_medium')?.trim().toLowerCase() !== 'qa';
  }

  async function measureReturnVisit() {
    await refreshQuestion();
    if (!question || !canMeasure()) return;
    try {
      const firstAnswer = localStorage.getItem(firstAnswerKey);
      const lastReturn = localStorage.getItem(returnKey);
      if (firstAnswer !== null && Number(firstAnswer) < currentDay && lastReturn !== String(currentDay)) {
        localStorage.setItem(returnKey, String(currentDay));
        window.gtag('event', 'daily_question_return');
      }
    } catch {}
  }

  async function refreshQuestion() {
    const tokyoTime = Date.now() + tokyoOffset;
    const day = Math.floor(tokyoTime / dayLength);
    clearTimeout(timer);
    timer = setTimeout(refreshQuestion, Math.ceil(dayLength - (tokyoTime % dayLength)));
    if (day === currentDay) return false;

    loading ??= fetch('/assets/daily-question-data.json', { cache: 'no-cache' })
      .then(response => {
        if (!response.ok) throw new Error('Daily question data unavailable');
        return response.json();
      })
      .then(schedule => { data = schedule; })
      .catch(() => {})
      .finally(() => { loading = undefined; });
    await loading;
    if (day !== Math.floor((Date.now() + tokyoOffset) / dayLength)) return refreshQuestion();
    if (day === currentDay) return false;
    const next = data?.questions[data?.schedule[day]];
    if (!next) {
      panel.hidden = true;
      return false;
    }
    currentDay = day;
    question = next;
    context.replaceChildren(...(question.context ?? []).map(line => {
      const item = document.createElement('li');
      item.textContent = line;
      return item;
    }));
    context.hidden = !context.childElementCount;
    code.textContent = question.code ?? '';
    code.hidden = !question.code;
    theme.textContent = question.theme;
    storageKey = 'itzukan-daily-question:' + day + ':' + question.url;
    form.querySelector('legend').textContent = question.text;
    form.querySelector('fieldset').disabled = false;
    form.querySelector('button').hidden = false;
    result.textContent = '';
    delete result.dataset.correct;
    lesson.href = question.url;
    lesson.hidden = true;
    toggle.hidden = true;
    setExpanded(true);
    choices.replaceChildren(...question.choices.map((choice, index) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'answer';
      input.value = index;
      input.required = true;
      label.append(input, document.createTextNode(choice));
      return label;
    }));
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved !== null && question.choices[Number(saved)]) showResult(Number(saved), false);
    } catch {}
    panel.hidden = false;
    return true;
  }

  function showResult(answer, expanded) {
    const correct = answer === question.answer;
    form.elements.answer[answer].checked = true;
    form.querySelector('fieldset').disabled = true;
    form.querySelector('button').hidden = true;
    result.dataset.correct = correct;
    const badge = document.createElement('strong');
    badge.className = 'daily-verdict';
    badge.textContent = correct ? '✓ 正解' : '✕ 不正解';
    const explanation = document.createElement('span');
    explanation.className = 'daily-explanation';
    explanation.textContent = (correct ? '' : '正解は「' + question.choices[question.answer] + '」です。 ') + question.explanation;
    result.replaceChildren(badge, explanation);
    lesson.hidden = false;
    toggle.hidden = false;
    setExpanded(expanded);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const submittedDay = currentDay;
    const selection = new FormData(form).get('answer');
    await refreshQuestion();
    if (!question || submittedDay !== currentDay || form.querySelector('fieldset').disabled) return;
    if (selection === null) return;
    const answer = Number(selection);
    showResult(answer, true);
    result.focus();
    const measure = canMeasure();
    try {
      localStorage.setItem(storageKey, String(answer));
      if (measure && localStorage.getItem(firstAnswerKey) === null) {
        localStorage.setItem(firstAnswerKey, String(currentDay));
      }
    } catch {}
    if (measure) window.gtag('event', 'daily_question_answer');
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshQuestion();
  });
  window.addEventListener('pageshow', measureReturnVisit);
  void refreshQuestion();
})();
