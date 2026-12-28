(() => {
  'use strict';

  const section = document.querySelector('.home-reels');
  if (!section) return;

  const publicSource = location.hostname === 'free.itzukan.com'
    ? section.dataset.reelsPublicSource
    : null;
  if (publicSource) section.hidden = true;

  const buttons = [...section.querySelectorAll('[data-reels-period]')];
  const results = section.querySelector('[data-reels-results]');
  const status = section.querySelector('[data-reels-status]');
  const monthlyRanking = results.firstElementChild;
  const weeklyRanking = section.querySelector('[data-reels-week]').content.firstElementChild;
  let published = null;
  let selected = 'month';
  const fallback = {
    week: {
      description: '11月27日〜12月3日公開分。12月3日15:27時点の累計再生数。',
      list: weeklyRanking,
    },
    month: { description: status.textContent, list: monthlyRanking },
    'six-months': {
      description: '6月4日〜12月3日公開分。12月3日15:27時点の累計再生数。',
      list: monthlyRanking,
    },
  };

  function reelId(value) {
    if (typeof value !== 'string') return null;
    try {
      const url = new URL(value);
      if (url.origin !== 'https://www.instagram.com' || url.username || url.password) return null;
      return url.pathname.match(/^\/(?:itzukan\/)?reel\/([\w-]+)\/$/)?.[1] || null;
    } catch { return null; }
  }

  const knownCards = new Map(
    [...monthlyRanking.children, ...weeklyRanking.children].map(card => [
      reelId(card.querySelector('.home-reels-links a').href), card,
    ]),
  );
  const counts = new Intl.NumberFormat('ja-JP');
  const day = new Intl.DateTimeFormat('ja-JP', { month: 'numeric', day: 'numeric', timeZone: 'Asia/Tokyo' });
  const time = new Intl.DateTimeFormat('ja-JP', {
    month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Tokyo',
  });

  function createCard(row, index) {
    const id = reelId(row.url);
    const known = knownCards.get(id);
    const card = (known || monthlyRanking.firstElementChild).cloneNode(true);
    card.querySelector('.home-reels-rank').firstChild.nodeValue = String(index + 1);
    card.querySelector('.home-reels-count').textContent = `${counts.format(row.views)}再生`;
    const links = card.querySelector('.home-reels-links');
    links.firstElementChild.href = `https://www.instagram.com/reel/${id}/`;
    if (!known) {
      const title = typeof row.title === 'string' && row.title.trim();
      const posted = new Date(row.publishedAt);
      card.querySelector('.home-reels-summary strong').textContent =
        title || (Number.isFinite(posted.getTime()) ? `${day.format(posted)}公開のリール` : 'IT図鑑のリール');
      if (id === 'DglhFmFu3WC') {
        const lesson = links.lastElementChild;
        lesson.href = '/materials/network/port-number/';
        lesson.textContent = '無料教材でポート番号を学ぶ →';
        lesson.setAttribute('data-analytics-event', 'material_click');
        lesson.setAttribute('data-material-id', 'network-port-number');
        lesson.setAttribute('data-click-location', 'home_reel_port_number');
      } else {
        links.lastElementChild.remove();
      }
    }
    return card;
  }

  function render() {
    const key = selected === 'six-months' ? 'sixMonths' : selected;
    const period = published?.periods[key];
    if (!period) {
      status.textContent = fallback[selected].description;
      results.replaceChildren(fallback[selected].list.cloneNode(true));
      return;
    }
    const list = monthlyRanking.cloneNode(false);
    list.append(...period.items.map(createCard));
    const start = day.format(new Date(`${period.from}T00:00:00+09:00`));
    const end = day.format(new Date(`${period.to}T00:00:00+09:00`));
    status.textContent = `${start}〜${end}公開分。更新 ${time.format(new Date(published.generatedAt))}（累計再生数）。`;
    if (!list.children.length) status.textContent += ' 対象期間にリールはありません。';
    results.replaceChildren(list);
  }

  function isPeriod(period) {
    return period && [period.from, period.to].every(value =>
      typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value))) &&
      Array.isArray(period.items) && period.items.length <= 3 &&
      period.items.every(row => row && reelId(row.url) && Number.isSafeInteger(row.views) && row.views >= 0);
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      selected = button.dataset.reelsPeriod;
      for (const candidate of buttons) {
        candidate.setAttribute('aria-pressed', String(candidate === button));
      }
      render();
    });
  }

  const cacheKey = 'itzukan-reels-ranking-v1';

  function acceptRanking(data) {
    if (data?.account !== 'itzukan' || !Number.isFinite(Date.parse(data.generatedAt)) ||
        !['week', 'month', 'sixMonths'].every(key => isPeriod(data.periods?.[key]))) return false;
    if (published && Date.parse(data.generatedAt) < Date.parse(published.generatedAt)) return false;
    published = data;
    render();
    section.hidden = false;
    return true;
  }

  async function loadRanking() {
    try {
      acceptRanking(JSON.parse(localStorage.getItem(cacheKey)));
    } catch {
      // Rendering can continue when browser storage is unavailable.
    }
    try {
      const response = await fetch(publicSource || section.dataset.reelsSource, { cache: 'no-store' });
      if (!response.ok) return;
      const data = await response.json();
      if (acceptRanking(data)) {
        localStorage.setItem(cacheKey, JSON.stringify(data));
      }
    } catch {
      // Keep the cached ranking or local preview when the JSON cannot be loaded.
    }
  }

  loadRanking();
})();
