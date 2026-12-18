'use strict';

window.createItPassportExam = ({ count = 100, canOpenExam = () => true, series = 'it-passport', sync, shuffled, showSetup, startTenFromQuick, trackDojo, trackLaterReview, renderTopicReview, startTopicReview }) => {
  const get = id => document.getElementById(id);
  const subjects = ['ストラテジ系', 'マネジメント系', 'テクノロジ系'];
  const open = get('exam-open');
  const restart = get('exam-restart');
  const exercise = get('exam-exercise');
  const results = get('exam-results');
  const reviewExercise = get('exam-review-exercise');
  const quickResult = get('quick-result');
  const quickResultOpen = get('quick-result-open');
  const quickRetry = get('quick-result-retry');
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
  let practice = null;
  let importLegacy = false;
  let key = null;
  let revision = 0;
  let ready = Promise.resolve();
  let loadingAccount = true;
  let cloud = null;
  let pending = false;
  let edits = 0;
  let storageAvailable = false;
  let batchMode = null;
  let quickView = null;
  let quickPosition = 0;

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

  function snapshotOfState() {
    if (!practice) return state;
    const { missed, daily, quick } = practice;
    return { ...state, practiceReview: { missed, daily, quick } };
  }

  function restoreBatch(batch, eligible, minTotal = 1) {
    if (!batch || !Array.isArray(batch.queue) || !Number.isInteger(batch.total) || batch.total < minTotal || batch.total > 3) return;
    const queue = [...new Set(batch.queue.filter(id => eligible.has(id)))].slice(0, batch.total);
    if (!queue.length) return;
    const draft = queue[0] === batch.queue[0] && bank.get(queue[0]).choices.some(choice => choice.value === batch.draft)
      ? batch.draft : null;
    return { queue, total: batch.total, draft };
  }

  function restoreSnapshot(snapshot) {
    state = validated(snapshot);
    const stored = snapshot?.practiceReview;
    importLegacy = !stored;
    practice = Array.isArray(stored?.missed) ? { missed: [...new Set(stored.missed.filter(id => bank.has(id)))] } : null;
    const legacy = state?.review?.daily;
    const daily = stored?.daily ?? (legacy && {
      ...legacy, queue: legacy.queue.map(position => state.round[position][0]),
    });
    if (legacy) delete state.review.daily;
    const dailyBatch = restoreBatch(daily, new Set(dueIds()));
    const quickBatch = restoreBatch(stored?.quick, bank, 3);
    if (quickBatch) {
      const answered = Array.isArray(stored.quick.history) ? stored.quick.history : [];
      quickBatch.history = answered.filter(entry => Array.isArray(entry) && !quickBatch.queue.includes(entry[0])
        && bank.get(entry[0])?.choices.some(choice => choice.value === entry[1])).slice(0, 3 - quickBatch.queue.length);
    }
    if (dailyBatch || quickBatch) practice = { ...practice, missed: practice?.missed || [], daily: dailyBatch, quick: quickBatch };
  }

  function importPreviousPractice(accountKey) {
    if (!accountKey || !importLegacy || cloud?.error || cloud?.conflict || (cloud?.version && !state && !practice)) return;
    try {
      const ids = JSON.parse(localStorage.getItem(accountKey));
      if (!Array.isArray(ids)) return;
      const missed = [...new Set(ids.filter(id => bank.has(id)))];
      if (!missed.length) return;
      practice = { ...practice, missed };
      importLegacy = false;
      save();
    } catch { /* The current review remains available without browser storage. */ }
  }

  function storeLocally() {
    storageAvailable = false;
    try {
      if (!key) return;
      if (state || practice) localStorage.setItem(key, JSON.stringify({ exam: snapshotOfState(), pending, version: cloud?.version }));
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
    const quickStorage = get('quick-result-storage');
    if (quickStorage) quickStorage.textContent = cloud && !cloud.loading && !cloud.saving && !cloud.error && !cloud.conflict && !pending
      ? '復習リストを同期しました。' : message;
    const setupStatus = get('exam-sync-status');
    setupStatus.textContent = state || practice || cloud?.loading || cloud?.error || cloud?.conflict ? message : '';
    setupStatus.hidden = !setupStatus.textContent;
    reload.hidden = !cloud || !(cloud.conflict || cloud.error);
    reload.disabled = Boolean(cloud?.loading || cloud?.saving);
    clear.hidden = !cloud || !(state || practice?.missed.length || practice?.quick) || cloud.version == null;
    clear.textContent = state ? '同期した記録を削除' : '同期した練習・復習を削除';
    clear.disabled = Boolean(cloud?.loading || cloud?.saving || cloud?.conflict || cloud?.error);
  }

  function save() {
    edits++;
    pending = Boolean(cloud);
    if (!cloud && (!exercise.hidden || !reviewExercise.hidden)) {
      window.noteDojoRound?.(series + '-exam', null, exercise.hidden ? batchMode : 'exam');
    }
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
        const { version } = await connection.request('PUT', { version: connection.version, snapshot: snapshotOfState() });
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
      if (pending && JSON.stringify(snapshot) === JSON.stringify(snapshotOfState())) pending = false;
      if (pending && !discardLocal && !(connection.version === undefined ? version === null : connection.version === version)) {
        connection.conflict = true;
      } else {
        connection.version = version;
        if (!pending || discardLocal) {
          restoreSnapshot(snapshot);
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
    const answered = state?.answers.filter(answer => answer !== null).length ?? 0;
    open.textContent = state?.finished ? '前回の結果を見る' : answered ? count + '問の続きから' : open.dataset.startLabel || count + '問通しを始める';
    restart.hidden = !state?.finished && !answered;
    const unavailable = loadingAccount || bank.size < count || Boolean(cloud?.loading);
    restart.disabled = loadingAccount || Boolean(cloud?.loading) || !canOpenExam();
    open.disabled = unavailable || !canOpenExam();
    reviewResume.hidden = state?.review?.current == null;
    reviewResume.disabled = unavailable;
    if (answered && !state.finished) window.resumeDojoRound?.('exam', open);
    if (dailyCard) {
      const remaining = dueIds().length;
      const quick = practice?.quick;
      const mode = quickResult && (quick || !remaining) ? 'quick' : 'daily';
      const active = practice?.[mode];
      const started = active && active.queue.length < active.total;
      dailyCard.hidden = loadingAccount || bank.size < count || (!quickResult && !remaining);
      dailyOpen.disabled = unavailable;
      if (started && mode === 'quick') window.resumeDojoRound?.('quick', dailyOpen);
      get('exam-daily-label').textContent = mode === 'quick' ? '教材からランダム出題' : '今日の復習3問';
      dailyOpen.textContent = mode === 'quick'
        ? (started ? '教材3問の続きから' : '教材から3問解く')
        : (started ? '今日の復習の続きから' : '復習を' + (active?.total ?? Math.min(3, remaining)) + '問解く');
      get('exam-daily-count').textContent = started
        ? '今回の' + (mode === 'quick' ? '練習' : '復習') + 'はあと' + active.queue.length + '問。'
        : mode === 'quick' ? 'ランダムに出題し、1問ずつ答え合わせできます。' : '復習が' + remaining + '問残っています。';
    }
    get('exam-saved').textContent = answered && !state.finished
      ? answered + ' / ' + count + '問 回答済み'
      : '';
    updateStatus();
  }

  async function loadSavedState() {
    const current = ++revision;
    loadingAccount = true;
    open.disabled = true;
    restart.hidden = true;
    reviewResume.hidden = true;
    if (dailyCard) dailyCard.hidden = true;
    if (bank.size < count) return;
    const [accountKey, request] = await Promise.all([
      sync?.reviewStorageKey().catch(() => null),
      sync?.examClient?.().catch(() => null),
    ]);
    if (revision !== current) return;
    key = accountKey ? accountKey + (series === 'it-passport' ? '.exam' : '.' + series + '-exam') : null;
    let saved;
    try {
      saved = key ? JSON.parse(localStorage.getItem(key)) : null;
      storageAvailable = Boolean(key);
    } catch { storageAvailable = false; }
    restoreSnapshot(saved?.exam ?? saved);
    pending = Boolean(request && (state || practice) && (saved.pending ?? true));
    cloud = request ? { request, version: saved?.version } : null;
    if (cloud) await refresh();
    if (revision !== current) return;
    if (dailyCard) importPreviousPractice(accountKey);
    loadingAccount = false;
    renderSetup();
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
    const due = new Set(dueIds());
    for (const id of practice?.daily?.queue || []) {
      if (!due.has(id)) advanceDaily(id);
    }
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
    window.focusDojoQuestion(get('exam-progress'), get('exam-prompt'));
  }

  function renderQuestion(prefix, question, order, selected) {
    get(prefix + '-prompt').textContent = question.prompt;
    const context = get(prefix + '-context');
    const details = [...question.conditions, ...question.context];
    context.replaceChildren(...details.map(text => element('li', text)));
    context.hidden = !details.length;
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
    renderTopicReview?.(get('exam-review-topics'), remaining.map(({ question }) => question), (items, label) => {
      results.hidden = true;
      startTopicReview(items, label, showResults);
    });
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
    if (!state?.finished) return [];
    const cleared = new Set(state.review?.cleared);
    return state.round.map(([id], index) => ({ question: bank.get(id), index }))
      .filter(({ question, index }) => state.answers[index] !== question.answer && !cleared.has(index));
  }

  function dueIds() {
    return [...new Set([...(practice?.missed || []), ...remainingQuestions().map(item => item.question.id)])];
  }

  function advanceSubject(index, subject) {
    const remaining = remainingQuestions().filter(item => item.question.subject === subject);
    const next = remaining.find(item => item.index > index) || remaining[0];
    state.review.current = next?.index ?? null;
    state.review.draft = null;
    return next;
  }

  function advanceDaily(id) {
    advanceBatch('daily', id);
  }

  function advanceBatch(mode, id) {
    const batch = practice?.[mode];
    if (!batch?.queue.includes(id)) return;
    if (batch.queue[0] === id) batch.draft = null;
    batch.queue = batch.queue.filter(item => item !== id);
    if (!batch.queue.length) delete practice[mode];
  }

  function addMissed(id) {
    practice ??= { missed: [] };
    if (practice.missed.includes(id)) return false;
    practice.missed.push(id);
    return true;
  }

  function clearQuestion(id) {
    const exam = remainingQuestions().find(item => item.question.id === id);
    const inPractice = practice?.missed.includes(id);
    if (!exam && !inPractice) return false;
    if (inPractice) practice.missed = practice.missed.filter(item => item !== id);
    if (exam) {
      state.review ??= { cleared: [], current: null, draft: null };
      state.review.cleared.push(exam.index);
      if (state.review.current === exam.index) advanceSubject(exam.index, exam.question.subject);
    }
    advanceDaily(id);
    return true;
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

  function showReviewQuestion(mode = null) {
    batchMode = mode;
    const batch = mode && practice[mode];
    const id = batch ? batch.queue[0] : state.round[state.review.current][0];
    const question = bank.get(id);
    const order = state?.round.find(entry => entry[0] === id)?.[1] ?? question.choices.map(choice => choice.value);
    const draft = batch ? batch.draft : state.review.draft;
    if (mode === 'quick') {
      quickView = batch;
      quickPosition = quickView.history.length;
    }
    get('setup').hidden = true;
    results.hidden = true;
    reviewExercise.hidden = false;
    get('exam-review-title').textContent = batch ? (mode === 'quick' ? '教材からランダム出題' : '今日の復習3問') : question.subject + 'の解き直し';
    get('exam-review-back').textContent = batch ? '道場トップへ戻る' : count + '問通しの結果に戻る';
    get('exam-review-remaining').textContent = batch
      ? '第' + (batch.total - batch.queue.length + 1) + '問 / ' + batch.total + '問'
      : '残り' + remainingQuestions().filter(item => item.question.subject === question.subject).length + '問';
    get('exam-review-back').textContent = batch ? '道場トップへ戻る' : count + '問通しの結果に戻る';
    renderQuestion('exam-review', question, order, draft);
    get('exam-review-fields').disabled = false;
    reviewForm.querySelector('button').hidden = false;
    get('exam-review-feedback').hidden = true;
    get('exam-review-next').hidden = true;
    if (quickResultOpen) quickResultOpen.hidden = true;
    const quickPrevious = get('exam-review-prev');
    if (quickPrevious) quickPrevious.hidden = mode !== 'quick' || quickPosition === 0;
    window.focusDojoQuestion(get('exam-review-title'), get('exam-review-prompt'));
  }

  function showQuickHistory(position) {
    if (position === quickView.history.length) {
      showReviewQuestion('quick');
      return;
    }
    quickPosition = position;
    const [id, answer] = quickView.history[position];
    const question = bank.get(id);
    const order = state?.round.find(entry => entry[0] === id)?.[1] ?? question.choices.map(choice => choice.value);
    const number = quickView.total - quickView.queue.length - quickView.history.length + position + 1;
    get('exam-review-remaining').textContent = '第' + number + '問 / ' + quickView.total + '問・回答済み';
    renderQuestion('exam-review', question, order, answer);
    get('exam-review-prev').hidden = position === 0;
    const next = get('exam-review-next');
    next.hidden = !quickView.queue.length && position === quickView.history.length - 1;
    next.textContent = '次の問題';
    quickResultOpen.hidden = !next.hidden;
    showReviewFeedback(question, answer === question.answer);
    window.focusDojoQuestion(get('exam-review-remaining'), get('exam-review-prompt'));
  }

  function gradeReview(event) {
    event.preventDefault();
    if (get('exam-review-fields').disabled) return;
    const batch = batchMode && practice?.[batchMode];
    const current = state?.review?.current;
    const id = batchMode ? batch?.queue[0] : state?.round[current]?.[0];
    const draft = batchMode ? batch?.draft : state?.review?.draft;
    if (!id || draft == null) return;
    window.itzukanDojoAnswered?.();
    const question = bank.get(id);
    const correct = question.answer === draft;
    const removed = correct && clearQuestion(id);
    if (batchMode === 'quick') {
      const added = !correct && !dueIds().includes(id);
      if (!correct) addMissed(id);
      batch.history.push([id, draft, added]);
    }
    if (batchMode) advanceBatch(batchMode, id);
    else if (!correct) advanceSubject(current, question.subject);
    save();
    if (batchMode === 'quick' && !practice.quick) {
      trackDojo('it_passport_quick_complete', { question_count: batch.total });
    }
    get('exam-review-remaining').textContent = batch
      ? (batch.total - batch.queue.length) + ' / ' + batch.total + '問 回答済み'
      : '残り' + remainingQuestions().filter(item => item.question.subject === question.subject).length + '問';
    const nextButton = get('exam-review-next');
    nextButton.hidden = batchMode ? !practice[batchMode] : state.review.current === null;
    if (quickResultOpen) quickResultOpen.hidden = batchMode !== 'quick' || !nextButton.hidden;
    nextButton.textContent = batchMode === 'quick' ? '次の問題'
      : !batchMode && state.review.current === current ? 'もう一度解く' : '次の復習問題';
    showReviewFeedback(question, correct, removed);
    get('exam-review-feedback').focus();
  }

  function showReviewFeedback(question, correct, removed = false) {
    get('exam-review-fields').disabled = true;
    reviewForm.querySelector('button').hidden = true;
    get('exam-review-verdict').textContent = correct ? (removed ? '正解。復習リストから外しました。' : '正解。')
      : '不正解。正解は「' + question.choices.find(choice => choice.value === question.answer).text + '」です。';
    get('exam-review-explanation').textContent = question.explanation;
    get('exam-review-lesson').href = question.path;
    const feedback = get('exam-review-feedback');
    feedback.dataset.correct = String(correct);
    feedback.hidden = false;
  }

  function quickMisses() {
    return quickView.history.filter(([id, answer]) => bank.get(id).answer !== answer);
  }

  function quickRetryQueue() {
    const due = new Set(dueIds());
    return quickMisses().map(([id]) => id).filter(id => due.has(id));
  }

  function showQuickResult() {
    const misses = quickMisses();
    const answered = quickView.history.length;
    const added = misses.filter(([, , recorded]) => recorded !== false).length;
    get('quick-result-score').textContent = answered + '問中' + (answered - misses.length) + '問正解';
    get('quick-result-added').textContent = '復習リストに追加した問題は' + added + '問です。';
    get('quick-result-storage').hidden = !misses.length;
    const retryQueue = quickRetryQueue();
    renderTopicReview?.(get('quick-review-topics'), retryQueue.map(id => bank.get(id)), (items, label) => {
      quickResult.hidden = true;
      startTopicReview(items, label, showQuickResult);
    });
    const retryCount = retryQueue.length;
    quickRetry.hidden = !retryCount;
    quickRetry.textContent = '間違えた' + retryCount + '問を解き直す';
    get('quick-result-ten').hidden = answered !== quickView.total || misses.length > 0;
    reviewExercise.hidden = true;
    quickResult.hidden = false;
    get('quick-result-title').focus();
  }

  function renderAnswer({ question, index, picked, correct }) {
    const item = document.createElement('li');
    item.value = index + 1;
    const choiceText = value => question.choices.find(choice => choice.value === value).text;
    item.append(element('strong', question.prompt));
    const details = [...question.conditions, ...question.context];
    if (details.length) {
      const context = document.createElement('ul');
      context.className = 'dojo-question-conditions';
      context.append(...details.map(text => element('li', text)));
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
    if (quickResult) quickResult.hidden = true;
    renderSetup();
    showSetup();
    if (cloud && !pending && !cloud.conflict && !cloud.error) void refresh();
  }

  open.addEventListener('click', () => {
    if (state?.finished) showResults();
    else if (state) showQuestion();
    else start();
  });
  dailyOpen?.addEventListener('click', () => {
    practice ??= { missed: [] };
    const due = dueIds();
    const mode = quickResult && (practice.quick || !due.length) ? 'quick' : 'daily';
    if (!practice[mode]) {
      const queue = mode === 'quick' ? shuffled([...bank.keys()]).slice(0, 3) : due.slice(0, 3);
      if (!queue.length) return;
      practice[mode] = { queue, total: queue.length, draft: null };
      if (mode === 'quick') practice.quick.history = [];
      save();
      if (mode === 'quick') trackDojo('it_passport_quick_start', { question_count: queue.length });
      else trackLaterReview(queue.length);
    }
    showReviewQuestion(mode);
  });
  reviewResume.addEventListener('click', () => showReviewQuestion());
  reviewForm.addEventListener('change', event => {
    const progress = batchMode ? practice[batchMode] : state.review;
    progress.draft = event.target.value;
    save();
  });
  reviewForm.addEventListener('submit', gradeReview);
  quickResultOpen?.addEventListener('click', showQuickResult);
  quickRetry?.addEventListener('click', () => {
    const queue = quickRetryQueue();
    if (!queue.length) {
      showQuickResult();
      return;
    }
    practice.daily = { queue, total: queue.length, draft: null };
    save();
    trackDojo('it_passport_quick_retry_start', { question_count: queue.length });
    quickResult.hidden = true;
    showReviewQuestion('daily');
  });
  get('quick-result-ten')?.addEventListener('click', () => {
    if (startTenFromQuick()) {
      quickResult.hidden = true;
      trackDojo('it_passport_quick_ten_start', { question_count: 10 });
    }
  });
  get('quick-result-last')?.addEventListener('click', () => {
    quickResult.hidden = true;
    reviewExercise.hidden = false;
    showQuickHistory(quickView.history.length - 1);
  });
  get('quick-result-exit')?.addEventListener('click', exit);
  get('exam-review-next').addEventListener('click', () => {
    if (batchMode === 'quick') showQuickHistory(quickPosition + 1);
    else showReviewQuestion(batchMode);
  });
  get('exam-review-prev')?.addEventListener('click', () => showQuickHistory(quickPosition - 1));
  get('exam-review-back').addEventListener('click', () => batchMode ? exit() : showResults());
  restart.addEventListener('click', () => {
    if (window.confirm('前回の' + count + '問通しの記録を消して、最初から解きますか？')) start();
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
    if (!state || state.finished || !state.answers.length || state.answers.includes(null)) return;
    if (!window.confirm('ここで回答を確定し、' + count + '問を採点しますか？')) return;
    state.finished = true;
    window.itzukanDojoAnswered?.();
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
    const message = state ? count + '問通しと同期した練習・復習の記録を削除しますか？' : '同期した練習・復習の記録を削除しますか？';
    if (!window.confirm(message)) return;
    const connection = cloud;
    connection.loading = true;
    renderSetup();
    try {
      const { version } = await connection.request('DELETE', { version: connection.version });
      if (cloud !== connection) return;
      connection.version = version;
      state = null;
      practice = null;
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
    if (quickResult) quickResult.hidden = true;
    quickView = null;
    get('exam-choices').replaceChildren();
    get('exam-answered').textContent = '';
    get('exam-total').textContent = '';
    for (const id of ['exam-subjects', 'exam-materials', 'exam-other-materials', 'exam-answer-review', 'exam-retry-subjects', 'exam-review-choices']) {
      get(id).replaceChildren();
    }
    state = null;
    practice = null;
    key = null;
    cloud = null;
    pending = false;
    get('exam-saved').textContent = '';
    ready = loadSavedState();
  });

  return {
    renderSetup,
    setBank(questions) {
      bank = questions.every(question => subjects.includes(question.subject))
        && subjects.every(subject => questions.some(question => question.subject === subject))
        ? new Map(questions.map(question => [question.id, question])) : new Map();
      ready = loadSavedState();
    },
    async recordPractice(id, correct) {
      const current = revision;
      await ready;
      if (revision !== current || !bank.has(id)) return;
      if (correct) {
        if (!clearQuestion(id)) return;
      } else if (!addMissed(id)) return;
      save();
    },
    async pendingPracticeIds(ids) {
      await ready;
      if (!practice && cloud?.error) return ids;
      const due = new Set(dueIds());
      return ids.filter(id => due.has(id));
    },
  };
};
