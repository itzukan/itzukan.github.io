'use strict';

window.createItPassportExam = ({ sync, shuffled, showSetup }) => {
  const get = id => document.getElementById(id);
  const count = 100;
  const subjects = ['ストラテジ系', 'マネジメント系', 'テクノロジ系'];
  const open = get('exam-open');
  const restart = get('exam-restart');
  const exercise = get('exam-exercise');
  const results = get('exam-results');
  const jump = get('exam-jump');
  const submit = get('exam-submit');
  const reload = get('exam-sync-reload');
  const clear = get('exam-clear');
  let bank = new Map();
  let state = null;
  let key = null;
  let revision = 0;
  let cloud = null;
  let pending = false;
  let edits = 0;
  let storageAvailable = false;

  function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function validated(saved) {
    if (!saved || !Array.isArray(saved.round) || saved.round.length !== count
        || !Array.isArray(saved.answers) || saved.answers.length !== count
        || !Number.isInteger(saved.index) || saved.index < 0 || saved.index >= count
        || typeof saved.finished !== 'boolean'
        || (saved.finished && saved.answers.includes(null))) return null;
    const seen = new Set();
    for (const [index, entry] of saved.round.entries()) {
      if (!Array.isArray(entry)) return null;
      const [id, order] = entry;
      const question = bank.get(id);
      if (!question || seen.has(id) || !Array.isArray(order)
          || order.length !== question.choices.length || new Set(order).size !== order.length
          || !question.choices.every(choice => order.includes(choice.value))
          || (saved.answers[index] !== null && !order.includes(saved.answers[index]))) return null;
      seen.add(id);
    }
    return saved;
  }

  function storeLocally() {
    storageAvailable = false;
    try {
      if (!key) return;
      if (state) localStorage.setItem(key, JSON.stringify({ exam: state, pending, version: cloud?.version }));
      else localStorage.removeItem(key);
      storageAvailable = true;
    } catch { /* The cloud copy can still be used when browser storage is unavailable. */ }
  }

  function updateStatus() {
    const local = storageAvailable ? 'このブラウザーに保存しました。' : 'このページを開いたままにしてください。';
    const message = !cloud ? local
      : cloud.conflict ? '別の端末で記録が更新されました。問題数の選択に戻ると、同期した記録を読み直せます。'
      : cloud.error ? '端末間の同期ができませんでした。' + local
      : cloud.loading || cloud.saving || pending ? '端末間で同期中…'
      : '同期しました。同じGoogleアカウントで別の端末から開けます。';
    get('exam-storage').textContent = message;
    get('exam-result-storage').textContent = message;
    const setupStatus = get('exam-sync-status');
    setupStatus.textContent = state || cloud?.loading || cloud?.error || cloud?.conflict ? message : '';
    setupStatus.hidden = !setupStatus.textContent;
    reload.hidden = !cloud || !(cloud.conflict || cloud.error);
    reload.disabled = Boolean(cloud?.loading || cloud?.saving);
    clear.hidden = !cloud || !state || cloud.version == null;
    clear.disabled = Boolean(cloud?.loading || cloud?.saving || cloud?.conflict || cloud?.error);
  }

  function save() {
    edits++;
    pending = Boolean(cloud);
    storeLocally();
    updateStatus();
    if (cloud) void flush(cloud);
  }

  async function flush(connection) {
    if (connection.saving || connection.loading || connection.conflict || connection.error || !pending) return;
    connection.saving = true;
    updateStatus();
    try {
      while (cloud === connection && pending) {
        const written = edits;
        const { version } = await connection.request('PUT', { version: connection.version, snapshot: state });
        if (cloud !== connection) return;
        connection.version = version;
        pending = written !== edits;
        storeLocally();
      }
    } catch (error) {
      connection.conflict = error.status === 409;
      connection.error = !connection.conflict;
    } finally {
      connection.saving = false;
      if (cloud === connection) updateStatus();
    }
  }

  async function refresh(discardLocal = false) {
    const connection = cloud;
    if (!connection || connection.loading || connection.saving) return;
    connection.loading = true;
    renderSetup();
    try {
      const { version, snapshot } = await connection.request('GET');
      if (cloud !== connection) return;
      connection.error = false;
      connection.conflict = false;
      if (pending && JSON.stringify(snapshot) === JSON.stringify(state)) pending = false;
      if (pending && !discardLocal && !(connection.version === undefined ? version === null : connection.version === version)) {
        connection.conflict = true;
      } else {
        connection.version = version;
        if (!pending || discardLocal) {
          state = validated(snapshot);
          pending = false;
        }
        storeLocally();
      }
    } catch {
      connection.error = true;
    } finally {
      connection.loading = false;
      if (cloud === connection) {
        renderSetup();
        void flush(connection);
      }
    }
  }

  function renderSetup() {
    open.textContent = state?.finished ? '前回の結果を見る' : state ? '100問の続きから' : '100問通しを始める';
    restart.hidden = !state;
    restart.disabled = Boolean(cloud?.loading);
    open.disabled = bank.size < count || Boolean(cloud?.loading);
    get('exam-saved').textContent = state && !state.finished
      ? state.answers.filter(answer => answer !== null).length + ' / ' + count + '問 回答済み'
      : '';
    updateStatus();
  }

  async function loadSavedState() {
    const current = ++revision;
    open.disabled = true;
    restart.hidden = true;
    if (bank.size < count) return;
    const [accountKey, request] = await Promise.all([
      sync?.reviewStorageKey().catch(() => null),
      sync?.examClient?.().catch(() => null),
    ]);
    if (revision !== current) return;
    key = accountKey ? accountKey + '.exam' : null;
    let saved;
    try {
      saved = key ? JSON.parse(localStorage.getItem(key)) : null;
      storageAvailable = Boolean(key);
    } catch { storageAvailable = false; }
    state = validated(saved?.exam ?? saved);
    pending = Boolean(request && state && (saved.pending ?? true));
    cloud = request ? { request, version: saved?.version } : null;
    if (cloud) await refresh();
    else renderSetup();
  }

  function start() {
    state = {
      round: shuffled([...bank.values()]).slice(0, count).map(question => [
        question.id, shuffled(question.choices).map(choice => choice.value),
      ]),
      answers: Array(count).fill(null),
      index: 0,
      finished: false,
    };
    save();
    showQuestion();
  }

  function updateProgress() {
    const answered = state.answers.filter(answer => answer !== null).length;
    get('exam-answered').textContent = answered + ' / ' + count + '問 回答済み';
    get('exam-unanswered').hidden = answered === count;
    submit.hidden = answered !== count;
    jump.replaceChildren(...state.answers.map((answer, index) => {
      const option = new Option('第' + (index + 1) + '問 · ' + (answer === null ? '未回答' : '回答済み'), index);
      option.selected = index === state.index;
      return option;
    }));
  }

  function showQuestion() {
    const [id, order] = state.round[state.index];
    const question = bank.get(id);
    get('setup').hidden = true;
    exercise.hidden = false;
    get('exam-progress').textContent = '第' + (state.index + 1) + '問 / ' + count + '問';
    get('exam-prompt').textContent = question.prompt;
    get('exam-context').replaceChildren(...question.context.map(text => element('li', text)));
    get('exam-context').hidden = !question.context.length;
    get('exam-code').textContent = question.code || '';
    get('exam-code').hidden = !question.code;
    get('exam-choices').replaceChildren(...order.map(value => {
      const label = element('label', question.choices.find(choice => choice.value === value).text);
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'exam-answer';
      radio.value = value;
      radio.checked = value === state.answers[state.index];
      label.prepend(radio);
      return label;
    }));
    get('exam-previous').disabled = state.index === 0;
    get('exam-next').disabled = state.index === count - 1;
    updateProgress();
    get('exam-progress').focus();
  }

  function move(index) {
    state.index = index;
    save();
    showQuestion();
  }

  function showResults() {
    get('setup').hidden = true;
    exercise.hidden = true;
    results.hidden = false;
    const graded = state.round.map(([id], index) => {
      const question = bank.get(id);
      return { question, index, picked: state.answers[index], correct: state.answers[index] === question.answer };
    });
    get('exam-total').textContent = count + '問中 ' + graded.filter(item => item.correct).length + '問正解';
    const missed = new Map();
    for (const { question, correct } of graded) {
      if (correct) continue;
      const lesson = missed.get(question.path) || { title: question.title, mistakes: 0 };
      lesson.mistakes++;
      missed.set(question.path, lesson);
    }
    get('exam-review-note').textContent = missed.size
      ? '間違えた問題が多かった教材から復習しましょう。'
      : '全問正解です。下の答え合わせから解説も確認できます。';
    const recommended = [...missed].sort((a, b) => b[1].mistakes - a[1].mistakes)
      .map(([path, { title, mistakes }]) => {
        const item = document.createElement('li');
        const link = element('a', title);
        link.href = path;
        item.append(link, element('span', mistakes + '問間違い'));
        return item;
      });
    get('exam-materials').replaceChildren(...recommended.slice(0, 3));
    get('exam-other-materials').replaceChildren(...recommended.slice(3));
    get('exam-more-materials').hidden = recommended.length <= 3;
    get('exam-more-materials').open = false;
    get('exam-more-materials-label').textContent = 'ほかの復習教材（' + Math.max(0, recommended.length - 3) + '件）';
    const breakdown = subjects.map(subject => {
      const items = graded.filter(item => item.question.subject === subject);
      const correct = items.filter(item => item.correct).length;
      const label = correct + ' / ' + items.length + '問正解';
      const card = document.createElement('li');
      const rate = items.length ? Math.round(correct / items.length * 100) + '%' : '—';
      card.append(element('span', subject), element('strong', rate), element('span', label));
      const review = document.createElement('details');
      const list = document.createElement('ol');
      for (const item of items) list.append(renderAnswer(item));
      review.append(element('summary', subject + '（' + label + '）'), list);
      return { card, review };
    });
    get('exam-subjects').replaceChildren(...breakdown.map(item => item.card));
    get('exam-answer-review').replaceChildren(...breakdown.map(item => item.review));
    get('exam-results-title').focus();
  }

  function renderAnswer({ question, index, picked, correct }) {
    const item = document.createElement('li');
    item.value = index + 1;
    const choiceText = value => question.choices.find(choice => choice.value === value).text;
    item.append(element('strong', question.prompt));
    if (question.context.length) {
      const context = document.createElement('ul');
      context.append(...question.context.map(text => element('li', text)));
      item.append(context);
    }
    if (question.code) item.append(element('pre', question.code));
    const verdict = element('p', correct ? '✓ 正解' : '× 不正解');
    verdict.dataset.correct = String(correct);
    item.append(verdict, element('p', 'あなたの答え　' + choiceText(picked)));
    if (!correct) item.append(element('p', '正解　' + choiceText(question.answer)));
    item.append(element('p', question.explanation));
    return item;
  }

  function exit() {
    exercise.hidden = true;
    results.hidden = true;
    renderSetup();
    showSetup();
    if (cloud && !pending && !cloud.conflict && !cloud.error) void refresh();
  }

  open.addEventListener('click', () => {
    if (state?.finished) showResults();
    else if (state) showQuestion();
    else start();
  });
  restart.addEventListener('click', () => {
    if (window.confirm('前回の100問通しの記録を消して、最初から解きますか？')) start();
  });
  get('exam-question').addEventListener('change', event => {
    state.answers[state.index] = event.target.value;
    save();
    updateProgress();
  });
  get('exam-next').addEventListener('click', () => move(state.index + 1));
  get('exam-previous').addEventListener('click', () => move(state.index - 1));
  jump.addEventListener('change', () => move(Number(jump.value)));
  get('exam-unanswered').addEventListener('click', () => {
    const next = state.answers.indexOf(null, state.index + 1);
    move(next === -1 ? state.answers.indexOf(null) : next);
  });
  submit.addEventListener('click', () => {
    if (state.answers.includes(null) || !window.confirm('ここで回答を確定し、100問を採点しますか？')) return;
    state.finished = true;
    save();
    showResults();
  });
  get('exam-exit').addEventListener('click', exit);
  get('exam-results-exit').addEventListener('click', exit);
  reload.addEventListener('click', () => {
    if (!cloud?.conflict || window.confirm('この端末で同期できていない回答を破棄して、同期済みの記録を読み直しますか？')) {
      void refresh(Boolean(cloud?.conflict));
    }
  });
  clear.addEventListener('click', async () => {
    if (!window.confirm('100問通しの同期した記録を削除しますか？')) return;
    const connection = cloud;
    connection.loading = true;
    renderSetup();
    try {
      const { version } = await connection.request('DELETE', { version: connection.version });
      if (cloud !== connection) return;
      connection.version = version;
      state = null;
      pending = false;
      storeLocally();
    } catch (error) {
      connection.conflict = error.status === 409;
      connection.error = !connection.conflict;
    } finally {
      connection.loading = false;
      if (cloud === connection) renderSetup();
    }
  });
  function refreshOnReturn() {
    if (document.visibilityState === 'visible' && !get('setup').hidden && !pending && !cloud?.conflict) void refresh();
  }
  window.addEventListener('focus', refreshOnReturn);
  window.addEventListener('pageshow', refreshOnReturn);
  document.addEventListener('visibilitychange', refreshOnReturn);
  get('dojo-sync')?.addEventListener('dojo-sync-change', () => {
    exercise.hidden = true;
    results.hidden = true;
    get('exam-choices').replaceChildren();
    get('exam-answered').textContent = '';
    get('exam-total').textContent = '';
    for (const id of ['exam-subjects', 'exam-materials', 'exam-other-materials', 'exam-answer-review']) get(id).replaceChildren();
    state = null;
    key = null;
    cloud = null;
    pending = false;
    get('exam-saved').textContent = '';
    void loadSavedState();
  });

  return {
    setBank(questions) {
      bank = questions.every(question => subjects.includes(question.subject))
        && subjects.every(subject => questions.some(question => question.subject === subject))
        ? new Map(questions.map(question => [question.id, question])) : new Map();
      void loadSavedState();
    },
  };
};
