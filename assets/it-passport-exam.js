'use strict';

window.createItPassportExam = ({ sync, shuffled, showSetup }) => {
  const get = id => document.getElementById(id);
  const count = 100;
  const subjects = ['ストラテジ系', 'マネジメント系', 'テクノロジ系'];
  const open = get('exam-open');
  const restart = get('exam-restart');
  const exercise = get('exam-exercise');
  const results = get('exam-results');
  const reviewExercise = get('exam-review-exercise');
  const reviewForm = get('exam-review-question');
  const reviewResume = get('exam-review-resume');
  const dailyCard = get('exam-daily');
  const dailyOpen = get('exam-daily-open');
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
  let dailyMode = false;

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
    if (saved.review !== undefined) {
      const { cleared, current, draft, daily } = saved.review || {};
      const missed = position => Number.isInteger(position) && position >= 0 && position < count
        && saved.answers[position] !== bank.get(saved.round[position][0]).answer;
      if (!saved.finished || !Array.isArray(cleared) || cleared.length > count
          || new Set(cleared).size !== cleared.length || !cleared.every(missed)
          || (current !== null && (!missed(current) || cleared.includes(current)))
          || (draft !== null && (current === null || !saved.round[current][1].includes(draft)))) return null;
      if (daily !== undefined) {
        const { queue, total, draft: selection } = daily || {};
        if (!Number.isInteger(total) || total < 1 || total > 3
            || !Array.isArray(queue) || !queue.length || queue.length > total || new Set(queue).size !== queue.length
            || !queue.every(position => missed(position) && !cleared.includes(position))
            || (selection !== null && !saved.round[queue[0]][1].includes(selection))) return null;
      }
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
    get('exam-review-storage').textContent = message;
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
    reviewResume.hidden = state?.review?.current == null;
    reviewResume.disabled = open.disabled;
    const remaining = state?.finished ? remainingQuestions().length : 0;
    const daily = state?.review?.daily;
    dailyCard.hidden = !remaining;
    dailyOpen.disabled = open.disabled;
    dailyOpen.textContent = daily ? '今日の復習の続きから' : '復習を' + Math.min(3, remaining) + '問解く';
    get('exam-daily-count').textContent = daily
      ? '今回の復習はあと' + daily.queue.length + '問。'
      : '100問通しの復習が' + remaining + '問残っています。';
    get('exam-saved').textContent = state && !state.finished
      ? state.answers.filter(answer => answer !== null).length + ' / ' + count + '問 回答済み'
      : '';
    updateStatus();
  }

  async function loadSavedState() {
    const current = ++revision;
    open.disabled = true;
    restart.hidden = true;
    reviewResume.hidden = true;
    dailyCard.hidden = true;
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
    renderQuestion('exam', question, order, state.answers[state.index]);
    get('exam-previous').disabled = state.index === 0;
    get('exam-next').disabled = state.index === count - 1;
    updateProgress();
    get('exam-progress').focus();
  }

  function renderQuestion(prefix, question, order, selected) {
    get(prefix + '-prompt').textContent = question.prompt;
    const context = get(prefix + '-context');
    context.replaceChildren(...question.context.map(text => element('li', text)));
    context.hidden = !question.context.length;
    const code = get(prefix + '-code');
    code.textContent = question.code || '';
    code.hidden = !question.code;
    get(prefix + '-choices').replaceChildren(...order.map(value => {
      const label = element('label', question.choices.find(choice => choice.value === value).text);
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'exam-answer';
      radio.value = value;
      radio.checked = value === selected;
      radio.required = true;
      label.prepend(radio);
      return label;
    }));
  }

  function move(index) {
    state.index = index;
    save();
    showQuestion();
  }

  function showResults() {
    get('setup').hidden = true;
    exercise.hidden = true;
    reviewExercise.hidden = true;
    results.hidden = false;
    const graded = state.round.map(([id], index) => {
      const question = bank.get(id);
      return { question, index, picked: state.answers[index], correct: state.answers[index] === question.answer };
    });
    get('exam-total').textContent = count + '問中 ' + graded.filter(item => item.correct).length + '問正解';
    const remaining = remainingQuestions();
    renderReviewChoices(remaining);
    const missed = new Map();
    for (const { question } of remaining) {
      const lesson = missed.get(question.path) || { title: question.title, mistakes: 0 };
      lesson.mistakes++;
      missed.set(question.path, lesson);
    }
    get('exam-review-note').textContent = missed.size
      ? 'まだ解き直しが必要な問題に対応する教材です。'
      : '下の答え合わせから全問の解説を確認できます。';
    const recommended = [...missed].sort((a, b) => b[1].mistakes - a[1].mistakes)
      .map(([path, { title, mistakes }]) => {
        const item = document.createElement('li');
        const link = element('a', title);
        link.href = path;
        item.append(link, element('span', '残り' + mistakes + '問'));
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

  function remainingQuestions() {
    const cleared = new Set(state.review?.cleared);
    return state.round.map(([id], index) => ({ question: bank.get(id), index }))
      .filter(({ question, index }) => state.answers[index] !== question.answer && !cleared.has(index));
  }

  function renderReviewChoices(remaining) {
    get('exam-retry-note').textContent = remaining.length
      ? '残り' + remaining.length + '問。正解すると復習リストから外れます。'
      : '復習リストは空です。';
    const buttons = [];
    for (const subject of subjects) {
      const items = remaining.filter(item => item.question.subject === subject);
      if (!items.length) continue;
      const current = items.find(item => item.index === state.review?.current);
      const button = element('button', subject + (current ? 'の続きから' : 'を解き直す'));
      button.type = 'button';
      button.append(element('span', '残り' + items.length + '問'));
      button.addEventListener('click', () => {
        if (!current) {
          state.review = { ...state.review, cleared: state.review?.cleared || [], current: items[0].index, draft: null };
          save();
        }
        showReviewQuestion();
      });
      buttons.push(button);
    }
    get('exam-retry-subjects').replaceChildren(...buttons);
  }

  function showReviewQuestion(fromDaily = false) {
    dailyMode = fromDaily;
    const { daily } = state.review;
    const current = dailyMode ? daily.queue[0] : state.review.current;
    const draft = dailyMode ? daily.draft : state.review.draft;
    const [id, order] = state.round[current];
    const question = bank.get(id);
    get('setup').hidden = true;
    results.hidden = true;
    reviewExercise.hidden = false;
    get('exam-review-title').textContent = dailyMode ? '今日の復習3問' : question.subject + 'の解き直し';
    get('exam-review-remaining').textContent = dailyMode
      ? '第' + (daily.total - daily.queue.length + 1) + '問 / ' + daily.total + '問'
      : '残り' + remainingQuestions().filter(item => item.question.subject === question.subject).length + '問';
    get('exam-review-back').textContent = dailyMode ? '道場トップへ戻る' : '100問通しの結果に戻る';
    renderQuestion('exam-review', question, order, draft);
    get('exam-review-fields').disabled = false;
    reviewForm.querySelector('button').hidden = false;
    get('exam-review-feedback').hidden = true;
    get('exam-review-next').hidden = true;
    get('exam-review-title').focus();
  }

  function gradeReview(event) {
    event.preventDefault();
    const review = state.review;
    const { cleared, daily } = review;
    const current = dailyMode ? daily.queue[0] : review.current;
    const draft = dailyMode ? daily.draft : review.draft;
    if (current === null || draft === null) return;
    const question = bank.get(state.round[current][0]);
    const correct = question.answer === draft;
    if (correct) cleared.push(current);
    const remaining = remainingQuestions().filter(item => item.question.subject === question.subject);
    const next = remaining.find(item => item.index > current) || remaining[0];
    if (!dailyMode || (correct && review.current === current)) {
      review.current = next?.index ?? null;
      review.draft = null;
    }
    if (daily && (dailyMode || correct)) {
      if (daily.queue[0] === current) daily.draft = null;
      daily.queue = daily.queue.filter(position => position !== current);
      if (!daily.queue.length) delete review.daily;
    }
    save();
    get('exam-review-fields').disabled = true;
    reviewForm.querySelector('button').hidden = true;
    get('exam-review-remaining').textContent = dailyMode
      ? (daily.total - daily.queue.length) + ' / ' + daily.total + '問 解き直し済み'
      : '残り' + remaining.length + '問';
    get('exam-review-verdict').textContent = correct ? '正解。復習リストから外しました。'
      : '不正解。正解は「' + question.choices.find(choice => choice.value === question.answer).text + '」です。';
    get('exam-review-explanation').textContent = question.explanation;
    get('exam-review-lesson').href = question.path;
    const nextButton = get('exam-review-next');
    nextButton.hidden = dailyMode ? !review.daily : !next;
    nextButton.textContent = !dailyMode && next?.index === current ? 'もう一度解く' : '次の復習問題';
    const feedback = get('exam-review-feedback');
    feedback.dataset.correct = String(correct);
    feedback.hidden = false;
    feedback.focus();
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
    reviewExercise.hidden = true;
    renderSetup();
    showSetup();
    if (cloud && !pending && !cloud.conflict && !cloud.error) void refresh();
  }

  open.addEventListener('click', () => {
    if (state?.finished) showResults();
    else if (state) showQuestion();
    else start();
  });
  dailyOpen.addEventListener('click', () => {
    state.review ??= { cleared: [], current: null, draft: null };
    if (!state.review.daily) {
      const queue = remainingQuestions().slice(0, 3).map(item => item.index);
      state.review.daily = { queue, total: queue.length, draft: null };
      save();
    }
    showReviewQuestion(true);
  });
  reviewResume.addEventListener('click', () => showReviewQuestion());
  reviewForm.addEventListener('change', event => {
    const progress = dailyMode ? state.review.daily : state.review;
    progress.draft = event.target.value;
    save();
  });
  reviewForm.addEventListener('submit', gradeReview);
  get('exam-review-next').addEventListener('click', () => showReviewQuestion(dailyMode));
  get('exam-review-back').addEventListener('click', () => dailyMode ? exit() : showResults());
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
    reviewExercise.hidden = true;
    get('exam-choices').replaceChildren();
    get('exam-answered').textContent = '';
    get('exam-total').textContent = '';
    for (const id of ['exam-subjects', 'exam-materials', 'exam-other-materials', 'exam-answer-review', 'exam-retry-subjects', 'exam-review-choices']) {
      get(id).replaceChildren();
    }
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
