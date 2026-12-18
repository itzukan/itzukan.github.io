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
    button.append(name, count);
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
