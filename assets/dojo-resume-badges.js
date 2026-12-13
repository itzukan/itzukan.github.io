(() => {
  'use strict';

  const exams = { 'it-passport': 'it-passport-exam', fe: 'fe-exam' };
  const materialsSeries = new Set(['it-passport', 'fe', 'fe-b', 'fe-b-security']);
  const rows = [...document.querySelectorAll('[data-resume-series]')];
  const read = window.requestDojoSync;
  let revision = 0;

  function stored(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
  }

  function practiceStarted(saved) {
    return Array.isArray(saved?.questions) && Array.isArray(saved.answers)
      && saved.answers.length > 0 && saved.answers.length <= saved.questions.length
      && Number.isInteger(saved.index) && saved.index >= 0 && saved.index < saved.questions.length;
  }

  function examStarted(saved) {
    const quick = saved?.practiceReview?.quick;
    return (saved?.finished === false && Array.isArray(saved.answers)
      && saved.answers.some(answer => answer != null))
      || (quick?.history?.length > 0 && quick?.queue?.length > 0);
  }

  async function refresh() {
    const current = ++revision;
    rows.forEach(row => {
      row.href = row.dataset.practiceHref;
      row.querySelector('.series-resume').hidden = true;
    });
    const session = await read('session').catch(() => null);
    if (current !== revision) return;
    const key = session?.sessionKey;
    const progress = async name => (await read('progress/' + name, 'GET', undefined, key)
      .catch(() => null))?.snapshot;
    await Promise.all(rows.map(async row => {
      const series = row.dataset.resumeSeries;
      const exam = exams[series];
      const [regular, topic, timed, publicRound] = key ? await Promise.all([
        materialsSeries.has(series) ? progress(series) : null,
        materialsSeries.has(series) ? progress(series + '-topic') : null,
        exam ? progress(exam) : null,
        progress('public-' + series),
      ]) : [
        stored('itzukan.' + series + '.practice.v1'),
        stored('itzukan.' + series + '.topic.v1'),
        exam ? stored('itzukan.it-passport.review.v1.guest.' + (series === 'fe' ? exam : 'exam'))?.exam : null,
        window.readDojoPublicGuestProgress(series),
      ];
      if (current !== revision) return;
      const hasMain = practiceStarted(regular) || examStarted(timed);
      const hasTopic = practiceStarted(topic) && typeof topic.topicId === 'string';
      const hasPublic = Array.isArray(publicRound?.questions) && publicRound.answers?.length > 0;
      if (hasPublic) row.href = row.dataset.practiceHref + '#ipa-public';
      else if (!hasMain && hasTopic) row.href = row.dataset.practiceHref + '?topic=';
      row.querySelector('.series-resume').hidden = !hasMain && !hasTopic && !hasPublic;
    }));
  }

  window.addEventListener('free-account-change', refresh);
  window.addEventListener('storage', event => {
    if (!event.key || event.key.startsWith('itzukan.')) refresh();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refresh();
  });
  refresh();
})();
