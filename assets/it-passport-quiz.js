(() => {
  'use strict';
  const forms = document.querySelectorAll('form[data-answer]');
  if (forms.length) {
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = '/assets/quiz-feedback.css?v=2';
    document.head.append(style);
  }
  for (const form of forms) {
    const result = form.querySelector('output, [role="status"]');
    if (!result) continue;
    result.setAttribute('aria-atomic', 'true');
    form.addEventListener('change', () => {
      result.textContent = '';
      delete result.dataset.gradeResult;
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const selected = new FormData(form).get('answer');
      const correct = selected === form.dataset.answer;
      const label = document.createElement('strong');
      label.textContent = correct ? '✓ 正解' : '✕ 不正解';
      const explanation = document.createElement('span');
      explanation.textContent = (correct ? form.dataset.correct : form.dataset.retry)
        .replace(/^(?:[✓✔]\s*)?(?:正解|不正解|もう一度)[。！!]\s*/, '');
      result.dataset.gradeResult = correct ? 'correct' : 'incorrect';
      result.replaceChildren(label, explanation);
      if (selected !== null && form.closest('#clf-sample-question') &&
          form.querySelector('input[name=answer]:checked')?.value === selected) {
        window.itzukanDojoJourney?.sampleAnswered();
      }
    });
  }

  const main = document.querySelector('main');
  const path = location.pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
  if (!main || !/^\/materials\/(it-passport|fe|fe-b|fe-b-security|topics)\/[a-z0-9-]+\/$/.test(path)) return;
  const quizzes = [...main.querySelectorAll(':scope > section form[data-answer]')];
  if (!quizzes.length) return;

  const seriesNames = new Map([
    ['it-passport', 'ITパスポート'],
    ['fe', '基本情報 科目A'],
    ['fe-b', '科目B 擬似言語'],
    ['fe-b-security', '科目B 情報セキュリティ'],
  ]);
  const query = new URLSearchParams(location.search);
  const qa = query.get('utm_source')?.trim().toLowerCase() === 'itzukan_qa'
    || query.get('utm_medium')?.trim().toLowerCase() === 'qa';

  async function addTopicPractice() {
    const response = await fetch('/materials/categories/', { signal: AbortSignal.timeout(8000) });
    if (!response.ok) return;
    const catalogue = new DOMParser().parseFromString(await response.text(), 'text/html');
    const nav = document.createElement('nav');
    nav.className = 'lesson-topic-practice';
    nav.setAttribute('aria-label', 'この分野の練習');
    const heading = document.createElement('strong');
    heading.textContent = 'この分野の問題を解く';
    const list = document.createElement('ul');
    nav.append(heading, list);
    const destinations = new Set();
    for (const entry of catalogue.querySelectorAll('details.exam-subtopic a[data-material-id]')) {
      if (entry.getAttribute('href') !== path || (path.startsWith('/materials/topics/') && !entry.hasAttribute('data-dojo-source'))) continue;
      const group = entry.closest('details.exam-subtopic');
      const exam = group.closest('section.panel[id]');
      const series = exam?.id;
      const dojoPath = exam?.querySelector('a.practice-link')?.getAttribute('href');
      const topic = group.querySelector('summary')?.textContent.trim();
      if (!seriesNames.has(series) || dojoPath !== '/materials/' + series + '/practice/' || !group.id || !topic) continue;
      if (!quizzes.some(form => !form.dataset.dojoSeries || form.dataset.dojoSeries.trim().split(/\s+/).includes(series))) continue;
      const target = new URL(dojoPath, location.origin);
      target.searchParams.set('topic', group.id);
      target.searchParams.set('start', '1');
      target.searchParams.set('from_lesson', entry.dataset.materialId);
      if (query.get('it_admin') === '1') target.searchParams.set('it_admin', '1');
      if (qa) {
        target.searchParams.set('utm_source', 'itzukan_qa');
        target.searchParams.set('utm_medium', 'qa');
      }
      if (destinations.has(target.href)) continue;
      destinations.add(target.href);
      const link = document.createElement('a');
      link.href = target.href;
      link.textContent = seriesNames.get(series) + '｜' + topic + ' →';
      const item = document.createElement('li');
      item.append(link);
      list.append(item);
    }
    if (!list.children.length) return;
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = '/assets/lesson-topic-practice.css';
    document.head.append(style);
    main.insertBefore(nav, main.querySelector(':scope > .related-materials'));
  }

  void addTopicPractice().catch(() => { /* The lesson and its quiz remain usable if the catalogue is unavailable. */ });
})();
