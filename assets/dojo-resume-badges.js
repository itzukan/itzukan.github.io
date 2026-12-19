(() => {
  'use strict';

  const home = document.getElementById('dojo-home-resume');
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
  let pending;
  const catalog = () => pending ??= fetch('/assets/dojo-question-index.json', {cache:'no-cache'})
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

  function modesFor(series) {
    const modes = ['public'];
    if (materials.has(series)) modes.push('practice', 'topic');
    if (exams.has(series)) modes.push('exam');
    return modes;
  }

  function routeFor(series, mode) {
    return mode === 'public' ? 'public-' + series : mode === 'practice' ? series : series + '-' + mode;
  }

  function guestRound(series, mode) {
    if (mode === 'exam') {
      return stored('itzukan.it-passport.review.v1.guest.' + (series === 'fe' ? 'fe-exam' : 'exam'))?.exam;
    }
    return stored('itzukan.' + series + '.' + mode + '.v1');
  }

  function describe(series, mode, saved, stamp, index) {
    const base = '/materials/' + series + '/practice/';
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
    const hash = mode === 'public' ? '#ipa-public' : '#setup-title';
    const topic = mode === 'topic' ? '?topic=' + encodeURIComponent(saved.topicId) : '';
    return {kind, step, href: base + topic + (topic ? '&' : '?') + 'dojoResume=' + kind + hash,
      setup: base + topic + hash};
  }

  // The home page only considers rounds timestamped in this browser.
  // Never fan out across cloud routes or infer the owner of an old save.
  const synced = new Set([...materials, 'ap', 'sc', 'aws-cloud-practitioner', 'aws-solutions-architect-associate']);

  function resumableHere(item, saved, editions) {
    const {mode, series, stamp, account} = item;
    if (!saved || saved.finished && mode !== 'exam') return false;
    if (mode === 'public') return true; // describe checks the edition, IDs and answers.
    if (!editions.materials) return false;
    const ids = materialIndex(editions);
    const choices = order => Array.isArray(order) && order.every(value => typeof value === 'string' && value);
    if (mode === 'exam') {
      const quick = saved.practiceReview?.quick;
      if (stamp.kind && !['quick', 'exam'].includes(stamp.kind)) return false;
      if (stamp.kind === 'quick' || (!stamp.kind && quick?.history?.length)) {
        if (!stamp.kind && saved.finished === false && saved.answers?.some(v => v != null)) return false;
        if (quick?.total !== 3 || !Array.isArray(quick.history) || !Array.isArray(quick.queue)) return false;
        const seen = quick.history.map(([id]) => id);
        return seen.length + quick.queue.length === 3 && new Set([...seen, ...quick.queue]).size === 3 &&
          seen.every(id => ids.has(id)) && quick.history.every(entry => typeof entry[1] === 'string');
      }
      return saved.round?.every(entry => choices(entry?.[1]));
    }
    if (mode === 'topic' && (typeof saved.topicId !== 'string' || !/^[a-z0-9-]+$/.test(saved.topicId))) return false;
    if (mode === 'practice') {
      const count = saved.questions.length;
      if (series === 'it-passport' ? count > 1000 :
          ![10, 20, 30].includes(count) && !(series.startsWith('fe-b') && count === 3)) return false;
    }
    if (saved.draft != null && !saved.questions[saved.index]?.order?.includes(saved.draft)) return false;
    return saved.questions.every(q => choices(q.order) && (account || (q.path && q.prompt &&
      ids.has(materialId({path:q.path, prompt:q.prompt})))));
  }

  async function refreshHome(current) {
    home.hidden = true;
    home.removeAttribute('href');
    let keys;
    try { keys = Object.keys(localStorage).filter(key => key.startsWith('dojo.recent.')); }
    catch { return; }
    if (!keys.length) return;
    const index = await catalog();
    if (revision !== current) return;
    const routes = new Map();
    for (const series of Object.keys(index)) {
      if (!/^[a-z0-9-]+$/.test(series)) continue;
      for (const mode of modesFor(series)) routes.set(routeFor(series, mode), {series, mode});
    }
    const recent = [];
    for (const key of keys) {
      const match = /^dojo\.recent\.(guest|account)\.(.+)$/.exec(key);
      const entry = match && routes.get(match[2]);
      if (!entry) continue;
      const stamp = stored(key);
      if (!Number.isSafeInteger(stamp?.time) || stamp.time <= 0 || stamp.time > Date.now()) continue;
      const account = match[1] === 'account';
      if (account && (!synced.has(entry.series) || !stamp.version)) continue;
      const saved = account ? null : guestRound(entry.series, entry.mode);
      if (!account && !saved) continue;
      recent.push({...entry, route: match[2], stamp, account, saved});
    }
    recent.sort((a, b) => b.stamp.time - a.stamp.time);
    let session;
    for (const [i, item] of recent.entries()) {
      const {series, mode, stamp, route, account} = item;
      let saved = item.saved;
      if (synced.has(series)) {
        session ??= await read('session');
        if (revision !== current || !session) return;
        if (Boolean(session.sessionKey) !== account) continue;
      }
      if (account) {
        const record = await read('progress/' + route, 'GET', undefined, session.sessionKey);
        if (revision !== current || record?.version !== stamp.version) return;
        saved = record.snapshot;
      }
      if (recent[i + 1]?.stamp.time === stamp.time) return;
      if (mode !== 'exam') {
        if (!saved?.answers?.length || saved.answers.length >= saved.questions?.length) {
          if (account) return;
          continue;
        }
      }
      if (!resumableHere(item, saved, index[series])) return;
      const result = describe(series, mode, saved, stamp, index);
      if (!result || (stamp.kind && stamp.kind !== result.kind)) return;
      home.href = result.href;
      home.hidden = false;
      return;
    }
  }

  async function refresh() {
    const current = ++revision;
    if (home) {
      try { await refreshHome(current); }
      catch { /* Unavailable session, index or storage: keep the normal entry only. */ }
      return;
    }
    card.hidden = true;
    const [session, index] = await Promise.all([read('session').catch(() => null), catalog()]);
    if (current !== revision) return;
    const key = session?.sessionKey;
    const candidates = [];
    await Promise.all(rows.map(async row => {
      const series = row.pathname.split('/')[2];
      const matches = await Promise.all(modesFor(series).map(async mode => {
        const route = routeFor(series, mode);
        // Only the original sync-enabled series use the account API.
        const cloud = key && row.dataset.resumeSeries;
        let saved, version;
        if (cloud) {
          const record = await read('progress/' + route, 'GET', undefined, key).catch(() => null);
          saved = record?.snapshot;
          version = record?.version;
        } else saved = guestRound(series, mode);
        const stamp = stored('dojo.recent.' + (cloud ? 'account.' : 'guest.') + route);
        const result = describe(series, mode, saved, stamp, index);
        if (!result) return;
        const time = stamp && (!cloud || stamp.version === version) && Number.isFinite(stamp.time) ? stamp.time : 0;
        return {row, time, ...result};
      }));
      if (current !== revision) return;
      const active = matches.filter(Boolean);
      candidates.push(...active);
      const badge = row.querySelector('.series-resume');
      if (badge) {
        badge.hidden = !active.length;
        row.href = active[0]?.setup || row.pathname;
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
