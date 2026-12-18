(() => {
  'use strict';

  const endpoint = location.origin === 'https://free.itzukan.com'
    ? 'https://sync.itzukan.com/api/dojo-sync/' : '/api/dojo-sync/';
  async function requestDojoSync(route, method = 'GET', body, session) {
    const headers = { Accept: 'application/json' };
    if (session) headers['X-Dojo-Session'] = session;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const response = await fetch(endpoint + route, {
      method, headers, cache: 'no-store', credentials: 'include', signal: AbortSignal.timeout(8000),
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      keepalive: body !== undefined && route.startsWith('progress/public-'),
    });
    if (!response.ok) throw Object.assign(new Error('Sync request failed'), { status: response.status });
    const result = await response.json();
    if (method === 'PUT' && route.startsWith('progress/') && result.version)
      window.noteDojoRound?.(route.slice('progress/'.length), result.version);
    return result;
  }
  window.requestDojoSync = requestDojoSync;

  const panel = document.getElementById('dojo-sync');
  if (!panel) return;

  const refresh = panel.querySelector('[data-sync-refresh]');
  const remove = document.querySelector('[data-sync-delete]');
  const status = panel.querySelector('[role="status"]');
  const series = document.body.dataset.dojo;
  const progress = 'progress/' + series + (new URLSearchParams(location.search).has('topic') ? '-topic' : '');
  let sessionKey = null;
  let accountEmail = null;
  let version = null;
  let snapshot = null;
  let busy = false;
  let blocked = false;
  let queue = Promise.resolve();
  let pending;

  function request(route, method = 'GET', body, session = sessionKey) {
    return requestDojoSync(route, method, body, session);
  }

  function setControls() {
    refresh.hidden = !sessionKey || !blocked;
    refresh.disabled = busy;
    remove.hidden = !sessionKey || !snapshot || blocked;
    remove.disabled = busy;
    panel.hidden = refresh.hidden && !status.textContent;
  }

  function changed() {
    setControls();
    panel.dispatchEvent(new Event('dojo-sync-change'));
  }

  function restoreGuest(message) {
    sessionKey = version = snapshot = null;
    accountEmail = null;
    blocked = false;
    status.textContent = message;
    changed();
  }

  async function readProgress() {
    ({ snapshot, version } = await request(progress));
    blocked = false;
  }

  function save(next, report) {
    if (!sessionKey || busy || blocked) return false;
    pending = { next, report };
    queue = queue.then(async () => {
      if (!pending || blocked) return;
      const update = pending;
      pending = null;
      try {
        const method = update.next === null ? 'DELETE' : 'PUT';
        ({ version } = await request(progress, method, { version, snapshot: update.next }));
        snapshot = update.next;
        setControls();
        update.report('端末間に同期しました。');
      } catch (error) {
        pending = null;
        blocked = true;
        update.report(error.status === 409
          ? '別の端末またはタブで更新されました。この画面の進み具合は同期されていません。'
          : '進み具合を同期できませんでした。この画面の進み具合を残すには続きのリンクをコピーできます。');
        status.textContent = '同期した続きに戻るには「保存済みの進捗を読み直す」を選んでください。';
        setControls();
      }
    });
    return true;
  }

  refresh.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    setControls();
    try {
      await readProgress();
      status.textContent = '保存済みの進捗を読み直しました。';
      changed();
    } catch (error) {
      if ([401, 409].includes(error.status)) {
        restoreGuest('ログイン状態が変わりました。ページを開き直してください。');
      } else {
        status.textContent = '保存済みの進捗を取得できませんでした。';
      }
    } finally {
      busy = false;
      setControls();
    }
  });

  remove.addEventListener('click', async () => {
    if (!sessionKey || busy || blocked || !snapshot) return;
    if (!window.confirm('この道場の同期した途中経過を削除しますか？ 同じアカウントの別端末からも再開できなくなります。')) return;
    busy = true;
    setControls();
    try {
      await queue;
      if (blocked) return;
      ({ version } = await request(progress, 'DELETE', { version }));
      snapshot = null;
      status.textContent = 'この道場の同期した途中経過を削除しました。';
      changed();
    } catch (error) {
      blocked = true;
      status.textContent = error.status === 409
        ? '別の端末で更新されました。保存済みの進捗を読み直してから、もう一度操作してください。'
        : '途中経過を削除できませんでした。保存済みの進捗を読み直してください。';
    } finally {
      busy = false;
      setControls();
    }
  });

  async function syncAccount() {
    if (busy) return;
    const check = sessionKey;
    try {
      const current = await request('session');
      if (busy || check !== sessionKey || current.sessionKey === check) return;
      busy = true;
      setControls();
      try {
        await queue;
        if (!current.sessionKey) {
          restoreGuest('');
          return;
        }
        sessionKey = current.sessionKey;
        accountEmail = current.accountEmail ?? null;
        version = snapshot = null;
        await readProgress();
        status.textContent = '';
        changed();
      } catch {
        blocked = true;
        status.textContent = '保存済みの進捗を取得できませんでした。';
        changed();
      } finally {
        busy = false;
        setControls();
      }
    } catch { /* Existing quiz state remains available during a temporary connection loss. */ }
  }

  window.addEventListener('free-account-change', syncAccount);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') syncAccount();
  });

  const ready = syncAccount();
  window.dojoSync = {
    signedIn: () => !!sessionKey, snapshot: () => snapshot, save, ready,
    async examClient() {
      await ready;
      const session = sessionKey;
      if (!session) return null;
      return (method, body) => {
        if (session !== sessionKey) return Promise.reject(new Error('Account changed'));
        const exam = series === 'fe' ? 'fe-exam' : 'it-passport-exam';
        return request('progress/' + exam, method, body, session);
      };
    },
    async reviewStorageKey() {
      await ready;
      if (!sessionKey) return 'itzukan.it-passport.review.v1.guest';
      if (!accountEmail || !window.crypto?.subtle) return null;
      const data = new TextEncoder().encode(accountEmail.trim().toLowerCase());
      const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
      return 'itzukan.it-passport.review.v1.' + Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
    },
  };
})();
