(() => {
  'use strict';

  const section = document.querySelector('#materials-ranking');
  if (!section) return;
  const list = section.querySelector('#materials-ranking-list');
  const pins = document.querySelector('#home-pins');
  const pinCount = pins.querySelector('[data-pin-count]');
  const pinList = document.querySelector('#home-pins-list');
  const storageKey = 'itzukan-material-pins-v1';

  const catalogue = fetch('/materials/all/').then(async response => {
    if (!response.ok) throw Error('Catalogue unavailable');
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    return new Map([...page.querySelectorAll('#all-material-cards .card')].map(card => {
      const link = card.querySelector('a[data-material-id]');
      const title = [...card.querySelector('h3').childNodes].map(node => node.textContent).join(' ').trim();
      return [link.dataset.materialId, { href: link.getAttribute('href'), title }];
    }));
  }).catch(() => new Map());

  async function loadPins() {
    const materials = await catalogue;
    let saved = window.materialPinSync?.pins();
    if (!saved) {
      try {
        const stored = JSON.parse(localStorage.getItem(storageKey));
        saved = Array.isArray(stored) ? stored : [];
      } catch { saved = []; }
    }
    const pinnedMaterials = [...new Set(saved)].map(id => materials.get(id)).filter(Boolean);
    const items = pinnedMaterials.slice(0, 3).map(material => {
      const item = document.createElement('li');
      const anchor = document.createElement('a');
      anchor.href = material.href;
      anchor.textContent = material.title;
      item.append(anchor);
      return item;
    });
    pinCount.textContent = `（${pinnedMaterials.length}件）`;
    pinList.replaceChildren(...items);
    pins.hidden = !items.length;
  }

  function materialItem(id, material, clickLocation) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    if (clickLocation === 'materials_ranking') link.className = 'material-rank-link';
    link.href = material.href;
    link.dataset.materialId = id;
    link.dataset.analyticsEvent = 'material_click';
    link.dataset.clickLocation = clickLocation;
    link.textContent = material.title;
    item.append(link);
    return item;
  }

  async function loadNewMaterials() {
    const section = document.querySelector('#materials-new');
    if (!section) return;
    try {
      const [response, materials] = await Promise.all([
        fetch(section.dataset.src, { cache: 'no-store' }),
        catalogue,
      ]);
      if (!response.ok) return;
      const data = await response.json();
      if (!Array.isArray(data.paths)) return;
      const byPath = new Map([...materials].map(([id, material]) => [material.href, [id, material]]));
      const items = [...new Set(data.paths)].map(path => byPath.get(path)).filter(Boolean).slice(0, 4)
        .map(([id, material]) => materialItem(id, material, 'materials_new'));
      section.querySelector('ul').replaceChildren(...items);
      section.hidden = items.length === 0;
    } catch {
      section.hidden = true;
    }
  }

  async function loadRanking() {
    try {
      const [response, materials] = await Promise.all([
        fetch(section.dataset.src, { cache: 'no-store' }),
        catalogue,
      ]);
      if (!response.ok) throw Error('Ranking unavailable');
      const data = await response.json();
      const generated = Date.parse(data.generatedAt);
      const age = Date.now() - generated;
      if (!Array.isArray(data.popular) || !Number.isFinite(age) ||
          age < -300000 || age > 72 * 60 * 60 * 1000) throw Error('Ranking expired or invalid');
      const items = [];
      const shown = new Set();
      for (const row of data.popular) {
        const material = materials.get(row?.id);
        if (!material || shown.has(row.id) || !Number.isInteger(row.rank) || row.rank < 1 || row.rank > 3) continue;
        items.push(materialItem(row.id, material, 'materials_ranking'));
        shown.add(row.id);
        if (items.length === 3) break;
      }
      list.replaceChildren(...items);
    } catch {
      list.replaceChildren();
    }
    section.hidden = list.children.length === 0;
  }

  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) loadPins();
  });
  window.addEventListener('pageshow', () => loadPins());
  window.addEventListener('material-pins-sync-change', loadPins);
  loadPins();
  loadRanking();
  loadNewMaterials();
})();
