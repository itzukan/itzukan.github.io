(() => {
  'use strict';

  const mount = document.querySelector('header[data-library-header]');
  if (!mount) return;
  const header = document.createElement('div');
  header.className = 'materials-header';
  header.innerHTML = `
    <a class="brand" href="/materials/">IT図鑑トップ</a>
    <form id="search-materials" class="materials-search" role="search" aria-labelledby="materials-query-label" hidden>
      <label id="materials-query-label" for="materials-query">無料教材を検索</label>
      <div class="materials-search-controls">
        <input id="materials-query" name="q" type="search" placeholder="教材名・用語で検索" autocomplete="off">
        <button id="materials-clear" type="button" hidden>クリア</button>
      </div>
    </form>
    <nav aria-label="無料教材メニュー">
      <details class="category-menu">
        <summary>カテゴリ</summary>
        <ul>
          <li><a href="/materials/categories/#it-passport">ITパスポート</a></li>
          <li><a href="/materials/fe/">基本情報</a></li>
          <li><a href="/materials/categories/#fe-b">基本情報・科目B</a></li>
          <li><a href="/materials/categories/#data">SQL・データベース</a></li>
          <li><a href="/materials/categories/#web">Web・開発</a></li>
          <li><a href="/materials/categories/#network">ネットワーク</a></li>
          <li><a href="/materials/categories/#telework">テレワーク</a></li>
          <li><a href="/materials/categories/#home-it">自宅ITハック</a></li>
          <li><a href="/materials/categories/#security">セキュリティ</a></li>
          <li><a href="/materials/categories/">カテゴリ別一覧</a></li>
        </ul>
      </details>
      <a href="/materials/all/">全教材</a>
      <a href="/materials/sql/training-demo/">SQL無料体験</a>
      <a class="materials-paid-link" href="https://premium.itzukan.com/">有料教材</a>
    </nav>
    <div data-pin-sync-host hidden>
      <details id="material-pin-sync" class="material-pin-sync">
        <summary aria-label="アカウント・設定">
          <span class="material-pin-sync-icon" aria-hidden="true"></span>
          <span class="material-pin-account-initial" aria-hidden="true">?</span>
        </summary>
        <div class="material-pin-sync-body">
          <div class="material-pin-account" data-sync-account hidden>
            <span class="material-pin-account-label">ログイン中</span>
            <p data-sync-email></p>
            <a href="https://premium.itzukan.com/purchases">購入済み教材</a>
          </div>
          <section class="account-display-settings" aria-label="表示設定">
            <fieldset id="display-theme" class="theme-swatch-group">
              <legend>背景色</legend>
              <div class="theme-swatch-row">
                <label class="theme-swatch-option"><input type="radio" name="display-theme" value="dark" checked><span class="theme-swatch-circle" aria-hidden="true"></span>紺色</label>
                <label class="theme-swatch-option"><input type="radio" name="display-theme" value="light"><span class="theme-swatch-circle" aria-hidden="true"></span>白色</label>
              </div>
            </fieldset>
            <p data-display-status role="status"></p>
          </section>
          <p data-sync-status role="status" hidden></p>
          <div class="material-pin-sync-actions">
            <button type="button" data-sync-login hidden disabled>Googleでログイン</button>
            <button type="button" data-pin-import hidden>このブラウザーのピン留めを引き継ぐ</button>
            <button type="button" data-sync-logout hidden>ログアウト</button>
            <a href="/materials/practice/sync-data/" data-sync-details hidden>同期で保存されるデータ</a>
          </div>
        </div>
      </details>
    </div>`;
  const commonLinks = new Set([...header.querySelectorAll('.brand, nav a')].map(link => link.getAttribute('href')));
  for (const link of mount.querySelectorAll('a[href]')) {
    if (!link.matches('.lesson-search-link') && !commonLinks.has(link.getAttribute('href'))) continue;
    const parent = link.parentElement;
    link.remove();
    if (parent.matches('nav') && !parent.children.length && !parent.textContent.trim()) parent.remove();
  }
  mount.prepend(header);
  const search = header.querySelector('.materials-search');
  const menu = header.querySelector('nav');
  const input = search.querySelector('input');
  const themeChoices = header.querySelector('#display-theme');
  const themeStatus = header.querySelector('[data-display-status]');
  const themeStorage = 'itzukan-guest-display-theme';
  const defaultTheme = 'dark';
  const validTheme = value => value === 'light' || value === 'dark';
  const displayEndpoint = location.origin === 'https://free.itzukan.com'
    ? 'https://sync.itzukan.com/api/dojo-sync/' : '/api/dojo-sync/';
  let guestTheme = null;
  let displaySession = null;
  let displayRevision = 0;
  let displayConfig;
  let displayQueue = Promise.resolve();

  function readGuestTheme() {
    try {
      const theme = localStorage.getItem(themeStorage);
      if (validTheme(theme)) return theme;
    } catch {}
    return guestTheme;
  }

  function rememberThemeHint(theme) {
    try { localStorage.setItem('itzukan-display-theme-hint-v1', theme); } catch {}
    if (location.protocol === 'https:' && (location.hostname === 'free.itzukan.com' || location.hostname === 'premium.itzukan.com')) {
      document.cookie = 'itzukan_theme_hint=' + theme + '; Domain=itzukan.com; Path=/; Max-Age=604800; Secure; SameSite=Lax';
    }
  }

  function applyTheme(theme) {
    document.documentElement.dataset.displayTheme = theme;
    for (const option of themeChoices.querySelectorAll('input')) option.checked = option.value === theme;
  }

  async function displayRequest(route, session, data) {
    const response = await fetch(displayEndpoint + route, {
      credentials: 'include', cache: 'no-store', signal: AbortSignal.timeout(5000),
      method: data ? 'PUT' : 'GET',
      headers: {
        ...(session ? { 'X-Dojo-Session': session } : {}),
        ...(data ? { 'Content-Type': 'application/json' } : {}),
      },
      ...(data ? { body: JSON.stringify(data) } : {}),
    });
    if (!response.ok) throw new Error('Display settings request failed');
    return response.json();
  }

  function queueDisplay(action) {
    displayQueue = displayQueue.then(action).catch(() => {
      themeStatus.textContent = '設定を同期できませんでした。もう一度お試しください。';
    });
  }

  function refreshDisplay(accountChanged = false) {
    if (accountChanged) {
      displayRevision++;
      displaySession = null;
      applyTheme(readGuestTheme() || defaultTheme);
      themeChoices.disabled = true;
    }
    const revision = displayRevision;
    queueDisplay(async () => {
      try {
        if (revision !== displayRevision) return;
        displayConfig ??= await displayRequest('config');
        if (!displayConfig.displaySettingsEnabled) return;
        const { sessionKey } = await displayRequest('session');
        if (revision !== displayRevision) return;
        displaySession = sessionKey;
        if (!sessionKey) {
          const theme = readGuestTheme() || document.documentElement.dataset.displayTheme || defaultTheme;
          applyTheme(theme);
          if (accountChanged) rememberThemeHint(theme);
          themeStatus.textContent = '';
          return;
        }
        const settings = await displayRequest('display-settings', sessionKey);
        if (revision !== displayRevision || displaySession !== sessionKey) return;
        const theme = settings.theme || defaultTheme;
        rememberThemeHint(theme);
        applyTheme(theme);
        themeStatus.textContent = '';
      } finally {
        if (revision === displayRevision) themeChoices.disabled = false;
      }
    });
  }

  applyTheme(document.documentElement.dataset.displayTheme || readGuestTheme() || defaultTheme);
  themeChoices.disabled = true;
  refreshDisplay();
  themeChoices.addEventListener('change', event => {
    const theme = event.target.value;
    if (!validTheme(theme)) return;
    const session = displaySession;
    const revision = displayRevision;
    const previousTheme = document.documentElement.dataset.displayTheme;
    applyTheme(theme);
    if (!session) {
      guestTheme = theme;
      try {
        localStorage.setItem(themeStorage, theme);
        rememberThemeHint(theme);
        themeStatus.textContent = '';
      } catch { themeStatus.textContent = '背景色をこのブラウザーに保存できませんでした。'; }
      return;
    }
    themeChoices.disabled = true;
    themeStatus.textContent = '設定を保存中…';
    queueDisplay(async () => {
      try {
        if (revision !== displayRevision || session !== displaySession) return;
        const { version } = await displayRequest('display-settings', session);
        if (revision !== displayRevision || session !== displaySession) return;
        await displayRequest('display-settings', session, { theme, version });
        if (revision === displayRevision) {
          rememberThemeHint(theme);
          themeStatus.textContent = '';
        }
      } catch (error) {
        if (revision === displayRevision && session === displaySession) applyTheme(previousTheme);
        throw error;
      } finally {
        if (revision === displayRevision) themeChoices.disabled = false;
      }
    });
  });
  window.addEventListener('free-account-change', () => refreshDisplay(true));
  window.addEventListener('focus', () => refreshDisplay());
  window.addEventListener('pageshow', event => { if (event.persisted) refreshDisplay(true); });
  window.addEventListener('storage', event => {
    if (event.key !== themeStorage && event.key !== null) return;
    guestTheme = null;
    if (!displaySession && !themeChoices.disabled) applyTheme(readGuestTheme() || defaultTheme);
  });
  let syncPanel;
  const tools = document.createElement('div');
  tools.className = 'materials-header-tools';
  tools.innerHTML = `
      <a class="question-series-link" href="/materials/practice/">IT資格道場</a>
    <button type="button" aria-label="メニュー" aria-controls="header-materials-menu" aria-expanded="false"><span class="header-dots" aria-hidden="true"></span></button>
    <button type="button" aria-label="お気に入り" aria-controls="header-materials-pins" aria-expanded="false"><span class="header-bookmark" aria-hidden="true"></span></button>
    <button type="button" aria-label="検索" aria-controls="search-materials" aria-expanded="false"><span class="header-search-icon" aria-hidden="true"></span></button>`;
  const [menuButton, pinsButton, searchButton] = tools.querySelectorAll('button');
  header.querySelector('.brand').after(tools);
  menu.id = 'header-materials-menu';

  const pins = document.createElement('section');
  pins.id = 'header-materials-pins';
  pins.setAttribute('aria-labelledby', 'header-materials-pins-title');
  pins.hidden = true;
  pins.innerHTML = `<h2 id="header-materials-pins-title">お気に入り</h2>
    <h3>資格試験<span data-exam-count></span></h3>
    <ul data-exams></ul><p data-exam-message role="status"></p>
    <a href="/materials/practice/">IT資格道場で管理</a>
    <h3>教材<span data-pin-count></span></h3>
    <p data-pin-message role="status"></p><ul data-materials></ul>
    <div class="header-pin-actions">
      <a href="/materials/all/#free-materials">教材一覧でピン留めを管理</a>
      <button type="button" data-clear-pins hidden>教材をすべて解除</button>
    </div>`;
  header.append(pins);
  const pinList = pins.querySelector('[data-materials]');
  const pinCount = pins.querySelector('[data-pin-count]');
  const pinMessage = pins.querySelector('[data-pin-message]');
  const managePins = pins.querySelector('.header-pin-actions a');
  const clearPins = pins.querySelector('[data-clear-pins]');
  let clearingPins = false;
  let clearFailed = false;

  let open = null;
  let catalogue;
  let pinLoad = 0;

  async function loadCatalogue() {
    const local = document.querySelector('#all-material-cards');
    const root = local ? document : await fetch('/materials/all/').then(async response => {
      if (!response.ok) throw Error('Catalogue unavailable');
      return new DOMParser().parseFromString(await response.text(), 'text/html');
    });
    return new Map([...root.querySelectorAll('#material-cards .card')].map(card => {
      const link = card.querySelector('a[data-material-id]');
      const title = card.querySelector('h3').textContent.trim();
      return [link.dataset.materialId, { title, href: link.getAttribute('href') }];
    }));
  }

  const key = 'dojo.exam-pins.v1';
  const status = document.querySelector('#pin-status');
  const exams = new Map();
  let transient = false, timer;

  function read() {
    try {
      const ids = JSON.parse(localStorage.getItem(key) || '[]');
      return new Set(Array.isArray(ids) ? ids.filter(id => typeof id === 'string') : []);
    } catch {
      return new Set();
    }
  }

  function buttonFor(id, name) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'exam-pin';
    button.dataset.exam = id;
    button.setAttribute('aria-label', name + 'のお気に入り登録');
    button.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M5 3h14v18l-7-5-7 5Z"/></svg>';
    button.addEventListener('click', () => toggle(id));
    return button;
  }

  function mark(button, active) {
    button.setAttribute('aria-pressed', String(active));
    button.title = active ? 'お気に入りから外す' : 'お気に入りに追加';
  }

  // The practice index is the canonical catalogue. Never turn stored IDs into URLs.
  function collectExams(root) {
    for (const link of root.querySelectorAll('.series-group a.series-start')) {
      const id = link.pathname.match(/^\/materials\/([^/]+)\/practice\/$/)?.[1];
      if (!id || exams.has(id) || link.closest('#pinned-exams')) continue;
      const family = link.closest('.series-family')?.querySelector('h3')?.textContent.replace('📖', '').trim() || '';
      const label = link.querySelector('span:not(.series-book):not(.series-resume)');
      if (!label) continue;
      const name = (family + ' ' + label.textContent).trim();
      exams.set(id, {link, name});
      if (root === document) {
        const button = buttonFor(id, name);
        link.parentElement.classList.add('exam-row');
        link.after(button);
        exams.get(id).button = button;
      }
    }
  }

  if (status) collectExams(document);
  let selected = read();
  let loading;
  const examList = pins.querySelector('[data-exams]');
  const examMessage = pins.querySelector('[data-exam-message]');
  async function renderExams(version) {
    if (selected.size && !exams.size) {
      examMessage.textContent = '読み込み中…';
      try {
        loading ??= fetch('/materials/practice/').then(async response => {
          if (!response.ok) throw Error();
          collectExams(new DOMParser().parseFromString(await response.text(), 'text/html'));
          if (!exams.size) throw Error();
        });
        await loading;
      } catch {
        loading = null;
        if (version === pinLoad) examMessage.textContent = '試験を読み込めませんでした。';
        return;
      }
    }
    if (version !== pinLoad) return;
    examList.replaceChildren();
    for (const id of selected) {
      const exam = exams.get(id);
      if (!exam) continue;
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.textContent = exam.name;
      link.href = exam.link.href;
      row.append(link);
      examList.append(row);
    }
    const count = examList.childElementCount;
    pins.querySelector('[data-exam-count]').textContent = '（' + count + '件）';
    examMessage.textContent = count ? 'このブラウザーに保存されています。' : 'IT資格道場のしおりで追加できます。';
  }

  function toggle(id) {
    const exam = exams.get(id);
    const active = !selected.has(id);
    if (active) selected.add(id);
    else selected.delete(id);
    try {
      localStorage.setItem(key, JSON.stringify([...selected]));
      transient = false;
    } catch {
      transient = true;
    }
    renderPins();
    status.textContent = exam.name + (active ? 'をお気に入りに追加しました。' : 'をお気に入りから外しました。')
      + (transient ? '保存できないため、このページを開いている間だけ有効です。' : '');
    clearTimeout(timer); timer = setTimeout(() => { status.textContent = ""; }, transient ? 6000 : 2000);
  }

  async function renderPins() {
    if (!transient) selected = read();
    for (const [id, exam] of exams) {
      if (exam.button) mark(exam.button, selected.has(id));
    }
    const sync = window.materialPinSync;
    const ids = sync?.pins() ?? sync?.guestPins() ?? [];
    pinsButton.toggleAttribute('data-has-pins', ids.length > 0 || selected.size > 0);
    if (open !== pinsButton) return;
    const render = ++pinLoad;
    renderExams(render);
    clearPins.disabled = clearingPins || !!sync?.locked();
    if (!ids.length) {
      pinList.replaceChildren();
      clearPins.hidden = true;
      pinCount.textContent = '（0件）';
      managePins.hash = 'free-materials';
      pinMessage.textContent = clearFailed ? 'ピン留めの状態を確認できませんでした。ページを開き直してください。'
        : 'ピン留めした教材はありません。教材カードの📌で追加できます。';
      return;
    }
    try {
      catalogue ??= loadCatalogue();
      const materials = await catalogue;
      if (render !== pinLoad || open !== pinsButton) return;
      const items = [];
      for (const id of new Set(ids)) {
        const material = materials.get(id);
        if (!material) continue;
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = material.href;
        link.textContent = material.title;
        item.append(link);
        items.push(item);
      }
      pinList.replaceChildren(...items);
      clearPins.hidden = !items.length || !sync?.clearPins;
      pinCount.textContent = `（${items.length}件）`;
      managePins.hash = items.length ? 'pinned-materials' : 'free-materials';
      pinMessage.textContent = clearFailed ? '解除できませんでした。最新の一覧を確認して、もう一度お試しください。'
        : items.length ? '' : 'ピン留めした教材はありません。';
    } catch {
      catalogue = undefined;
      if (render !== pinLoad || open !== pinsButton) return;
      pinList.replaceChildren();
      clearPins.hidden = true;
      pinCount.textContent = '';
      pinMessage.textContent = 'ピン留めした教材を読み込めませんでした。';
    }
  }

  clearPins.addEventListener('click', async () => {
    const sync = window.materialPinSync;
    const message = sync?.pins()
      ? '教材のピン留めをすべて解除しますか？ 同じアカウントで使っている他の端末にも反映されます。'
      : 'このブラウザーの教材のピン留めをすべて解除しますか？';
    if (!sync?.clearPins || !window.confirm(message)) return;
    clearingPins = true;
    clearFailed = false;
    clearPins.disabled = true;
    try {
      clearFailed = !await sync.clearPins();
    } catch {
      clearFailed = true;
    } finally {
      clearingPins = false;
      if (open === pinsButton) {
        await renderPins();
        (clearPins.hidden ? pinsButton : clearPins).focus();
      }
    }
  });

  function show(next, focus = false) {
    if (next !== pinsButton) clearFailed = false;
    if (open === searchButton && next !== searchButton && input.value) {
      input.value = '';
      input.dispatchEvent(new Event('input'));
    }
    open = next;
    for (const button of [menuButton, pinsButton, searchButton]) {
      button.setAttribute('aria-expanded', String(button === open));
    }
    header.dataset.panel = open?.getAttribute('aria-controls') ?? '';
    pins.hidden = open !== pinsButton;
    if (open === pinsButton) renderPins();
    if (open === searchButton && focus) input.focus();
  }

  function openFromLink() {
    if (location.hash === '#search-materials') {
      if (syncPanel) syncPanel.open = false;
      show(searchButton, true);
    }
    if (location.hash === '#material-pin-sync' && syncPanel) syncPanel.open = true;
  }

  function placeAccount() {
    if (!syncPanel) {
      syncPanel = header.querySelector('#material-pin-sync');
      syncPanel?.querySelector('summary').addEventListener('click', () => {
        if (!syncPanel.open) show(null);
      });
      syncPanel?.addEventListener('toggle', () => {
        if (syncPanel.open) show(null);
      });
    }
    if (!syncPanel) return;
    if (syncPanel.parentElement === tools) return;
    tools.append(syncPanel);
    if (location.hash === '#material-pin-sync') syncPanel.open = true;
  }

  for (const button of [menuButton, pinsButton, searchButton]) {
    button.addEventListener('click', () => {
      if (syncPanel) syncPanel.open = false;
      show(open === button ? null : button, true);
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.isComposing && syncPanel?.open && syncPanel.contains(event.target)) {
      syncPanel.open = false;
      syncPanel.querySelector('summary').focus();
      return;
    }
    if (event.key !== 'Escape' || event.isComposing || !open) return;
    const trigger = open;
    show(null);
    trigger.focus();
  });
  document.addEventListener('click', event => {
    if (syncPanel?.open && !syncPanel.contains(event.target) && !event.target.closest('dialog')) syncPanel.open = false;
    if (open && open !== searchButton && !header.contains(event.target) && !event.target.closest('dialog')) show(null);
    if (open === pinsButton && managePins.contains(event.target) && location.pathname === '/materials/all/') show(null);
  });
  window.addEventListener('material-pins-sync-change', () => {
    placeAccount();
    renderPins();
  });
  window.addEventListener('storage', renderPins);
  window.addEventListener('pageshow', renderPins);
  renderPins();
  window.addEventListener('hashchange', openFromLink);
  placeAccount();
  show(null);
  openFromLink();
})();
