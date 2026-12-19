(() => {
  'use strict';

  const get = id => document.getElementById(id);
  const allCount = document.querySelector('[data-count=all]');
  const countButtons = [...document.querySelectorAll('[data-count]')];
  const form = get('practice-question');
  const review = get('review');
  const previewContainer = get('review-content');
  const studyLinks = get('practice-study-links');
  const studyLesson = get('practice-lesson');
  const studySqlTrial = get('practice-sql-trial');
  const reviewGuide = get('practice-review-guide');
  const parser = new DOMParser();
  const course = document.body.dataset.dojo;
  const series = ['fe', 'fe-b', 'fe-b-security'].includes(course) ? course : 'it-passport';
  const query = new URLSearchParams(location.search);
  const topicMode = query.has('topic');
  const qa = query.get('utm_source')?.trim().toLowerCase() === 'itzukan_qa' ||
    query.get('utm_medium')?.trim().toLowerCase() === 'qa';
  const storageKey = 'itzukan.' + series + (topicMode ? '.topic' : '.practice') + '.v1';
  const topicPicker = get('topic-picker');
  const topicSelect = get('topic-select');
  const topicStart = get('topic-start');
  const topicChoices = new Map();
  let activeTopic = null;
  let linkedLesson = null;
  if (topicMode) {
    document.body.dataset.practiceMode = 'topic';
    get('setup-title').textContent = '小分野を選んで練習';
    document.querySelector('[data-general-practice-link]')?.removeAttribute('hidden');
  }
  if (qa) {
    for (const link of document.querySelectorAll('[data-topic-practice-link] a, [data-general-practice-link] a')) {
      const target = new URL(link.href);
      target.searchParams.set('utm_source', 'itzukan_qa');
      target.searchParams.set('utm_medium', 'qa');
      link.href = target.href;
    }
  }
  const questionKey = question => JSON.stringify([question.prompt, question.code || '', question.context]);
  let bank = [];
  let questions = [];
  let index = 0;
  let answers = [];
  let draft = null;
  let savedRaw = null;
  let resumable = null;
  let imported = null;
  let reviewing = false;
  let reviewEntry = '';
  let reviewBatch = [];
  let topicReview = null;
  let accountRevision = 0;
  let savedReview = Promise.resolve(false);
  const syncPanel = get('dojo-sync');
  const syncImport = document.querySelector('[data-sync-import]');
  const sync = window.dojoSync;
  const exam = window.createItPassportExam?.({
    count: Number(document.body.dataset.examCount) || 100,
    canOpenExam: () => !hasMaterialFilter(),
    series, sync, shuffled, showSetup, startTenFromQuick, trackDojo, trackLaterReview, renderTopicReview, startTopicReview,
  });
  let laterDojoVisit = false;
  if (series === 'it-passport') window.addEventListener('pageshow', recordDojoVisit);
  const transferPrefix = '#resume=v1.';
  let transferToken = location.hash.startsWith('#resume=') ? location.hash : '';
  if (transferToken) history.replaceState(history.state, '', location.pathname + location.search);

  function questionId(path, prompt, answer, choices, code, context) {
    const parts = [path, prompt, answer, choices];
    if (code) parts.push(code);
    if (context.length) parts.push(context);
    const content = JSON.stringify(parts);
    // Keep portable links short and distinguish questions whose content has changed.
    let hash = 2166136261;
    for (let i = 0; i < content.length; i++) hash = Math.imul(hash ^ content.charCodeAt(i), 16777619);
    return (hash >>> 0).toString(36);
  }

  async function readPage(path) {
    const response = await fetch(path, { signal: AbortSignal.timeout(10000) });
    if (!response.ok || new URL(response.url).origin !== location.origin) {
      throw new Error('教材ページを取得できませんでした。');
    }
    return parser.parseFromString(await response.text(), 'text/html');
  }

  function readQuestions(page, path) {
    const title = page.querySelector('h1')?.textContent.trim();
    const sections = [];
    const found = [];
    let filtered = false;
    let eligible = false;
    for (const section of page.querySelectorAll('main > section')) {
      const quizzes = section.querySelectorAll('form[data-answer]');
      if (!quizzes.length && !section.classList.contains('related-materials')) sections.push(section);
      for (const quiz of quizzes) {
        // A lesson can be listed in both exams. Untagged questions are shared with every exam listing it.
        const audiences = quiz.dataset.dojoSeries;
        if (audiences && !audiences.trim().split(/\s+/).includes(series)) {
          filtered = true;
          continue;
        }
        eligible = true;
        const prompt = quiz.querySelector('legend')?.textContent.trim();
        const code = quiz.querySelector('.question-code')?.textContent.trim();
        const context = [...quiz.querySelectorAll('.question-context li')].map(item => item.textContent.trim());
        const conditions = [...quiz.querySelectorAll('.dojo-question-conditions li')].map(item => item.textContent.trim());
        const { answer, correct } = quiz.dataset;
        const choices = [...quiz.querySelectorAll('label:has(input[name="answer"])')].map(label => ({
          text: label.textContent.trim(),
          value: label.querySelector('input[name="answer"]').value,
        }));
        if (title && prompt && correct && choices.length >= 2
            && choices.some(choice => choice.value === answer)
            && new Set(choices.map(choice => choice.value)).size === choices.length) {
          const explanation = correct.replace(/^正解[。！!]\s*/, '');
          const id = questionId(path, prompt, answer, choices, code, context);
          // Display conditions without changing the IDs used by previously saved attempts.
          found.push({ id, title, path, prompt, code, context, conditions, answer, explanation, choices, page, sections: [...sections] });
        }
      }
    }
    if (!found.length && (eligible || !filtered)) throw new Error('確認問題が見つかりませんでした。');
    return found;
  }

  const materialFilters = get('material-filters');
  const materialField = get('material-field');
  const materialSubfield = get('material-subfield');
  let partialBank = false;

  function filteredBank() {
    if (!materialFilters || topicMode) return bank;
    return bank.filter(question =>
      (!materialField.value || question.subject === materialField.value) &&
      (!materialSubfield.value || question.topic?.id === materialSubfield.value));
  }

  function populateMaterialFilter(select, items, key, label, defaultLabel) {
    const selected = select.value;
    const groups = new Map();
    for (const item of items) {
      const value = key(item);
      if (!value) continue;
      const group = groups.get(value) || { label: label(item), count: 0 };
      group.count++;
      groups.set(value, group);
    }
    select.replaceChildren(new Option(defaultLabel, ''), ...[...groups].map(([value, group]) =>
      new Option(group.label + ' ' + group.count + '問', value)));
    select.value = groups.has(selected) ? selected : '';
  }

  function updateMaterialFilters() {
    populateMaterialFilter(materialSubfield,
      bank.filter(question => !materialField.value || question.subject === materialField.value),
      question => question.topic?.id, question => question.topic.label, 'すべての中分類');
    updateMaterialCount();
  }

  function hasMaterialFilter() {
    return Boolean(get('material-field')?.value || get('material-subfield')?.value);
  }

  function updateMaterialCount() {
    const pool = filteredBank();
    countButtons.forEach(button => {
      button.disabled = button === allCount ? !pool.length : Number(button.dataset.count) > pool.length;
    });
    exam?.renderSetup();
    get('bank-status').textContent = '対象 ' + pool.length + '問。出題順はランダムです。' +
      (hasMaterialFilter() ? '100問は絞り込みを解除すると選べます。' : '') +
      (partialBank ? '一部の教材を読み込めませんでした。' : '');
  }

  materialField?.addEventListener('change', updateMaterialFilters);
  materialSubfield?.addEventListener('change', updateMaterialCount);

  async function loadBank() {
    get('retry').hidden = true;
    get('bank-status').textContent = '教材の確認問題を読み込み中…';
    countButtons.forEach(button => { button.disabled = true; });
    if (topicPicker) topicPicker.hidden = true;
    if (materialFilters) materialFilters.hidden = true;
    try {
      const catalogue = await readPage('/materials/categories/');
      const links = catalogue.querySelectorAll('#' + series + ' .subject a[data-material-id]');
      const sources = [...links].filter(link => {
        const path = link.getAttribute('href');
        return /^\/materials\/(fe|fe-b|fe-b-security|it-passport)\/(?!practice\/)[a-z0-9-]+\/$/.test(path)
          || (link.hasAttribute('data-dojo-source') && /^\/materials\/topics\/[a-z0-9-]+\/$/.test(path));
      });
      const lessons = new Map(sources.map(link => {
        const subject = link.closest('.subject').querySelector('.subject-title, summary')?.textContent.trim();
        const group = link.closest('.exam-subtopic');
        const label = group?.querySelector('summary')?.textContent.trim();
        const topic = group?.id && label ? { id: group.id, label } : null;
        return [link.getAttribute('href'), { subject, topic, materialId: link.dataset.materialId }];
      }));
      const loaded = await Promise.allSettled([...lessons.keys()].map(async path => readQuestions(await readPage(path), path)));
      const unique = new Map();
      for (const lesson of loaded) {
        if (lesson.status === 'fulfilled') {
          for (const question of lesson.value) unique.set(questionKey(question), question);
        }
      }
      bank = [...unique.values()].map(question => ({ ...question, ...lessons.get(question.path) }));
      countButtons.forEach(button => { button.disabled = button === allCount ? !bank.length : Number(button.dataset.count) > bank.length; });
      const partial = loaded.some(lesson => lesson.status === 'rejected');
      exam?.setBank(partial ? [] : bank);
      const availability = countButtons.some(button => button.disabled) ? '問題が揃うと選べる問題数が増えます。' : '出題順は毎回ランダムです。';
      get('bank-status').textContent = topicMode
        ? '選んだ小分野から最大3問を出題します。' + (partial ? '一部の教材を読み込めませんでした。' : '')
        : '出題できる問題は現在' + bank.length + '問です。' + (partial ? '一部の教材を読み込めませんでした。' : availability);
      if (materialFilters && !topicMode) {
        partialBank = partial;
        populateMaterialFilter(materialField, bank, question => question.subject,
          question => question.subject, 'すべての分野');
        materialFilters.hidden = !bank.length;
        updateMaterialFilters();
      }
      get('retry').hidden = !partial && bank.length > 0;
      if (topicMode) {
        await sync?.ready;
        populateTopics();
      }
      showResume();
      showTransfer();
      void showSavedReview();
      startLinkedTopic();
    } catch {
      get('bank-status').textContent = '問題を読み込めませんでした。再読み込みを試してください。';
      get('retry').hidden = false;
    }
  }

  function restore(saved, findQuestion) {
    if (!saved || !Array.isArray(saved.questions) || !Array.isArray(saved.answers)) return null;
    const count = saved.questions.length;
    if (topicMode ? count < 1 || count > 3 || typeof saved.topicId !== 'string'
      : !(allCount && count >= 1 && count <= 1000) && !countButtons.some(button => Number(button.dataset.count) === count)) return null;
    if (!Number.isInteger(saved.index) || saved.index < 0 || saved.index >= count
        || ![saved.index, saved.index + 1].includes(saved.answers.length)) return null;

    const restored = saved.questions.map(entry => {
      const question = findQuestion(entry);
      if (!question || !Array.isArray(entry.order)) return null;
      const choices = entry.order.map(value => question.choices.find(choice => choice.value === value));
      if (choices.length !== question.choices.length || choices.some(choice => !choice)
          || new Set(entry.order).size !== choices.length) return null;
      return { ...question, choices };
    });
    if (restored.some(question => !question) || new Set(restored.map(questionKey)).size !== count
        || (topicMode && restored.some(question => question.topic?.id !== saved.topicId))
        || saved.answers.some((value, position) => !restored[position].choices.some(choice => choice.value === value))
        || (saved.draft != null && !restored[saved.index].choices.some(choice => choice.value === saved.draft))) return null;
    return { ...saved, questions: restored, topicId: topicMode ? saved.topicId : null };
  }

  function progressLabel(session) {
    const prefix = session.topicId ? session.questions[0].topic.label + ' · ' : '';
    return prefix + session.questions.length + '問コース · ' + session.answers.length + '問回答済み';
  }

  function showResume() {
    resumable = null;
    get('resume-panel').hidden = true;
    get('resume').hidden = true;
    get('restart-note').hidden = true;
    if (syncImport) syncImport.hidden = true;
    if (sync?.signedIn()) {
      const saved = sync.snapshot();
      if (saved) {
        if (saved.answers?.length === 0) return;
        resumable = restorePortable(saved);
        get('resume-panel').hidden = false;
        get('resume').hidden = !resumable;
        if (resumable) window.resumeDojoRound?.(topicMode ? 'topic' : 'practice', get('resume'));
        get('restart-note').hidden = false;
        get('resume-status').textContent = resumable
          ? progressLabel(resumable) + ' · アカウントに保存済み'
          : '保存した問題が更新されています。新しい練習を始められます。';
      } else if (syncImport && localResume()?.answers.length > 0) {
        get('resume-panel').hidden = false;
        get('resume-status').textContent = 'このブラウザーに途中の練習があります。';
        syncImport.hidden = false;
      }
      return;
    }
    const saved = localResume();
    if (!savedRaw || saved?.answers.length === 0) return;
    resumable = saved;
    get('resume-panel').hidden = false;
    get('restart-note').hidden = false;
    if (!resumable) {
      get('resume-status').textContent = '保存済みの問題を読み込めませんでした。再読み込みをお試しください。';
      get('retry').hidden = false;
      return;
    }
    get('resume-status').textContent = progressLabel(resumable);
    get('resume').hidden = false;
    window.resumeDojoRound?.(topicMode ? 'topic' : 'practice', get('resume'));
  }

  function localResume() {
    let saved;
    try {
      savedRaw = localStorage.getItem(storageKey);
      saved = JSON.parse(savedRaw);
    } catch {
      return null;
    }
    return restore(saved, entry => bank.find(question => question.prompt === entry?.prompt
      && question.path === entry.path && (!entry.id || question.id === entry.id)));
  }

  function restorePortable(saved) {
    return restore(saved, entry => {
      const matches = bank.filter(question => question.id === entry?.id);
      return matches.length === 1 ? matches[0] : null;
    });
  }

  function showTransfer() {
    if (!transferToken) return;
    imported = null;
    get('transfer-panel').hidden = false;
    get('accept-transfer').hidden = true;
    const status = get('transfer-status');
    try {
      const encoded = transferToken.slice(transferPrefix.length);
      if (!transferToken.startsWith(transferPrefix) || !/^[A-Za-z0-9_-]+$/.test(encoded) || encoded.length > (allCount ? 256000 : 5000)) throw new Error();
      const binary = atob(encoded.replaceAll('-', '+').replaceAll('_', '/'));
      const saved = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(binary, c => c.charCodeAt(0))));
      imported = restorePortable(saved);
    } catch {
      status.textContent = '続きのリンクを読み取れませんでした。リンク全体をコピーし直してください。';
      return;
    }
    if (!imported) {
      status.textContent = 'このリンクの問題を読み込めませんでした。問題が更新された場合は、元の端末で新しいリンクをコピーしてください。';
      get('retry').hidden = false;
      return;
    }
    const previous = sync?.signedIn() ? sync.snapshot() : savedRaw;
    status.textContent = progressLabel(imported) + (previous ? '。再開すると、保存済みの途中経過が置き換わります。' : '。');
    get('accept-transfer').hidden = false;
  }

  function closeTransfer() {
    transferToken = '';
    imported = null;
    get('transfer-panel').hidden = true;
  }

  function portableProgress() {
    return {
      questions: questions.map(question => ({ id: question.id, order: question.choices.map(choice => choice.value) })),
      index, answers: [...answers], draft,
      ...(activeTopic ? { topicId: activeTopic } : {}),
    };
  }

  async function copyProgress() {
    const snapshot = portableProgress();
    const bytes = new TextEncoder().encode(JSON.stringify(snapshot));
    const encoded = btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''))
      .replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
    const target = new URL(location.pathname, location.origin);
    if (topicMode) target.searchParams.set('topic', '');
    if (qa) {
      target.searchParams.set('utm_source', 'itzukan_qa');
      target.searchParams.set('utm_medium', 'qa');
    }
    target.hash = transferPrefix + encoded;
    const url = target.href;
    const fallback = get('resume-link');
    try {
      await navigator.clipboard.writeText(url);
      fallback.hidden = true;
      get('copy-status').textContent = 'コピーしました。使いたい端末でこのリンクを開いてください。';
    } catch {
      fallback.value = url;
      fallback.hidden = false;
      fallback.select();
      get('copy-status').textContent = '下のリンクをコピーして、使いたい端末で開いてください。';
    }
  }

  function saveProgress(replace = false) {
    if (reviewing) return;
    const status = get('storage-status');
    if (sync?.signedIn()) {
      syncImport.hidden = true;
      status.textContent = '進み具合を端末間で同期します。';
      if (!sync.save(portableProgress(), message => { status.textContent = message; })) {
        status.textContent = '同期できません。続きのリンクをコピーして、この画面の進み具合を残せます。';
      }
      return;
    }
    try {
      if (!replace && localStorage.getItem(storageKey) !== savedRaw) {
        status.textContent = '別のタブで保存内容が更新されました。このタブの進み具合は保存されません。';
        return;
      }
      const value = JSON.stringify({
        questions: questions.map(question => ({
          path: question.path,
          prompt: question.prompt,
          id: question.code || question.context.length ? question.id : undefined,
          order: question.choices.map(choice => choice.value),
        })),
        index, answers, draft,
        ...(activeTopic ? { topicId: activeTopic } : {}),
      });
      localStorage.setItem(storageKey, value);
      if (answers.length) window.noteDojoRound?.(series + (topicMode ? '-topic' : ''));
      savedRaw = value;
      status.textContent = '進み具合はこのブラウザに自動で保存されます。';
    } catch {
      status.textContent = 'このブラウザでは途中経過を保存できません。';
    }
  }

  function shuffled(items) {
    const result = [...items];
    for (let last = result.length - 1; last > 0; last--) {
      const candidate = Math.floor(Math.random() * (last + 1));
      [result[last], result[candidate]] = [result[candidate], result[last]];
    }
    return result;
  }

  function showQuestion() {
    const question = questions[index];
    get('copy-status').textContent = '';
    get('resume-link').hidden = true;
    const topicLabel = topicReview ? topicReview.label + 'の解き直し' : activeTopic && question.topic?.label;
    get('progress').textContent = (topicLabel ? topicLabel + '　' : '') + (index + 1) + ' / ' + questions.length + '問';
    get('prompt').textContent = question.prompt;
    const context = get('question-context');
    if (context) {
      const details = [...question.conditions, ...question.context];
      context.replaceChildren(...details.map(text => {
        const item = document.createElement('li');
        item.textContent = text;
        return item;
      }));
      context.hidden = !details.length;
    }
    const code = get('question-code');
    if (code) {
      code.textContent = question.code || '';
      code.hidden = !question.code;
    }
    const labels = question.choices.map(choice => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'answer';
      radio.value = choice.value;
      radio.required = true;
      radio.checked = choice.value === (answers[index] ?? draft);
      label.append(radio, choice.text);
      return label;
    });
    get('choices').replaceChildren(...labels);
    form.querySelector('button').hidden = false;
    get('result').hidden = true;
    get('next').hidden = true;
    get('exit-topic-review')?.toggleAttribute('hidden', !topicReview);
    get('practice-exit')?.toggleAttribute('hidden', Boolean(topicReview));
    if (studyLinks) studyLinks.hidden = true;
    review.open = false;
    review.hidden = Boolean(question.code || question.context.length);
    previewContainer.replaceChildren();
    get('source').href = question.path;
    get('source').textContent = question.title + 'の教材ページを開く';
    get('source').hidden = false;
    window.focusDojoQuestion(get('progress'), get('prompt'));
    if (answers[index] !== undefined) showAnswer(answers[index]);
  }

  function openExercise(isReview = false) {
    linkedLesson = null;
    reviewing = isReview;
    if (reviewGuide) {
      get('practice-continuity').hidden = isReview;
      get('exit-practice-review').hidden = !isReview || Boolean(topicReview);
    }
    get('setup').hidden = true;
    get('summary').hidden = true;
    get('exercise').hidden = false;
    showQuestion();
  }

  function dojoAnalyticsEnabled() {
    return series === 'it-passport' && practiceAnalyticsEnabled();
  }

  function practiceAnalyticsEnabled() {
    return !qa && window.itzukanAnalyticsOptOut === false && !window["ga-disable-G-J0PDHL2KZL"] && typeof window.gtag === 'function';
  }

  function recordDojoVisit() {
    if (!dojoAnalyticsEnabled()) return;
    const key = 'itzukan.it-passport.dojo-first-day.v1';
    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(new Date());
    try {
      const firstDay = localStorage.getItem(key);
      const valid = /^\d{4}-\d{2}-\d{2}$/.test(firstDay ?? '');
      laterDojoVisit = valid && firstDay < today;
      if (!valid || firstDay > today) localStorage.setItem(key, today);
    } catch { /* The review still works when browser storage is unavailable. */ }
  }

  function trackDojo(event, data) {
    if (dojoAnalyticsEnabled()) window.gtag('event', event, data);
  }

  function trackLaterReview(count) {
    if (laterDojoVisit) trackDojo('it_passport_daily_review_return', { question_count: count });
  }

  function trackPractice(event) {
    trackDojo(event, {
      question_count: questions.length,
      ...(reviewing ? { review_entry: reviewEntry } : {}),
      ...(activeTopic ? { practice_mode: 'topic' } : {}),
    });
  }

  function start(count, avoidPrevious = false, topicId = null, selection = bank) {
    if (topicMode && !topicId) return;
    const pool = topicId ? topicChoices.get(topicId)?.items || [] : selection;
    if (count < 1 || count > pool.length) return;
    activeTopic = topicId;
    closeTransfer();
    const candidates = shuffled(pool);
    if (avoidPrevious) {
      const previous = new Set(questions.map(question => question.id));
      candidates.sort((left, right) => Number(previous.has(left.id)) - Number(previous.has(right.id)));
    }
    questions = candidates.slice(0, count).map(question => ({
      ...question,
      choices: shuffled(question.choices),
    }));
    index = 0;
    answers = [];
    draft = null;
    const lessonId = linkedLesson?.topicId === topicId ? linkedLesson.materialId : null;
    openExercise();
    saveProgress(true);
    trackPractice('it_passport_dojo_start');
    if (lessonId && practiceAnalyticsEnabled()) {
      window.gtag('event', 'dojo_lesson_topic_start', {
        material_id: lessonId, dojo_series: series, topic_id: topicId, question_count: questions.length,
      });
    }
  }

  function populateTopics() {
    if (!topicPicker) return;
    const selected = topicSelect.value;
    topicChoices.clear();
    for (const question of bank) {
      if (!question.topic) continue;
      const { id, label } = question.topic;
      if (!topicChoices.has(id)) topicChoices.set(id, { label, items: [] });
      topicChoices.get(id).items.push(question);
    }
    topicSelect.replaceChildren(new Option('小分野を選ぶ', ''));
    for (const [id, { label }] of topicChoices) topicSelect.add(new Option(label, id));
    const requested = query.get('topic');
    topicSelect.value = topicChoices.has(selected) ? selected : topicChoices.has(requested) ? requested : '';
    updateTopicStart();
    topicPicker.hidden = false;
  }

  function updateTopicStart() {
    const count = Math.min(3, topicChoices.get(topicSelect.value)?.items.length || 0);
    topicStart.disabled = !count;
    topicStart.textContent = count ? count + '問を解く' : '練習を始める';
  }

  function startLinkedTopic() {
    if (!topicMode || query.get('start') !== '1' || transferToken) return;
    const id = query.get('topic');
    const topic = topicChoices.get(id);
    if (!topic) return;
    const materialId = query.get('from_lesson');
    if (materialId && topic.items.some(question => question.materialId === materialId)) {
      linkedLesson = { topicId: id, materialId };
    }
    query.delete('start');
    query.delete('from_lesson');
    const current = new URL(location.href);
    current.searchParams.delete('start');
    current.searchParams.delete('from_lesson');
    history.replaceState(history.state, '', current);
    if (sync?.snapshot() || savedRaw) return;
    start(Math.min(3, topic.items.length), false, id);
  }

  topicPicker?.addEventListener('submit', event => {
    event.preventDefault();
    const id = topicSelect.value;
    const topic = topicChoices.get(id);
    if (!topic) return;
    if (!sync?.signedIn()) localResume();
    const saved = sync?.signedIn() ? sync.snapshot() : savedRaw;
    if (saved && !window.confirm('小分野練習の途中経過を置き換えて、新しく練習を始めますか？')) return;
    start(Math.min(3, topic.items.length), false, id);
  });
  topicSelect?.addEventListener('change', updateTopicStart);

  function startTenFromQuick() {
    const signedIn = sync?.signedIn();
    if (!signedIn) localResume();
    const saved = signedIn ? sync.snapshot() : savedRaw;
    if (saved && !window.confirm('通常コースの途中経過を置き換えて、新しく10問を始めますか？')) return false;
    start(10);
    return true;
  }

  function resizeReview() {
    const frame = previewContainer.querySelector('iframe');
    const body = frame?.contentDocument?.body;
    if (review.open && body) frame.style.height = Math.ceil(body.getBoundingClientRect().height + 4) + 'px';
  }

  function showReview() {
    if (!review.open) return;
    if (previewContainer.firstChild) {
      resizeReview();
      return;
    }
    const question = questions[index];
    if (!question?.sections.length) return;
    // Reuse the static lesson diagrams without running scripts or recording a second page view.
    const preview = document.implementation.createHTMLDocument(question.title);
    preview.documentElement.lang = 'ja';
    preview.head.append(...[...question.page.querySelectorAll('style, link[rel="stylesheet"]')]
      .map(element => preview.importNode(element, true)));
    const style = preview.createElement('style');
    style.textContent = 'body{margin:0;display:flow-root}main.wrap{padding-block:8px;width:calc(100% - 16px)}main>.panel:first-child{margin-top:0}';
    preview.head.append(style);
    const main = preview.createElement('main');
    main.className = 'wrap';
    main.append(...question.sections
      .filter(section => !studyLinks || !section.querySelector('[data-dojo-sql-trial]'))
      .map(section => preview.importNode(section, true)));
    for (const element of main.querySelectorAll('script, form, iframe')) element.remove();
    for (const input of main.querySelectorAll('input, button, select, textarea')) input.disabled = true;
    preview.body.append(main);

    const frame = document.createElement('iframe');
    frame.title = question.title + 'の解説';
    frame.setAttribute('sandbox', 'allow-same-origin');
    frame.addEventListener('load', resizeReview);
    frame.srcdoc = '<!doctype html>' + preview.documentElement.outerHTML;
    previewContainer.append(frame);
  }

  function showAnswer(selected) {
    const question = questions[index];
    const correct = selected === question.answer;
    for (const input of form.querySelectorAll('input')) input.disabled = true;
    form.querySelector('button').hidden = true;
    const answer = question.choices.find(choice => choice.value === question.answer);
    get('verdict').textContent = correct ? '✓ 正解' : '✕ 不正解';
    get('explanation').textContent = (correct ? '' : '正解は「' + answer.text + '」。') + question.explanation;
    get('result').dataset.correct = String(correct);
    get('result').hidden = false;
    const last = index + 1 === questions.length;
    get('next').textContent = last ? (topicReview ? '元の結果に戻る' : '結果を見る') : '次の問題';
    if (topicReview && last) get('exit-topic-review')?.setAttribute('hidden', '');
    get('next').hidden = false;
    if (studyLinks) {
      get('source').hidden = true;
      studyLesson.href = question.path;
      studyLesson.dataset.materialId = question.page.querySelector('main')?.dataset.feedbackMaterial || '';
      const trial = question.page.querySelector('[data-dojo-sql-trial]');
      if (trial) {
        const url = new URL(trial.getAttribute('href'), location.origin);
        // Keep the exercise selection without counting the dojo as a lesson referral.
        url.searchParams.delete('from');
        studySqlTrial.href = url.pathname + url.search;
      }
      studySqlTrial.hidden = !trial;
      studyLinks.hidden = false;
    }
    review.hidden = false;
    review.open = true;
  }

  form.addEventListener('change', event => {
    if (event.target.name !== 'answer' || answers[index] !== undefined) return;
    draft = event.target.value;
    saveProgress();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (answers[index] !== undefined) return;
    const selected = new FormData(form).get('answer');
    if (selected === null) return;
    answers.push(selected);
    window.itzukanDojoAnswered?.();
    draft = null;
    const question = questions[index];
    if (selected === question.answer) topicReview?.cleared.add(question.id);
    void exam?.recordPractice(question.id, selected === question.answer);
    saveProgress();
    showAnswer(selected);
    if (answers.length === questions.length) {
      if (reviewGuide) savedReview = saveReview();
      trackPractice(reviewing ? 'it_passport_dojo_review_complete' : 'it_passport_dojo_complete');
    }
    get('result').focus();
  });

  async function showSavedReview() {
    if (!reviewGuide) return;
    const panel = get('saved-practice-review');
    const button = get('retry-saved-questions');
    const revision = accountRevision;
    panel.hidden = true;
    button.onclick = null;
    try {
      await savedReview;
      const key = await sync?.reviewStorageKey();
      if (!key || revision !== accountRevision) return;
      const ids = JSON.parse(localStorage.getItem(key));
      if (!Array.isArray(ids)) return;
      const pendingIds = exam && series === 'it-passport' ? await exam.pendingPracticeIds(ids) : ids;
      if (revision !== accountRevision) return;
      const saved = bank.filter(question => pendingIds.includes(question.id));
      if (!saved.length) return;
      button.textContent = '前回間違えた' + saved.length + '問を解き直す';
      button.onclick = () => startReview(saved, 'saved_review');
      panel.hidden = false;
    } catch { /* The regular practice is available without browser storage. */ }
  }

  async function saveReview() {
    const revision = accountRevision;
    const missed = questions.filter((question, position) => answers[position] !== question.answer);
    const fromReview = reviewing;
    const solved = new Set(questions.filter(question => !missed.includes(question)).map(question => question.id));
    try {
      const key = await sync?.reviewStorageKey();
      if (!key || revision !== accountRevision) return;
      const saved = fromReview ? JSON.parse(localStorage.getItem(key)) : [];
      const pending = fromReview
        ? (Array.isArray(saved) ? saved.filter(id => !solved.has(id)) : [])
        : missed.map(question => question.id);
      if (pending.length) localStorage.setItem(key, JSON.stringify(pending));
      else localStorage.removeItem(key);
      return pending.length > 0;
    } catch { /* Immediate review remains available from the result screen. */ }
    return false;
  }

  function startReview(items, entry) {
    if (!items.length) return;
    closeTransfer();
    questions = items.map(question => ({ ...question, choices: shuffled(question.choices) }));
    index = 0;
    answers = [];
    draft = null;
    reviewEntry = entry;
    openExercise(true);
    trackPractice('it_passport_dojo_review_start');
  }

  function startTopicReview(items, label, returnToResults) {
    const previous = { questions, index, answers, draft, reviewing, reviewEntry };
    topicReview = { label, cleared: new Set(), previous, returnToResults };
    startReview(items, 'topic_result');
  }

  function exitTopicReview() {
    if (!topicReview) return;
    const { cleared, previous, returnToResults } = topicReview;
    topicReview = null;
    ({ questions, index, answers, draft, reviewing, reviewEntry } = previous);
    get('exercise').hidden = true;
    get('exit-topic-review')?.setAttribute('hidden', '');
    returnToResults(cleared);
  }

  function renderTopicReview(container, missed, onRetry) {
    if (!container) return;
    const topics = new Map();
    for (const question of missed) {
      const { topic } = question;
      if (!topic) continue;
      const entry = topics.get(topic.id) ?? { label: topic.label, items: [] };
      entry.items.push(question);
      topics.set(topic.id, entry);
    }
    const heading = document.createElement('h3');
    heading.textContent = '復習する小分野';
    const list = document.createElement('ul');
    list.className = 'practice-topic-links';
    for (const [id, { label, items }] of [...topics].sort((left, right) => right[1].items.length - left[1].items.length)) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = '/materials/categories/#' + encodeURIComponent(id);
      link.textContent = label + 'の教材を見る';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = items.length + '問を解き直す';
      retry.setAttribute('aria-label', label + 'の' + retry.textContent);
      retry.hidden = !onRetry;
      retry.addEventListener('click', () => onRetry?.(items, label));
      item.append(link, retry);
      list.append(item);
    }
    container.replaceChildren(heading, list);
    container.hidden = !topics.size;
  }

  function showReviewGuide(missed, correctCount) {
    reviewBatch = missed;
    const grouped = new Map();
    for (const question of missed) {
      if (!grouped.has(question.path)) grouped.set(question.path, []);
      grouped.get(question.path).push(question);
    }
    get('practice-review-note').textContent = missed.length
      ? '今回間違えた問題から、読み直す教材をまとめました。'
      : correctCount === questions.length ? '全問正解！ 次は別の問題に挑戦しましょう。'
      : '今回間違えた問題はすべて解き直しました。';
    const ranked = [...grouped.values()].sort((left, right) => right.length - left.length);
    get('practice-review-materials').replaceChildren(...ranked.map(items => {
      const [{ title, path }] = items;
      const card = document.createElement('li');
      const link = document.createElement('a');
      link.href = path;
      link.textContent = title;
      const details = document.createElement('details');
      const heading = document.createElement('summary');
      heading.textContent = '間違えた問題を確認する（' + items.length + '問）';
      details.append(heading);
      for (const question of items) {
        const prompt = document.createElement('p');
        prompt.textContent = question.prompt;
        const answer = document.createElement('p');
        answer.textContent = '正解は「' + question.choices.find(choice => choice.value === question.answer).text + '」。' + question.explanation;
        details.append(prompt, answer);
      }
      card.append(link, details);
      return card;
    }));
    const sameSize = questions.length === 10;
    get('again').hidden = sameSize || reviewing;
    get('retry-missed-questions').hidden = !missed.length;
    get('retry-missed-questions').textContent = '間違えた' + missed.length + '問を解き直す';
    get('practice-next-ten').hidden = topicMode;
    get('practice-next-ten').classList.toggle('secondary', missed.length > 0);
    get('practice-next-ten').disabled = filteredBank().length < 10;
    const storageNote = get('practice-review-storage');
    storageNote.hidden = true;
    const revision = accountRevision;
    void savedReview.then(saved => {
      if (revision === accountRevision && reviewBatch === missed && missed.length && saved) storageNote.hidden = false;
    });
  }

  function showPracticeResult(missed) {
    const correctCount = questions.filter((question, position) => answers[position] === question.answer).length;
    get('exercise').hidden = true;
    get('summary').hidden = false;
    get('score').textContent = questions.length + '問中 ' + correctCount + '問正解';
    renderTopicReview(get('practice-review-topics'), missed, (items, label) => {
      startTopicReview(items, label, cleared => showPracticeResult(missed.filter(question => !cleared.has(question.id))));
    });
    if (reviewGuide) {
      const target = Math.ceil(questions.length * 0.8);
      const remaining = target - correctCount;
      get('practice-target').textContent = reviewing ? '間違えた問題の解き直し'
        : remaining <= 0 ? '🎯 今回の練習目標クリア'
        : '🎯 練習目標の' + target + '問まであと' + remaining + '問';
      showReviewGuide(missed, correctCount);
    }
    get('summary-title').focus();
  }

  get('next').addEventListener('click', () => {
    if (get('next').hidden) return;
    if (++index < questions.length) {
      showQuestion();
      saveProgress();
      return;
    }
    if (topicReview) {
      exitTopicReview();
      return;
    }
    if (!reviewing && sync?.signedIn()) {
      const status = get('summary-sync-status');
      if (!sync.save(null, message => {
        status.textContent = message;
        if (questions.length && !get('setup').hidden) showResume();
      })) status.textContent = '同期できませんでした。';
    } else if (!reviewing) {
      try {
        if (localStorage.getItem(storageKey) === savedRaw) localStorage.removeItem(storageKey);
      } catch {}
    }
    const missed = questions.filter((question, position) => answers[position] !== question.answer);
    showPracticeResult(missed);
  });
  get('exit-topic-review')?.addEventListener('click', exitTopicReview);
  get('retry-missed-questions')?.addEventListener('click', () => startReview(reviewBatch, 'result'));
  get('practice-next-ten')?.addEventListener('click', () => start(10, true, null, filteredBank()));
  get('again').addEventListener('click', () => start(Math.min(questions.length, filteredBank().length), false, activeTopic, filteredBank()));
  function showSetup() {
    get('summary').hidden = true;
    get('exercise').hidden = true;
    get('setup').hidden = false;
    exam?.renderSetup();
    showResume();
    void showSavedReview();
    get('setup-title').focus();
  }
  get('choose').addEventListener('click', showSetup);
  get('practice-exit')?.addEventListener('click', showSetup);
  get('exit-practice-review')?.addEventListener('click', showSetup);
  get('resume').addEventListener('click', () => {
    if (!resumable) return;
    closeTransfer();
    ({ questions, index, answers, draft, topicId: activeTopic } = resumable);
    openExercise();
    if (!sync?.signedIn()) saveProgress();
  });
  syncPanel?.addEventListener('dojo-sync-change', () => {
    accountRevision++;
    topicReview = null;
    activeTopic = null;
    reviewing = false;
    reviewBatch = [];
    questions = [];
    index = 0;
    answers = [];
    draft = null;
    form.reset();
    previewContainer.replaceChildren();
    get('resume-link').value = '';
    get('copy-status').textContent = '';
    get('storage-status').textContent = '';
    get('progress').textContent = '';
    get('prompt').textContent = '';
    get('choices').replaceChildren();
    for (const id of ['verdict', 'explanation', 'question-code', 'question-context']) {
      if (get(id)) get(id).textContent = '';
    }
    get('source').removeAttribute('href');
    get('score').textContent = '';
    get('summary-sync-status').textContent = '';
    get('exercise').hidden = true;
    get('summary').hidden = true;
    get('setup').hidden = false;
    showResume();
    showTransfer();
    void showSavedReview();
  });
  syncImport?.addEventListener('click', () => {
    if (!sync?.signedIn() || sync.snapshot()) return;
    const saved = localResume();
    if (!saved) return;
    closeTransfer();
    syncImport.hidden = true;
    ({ questions, index, answers, draft, topicId: activeTopic } = saved);
    openExercise();
    saveProgress();
  });
  get('copy-progress').addEventListener('click', copyProgress);
  get('accept-transfer').addEventListener('click', () => {
    if (!imported) return;
    ({ questions, index, answers, draft, topicId: activeTopic } = imported);
    closeTransfer();
    openExercise();
    saveProgress(true);
  });
  get('cancel-transfer').addEventListener('click', closeTransfer);
  get('retry').addEventListener('click', loadBank);
  countButtons.forEach(button => button.addEventListener('click', () => {
    const pool = filteredBank();
    start(button === allCount ? pool.length : Number(button.dataset.count), false, null, pool);
  }));
  review.addEventListener('toggle', showReview);
  window.addEventListener('resize', resizeReview);
  loadBank();
})();
