(() => {
  const groups = [...document.querySelectorAll('.series-group')];
  const input = document.querySelector('#dojo-search');
  const message = document.querySelector('#dojo-matches');
  const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[\s‐‑–-]/g, '');
  const codes = {
    linuc11101: 'LinuC 101 LinuC レベル1 101', linuc11102: 'LinuC 102 LinuC レベル1 102',
    'aws-cloud-practitioner': 'CLF-C02', 'aws-solutions-architect-associate': 'SAA-C03',
    'it-passport': 'IP ITパスポート', 'fe-b': 'FE', 'fe-b-security': 'FE',
    'g-kentei': 'G検定', ccna: '200-301'
  };
  // Original line illustrations. The heading text supplies the accessible name.
  const icons = {
    ipa: 'M4 3.5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2v-10q0-2 2-2ZM8 21h8m-4-3.5V21M2 14h20',
    aws: 'M6 17a4 4 0 0 1-.6-8A6.4 6.4 0 0 1 18 8.5a4.3 4.3 0 0 1 0 8.5ZM8 21h8m-4-4v4',
    'google-cloud': 'M5.5 17a4 4 0 0 1 0-8A6.5 6.5 0 0 1 18 8a4.5 4.5 0 0 1 .5 9M8 20v-5m4 5v-9m4 9v-7',
    microsoft: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 9h20M9 9v11M6 6.5h.2',
    github: 'M5 8v8m3 3h2q7 0 7-7V8M8 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM20 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
    hashicorp: 'M12 2 22 7 12 12 2 7ZM2 12l10 5 10-5M2 17l10 5 10-5',
    lpi: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM6 9l3 3-3 3m6 0h5',
    linuc: 'M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1ZM12 6v14M5 9l3 3-3 3m10-5h4m-4 4h3',
    lf: 'M3 3h18v7H3ZM3 14h18v7H3ZM6 6.5h.3m-.3 11h.3M14 6.5h4m-4 11h4',
    cncf: 'M12 2 21 7v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10',
    other: 'M12 8a3 3 0 1 1 0-6 3 3 0 1 1 0 6ZM5 21a3 3 0 1 1 0-6 3 3 0 1 1 0 6ZM19 21a3 3 0 1 1 0-6 3 3 0 1 1 0 6ZM12 8v4l-5 4m5-4 5 4'
  };

  function categoryIcon(heading) {
    const key = heading.id.replace(/-group$/, '');
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'dojo-icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', icons[key] || icons.other);
    svg.append(path);
    return svg;
  }

  let selected = location.hash.slice(1);
  const categories = groups.map(section => {
    const heading = section.querySelector('h2');
    const name = heading.textContent.trim();
    const list = section.querySelector('.series-list');
    const entries = [...list.querySelectorAll('a.series-start')].map(link => {
      const id = link.pathname.split('/')[2];
      const family = link.closest('.series-family')?.querySelector('h3').textContent || '';
      const title = link.querySelector('span:not(.series-book):not(.series-resume)').textContent;
      return { row: link.parentElement, text: normalize([name,family,title,id,codes[id] || ''].join(' ')) };
    });
    const button = document.createElement('button');
    button.className = 'dojo-category';
    button.type = 'button';
    list.id = heading.id + '-list';
    button.setAttribute('aria-controls', list.id);
    const count = document.createElement('small');
    button.append(categoryIcon(heading), name, count);
    heading.replaceChildren(button);
    button.addEventListener('click', () => {
      const before = button.getBoundingClientRect().top;
      if (normalize(input.value)) {
        list.hidden = !list.hidden;
        button.setAttribute('aria-expanded', String(!list.hidden));
      } else {
        selected = selected === heading.id ? '' : heading.id;
        render();
      }
      if (button.getBoundingClientRect().top < 60 && before >= 60)
        button.scrollIntoView({block:'center'});
    });
    return {section, heading, button, list, entries, count};
  });

  function render() {
    const terms = input.value.trim().split(/\s+/).map(normalize).filter(Boolean);
    let total = 0;
    for (const {section, heading, button, list, entries, count} of categories) {
      let matches = 0;
      for (const {row,text} of entries) {
        row.hidden = !terms.every(term => text.includes(term));
        if (!row.hidden) matches++;
      }
      for (const family of list.querySelectorAll('.series-family'))
        family.hidden = !family.querySelector('li:not([hidden])');
      total += matches;
      section.hidden = !matches;
      count.textContent = matches + '件';
      list.hidden = !terms.length && heading.id !== selected;
      button.setAttribute('aria-expanded', String(!list.hidden));
    }
    message.textContent = !terms.length ? 'カテゴリから選ぶ' :
      total ? total + '件の試験が見つかりました' : '該当する試験がありません。別の名前やコードをお試しください。';
  }
  document.querySelector('#dojo-size').textContent = categories.length + 'カテゴリ・' +
    categories.reduce((sum, item) => sum + item.entries.length, 0) + '件';
  document.querySelector('#dojos').hidden = false;
  input.addEventListener('input', render);
  window.addEventListener('hashchange', () => { selected = location.hash.slice(1); render(); });
  window.addEventListener('pageshow', render);
  render();
})();
