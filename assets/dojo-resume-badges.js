(() => {
  'use strict';

  const rows = [...document.querySelectorAll('.series-group a.series-start')];
  const materials = new Set(['it-passport', 'fe', 'fe-b', 'fe-b-security']);
  const exams = new Set(['it-passport', 'fe']);
  const card = document.getElementById('dojo-last');
  const read = window.requestDojoSync;
  let revision = 0;

  function stored(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
  }

  // Compact, per-edition choice counts. Never download question banks on the directory.
  const catalog = fetch('/assets/dojo-question-index.json', {cache:'no-cache'})
    .then(response => response.json()).catch(() => ({}));

  function materialIndex(editions) {
    const choices = new Map();
    for (const item of editions?.materials?.split(' ') || []) {
      const [id, legacy, size] = item.split(':');
      choices.set(id, Number(size));
      choices.set('old-' + legacy, Number(size));
    }
    return choices;
  }

  function materialId(q) {
    if (q?.id) return q.id;
    if (!q?.path || !q.prompt) return null;
    let hash = 2166136261;
    for (const c of q.path + '\n' + q.prompt) hash = Math.imul(hash ^ c.codePointAt(0), 16777619);
    return 'old-' + (hash >>> 0).toString(36);
  }

  function validOrder(order, size) {
    return Array.isArray(order) && order.length === size && new Set(order).size === size;
  }

  function validRound(saved, mode, editions) {
    if (!Array.isArray(saved?.questions) || !Array.isArray(saved.answers) || saved.finished) return false;
    const { questions, index, answers } = saved;
    if (!Number.isInteger(index) || index < 0 || index >= questions.length ||
        !answers.length || ![index, index + 1].includes(answers.length)) return false;
    if (mode !== 'public') {
      if (mode === 'topic' && (!saved.topicId || questions.length > 3)) return false;
      const ids = materialIndex(editions);
      return new Set(questions.map(materialId)).size === questions.length &&
        questions.every((q, i) => validOrder(q?.order, ids.get(materialId(q))) &&
          (i >= answers.length || q.order.includes(answers[i])));
    }
    if (new Set(questions).size !== questions.length) return false;
    return questions.every((id, i) => {
      if (typeof id !== 'string' || !/^-?\d+(?:\.\d+)?:[1-9]\d*$/.test(id)) return false;
      const [edition, number] = id.split(':');
      const size = parseInt(editions?.[edition]?.[number-1] ?? '0', 36);
      return size > 1 && (i >= answers.length ||
        (Number.isInteger(answers[i]) && answers[i] >= 0 && answers[i] < size));
    });
  }

  async function refresh() {
    const current = ++revision;
    card.hidden = true;
    const [session, index] = await Promise.all([read('session').catch(() => null), catalog]);
    if (current !== revision) return;
    const key = session?.sessionKey;
    const candidates = [];
    await Promise.all(rows.map(async row => {
      const series = row.pathname.split('/')[2];
      const base = row.pathname;
      const modes = ['public'];
      if (materials.has(series)) modes.push('practice','topic');
      if (exams.has(series)) modes.push('exam');
      const matches = await Promise.all(modes.map(async mode => {
        const route = mode === 'public' ? 'public-' + series :
          mode === 'practice' ? series : series + '-' + mode;
        // Only the original sync-enabled series use the account API.
        const cloud = key && row.dataset.resumeSeries;
        let saved, version;
        if (cloud) {
          const record = await read('progress/' + route, 'GET', undefined, key).catch(() => null);
          saved = record?.snapshot;
          version = record?.version;
        } else if (mode === 'exam') {
          saved = stored('itzukan.it-passport.review.v1.guest.' + (series === 'fe' ? 'fe-exam' : 'exam'))?.exam;
        } else {
          saved = stored('itzukan.' + series + '.' + mode + '.v1');
        }
        const stamp = stored('dojo.recent.' + (cloud ? 'account.' : 'guest.') + route);
        let kind = mode;
        let step;
        if (mode === 'exam') {
          const quick = saved?.practiceReview?.quick;
          const ids = materialIndex(index[series]);
          if (!(stamp?.kind === 'exam' && saved?.finished === false) && Array.isArray(quick?.history) && quick.history.length &&
              Array.isArray(quick.queue) && quick.queue.length && quick.queue.every(id => ids.has(id))) {
            kind = 'quick';
            step = '教材練習・残り' + quick.queue.length + '問';
          } else if (saved?.finished === false && Array.isArray(saved.answers) &&
              saved.answers.some(value => value != null) && Array.isArray(saved.round) && saved.round.length === saved.answers.length &&
              saved.round.length === (series === 'fe' ? 60 : 100) &&
              new Set(saved.round.map(entry => entry?.[0])).size === saved.round.length &&
              saved.round.every((entry,i) => Array.isArray(entry) && validOrder(entry[1], ids.get(entry[0])) &&
                (saved.answers[i] == null || entry[1].includes(saved.answers[i]))) &&
              Number.isInteger(saved.index) && saved.index >= 0 && saved.index < saved.answers.length) {
            step = '通し演習・第' + (saved.index + 1) + '問';
          } else return;
        } else {
          if (!validRound(saved, mode, index[series])) return;
          step = '第' + (saved.index + 1) + '問 / 全' + saved.questions.length + '問';
        }
        const time = stamp && (!cloud || stamp.version === version) && Number.isFinite(stamp.time) ? stamp.time : 0;
        const hash = mode === 'public' ? '#ipa-public' : '#setup-title';
        const topic = mode === 'topic' ? '?topic=' + encodeURIComponent(saved.topicId) : '';
        return {row, time, step, href: base + topic + (topic ? '&' : '?') + 'dojoResume=' + kind + hash,
          setup: base + topic + hash};
      }));
      if (current !== revision) return;
      const active = matches.filter(Boolean);
      candidates.push(...active);
      const badge = row.querySelector('.series-resume');
      if (badge) {
        badge.hidden = !active.length;
        row.href = active[0]?.setup || base;
      }
    }));
    if (current !== revision) return;
    candidates.sort((a,b) => b.time - a.time);
    const first = candidates[0];
    // Older saves have no timestamp. Do not guess between tied rounds.
    if (!first || candidates[1]?.time === first.time) return;
    const family = first.row.closest('.series-family')?.querySelector('h3').textContent.replace('📖','').trim();
    const name = first.row.querySelector('span:not(.series-book):not(.series-resume)').textContent;
    card.querySelector('strong').textContent = [family,name.replace(/・(?:無料)?\d+問$/, '')].filter(Boolean).join(' ');
    card.querySelector('small').textContent = first.step;
    card.querySelector('a').href = first.href;
    card.hidden = false;
  }

  window.addEventListener('free-account-change', refresh);
  window.addEventListener('storage', event => {
    if (!event.key || /^(itzukan\.|dojo\.recent\.)/.test(event.key)) refresh();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refresh();
  });
  refresh();
})();
