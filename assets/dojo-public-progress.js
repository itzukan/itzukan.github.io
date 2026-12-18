(() => {
  // Keep recency separate from the portable progress format.
  window.noteDojoRound = (route, version = null, kind = null) => {
    const owner = version ? 'account.' : 'guest.';
    try {
      localStorage.setItem('dojo.recent.' + owner + route, JSON.stringify({time: Date.now(), version, kind}));
    } catch { /* Progress can still be resumed without recency metadata. */ }
  };

  const url = new URL(location.href);
  let requested = url.searchParams.get('dojoResume');
  window.resumeDojoRound = (kind, button) => {
    if (requested !== kind || !button || button.hidden || button.disabled) return;
    requested = null;
    url.searchParams.delete('dojoResume');
    history.replaceState(history.state, '', url);
    queueMicrotask(() => {
      if (!button.hidden && !button.disabled && !button.closest('[hidden]')) button.click();
    });
  };

  const guestKey = series => 'itzukan.' + series + '.public.v1';
  function guestSnapshot(series) {
    try { return JSON.parse(localStorage.getItem(guestKey(series))); }
    catch { return null; }
  }
  window.readDojoPublicGuestProgress = guestSnapshot;

  window.createDojoPublicProgress = (series, render, report, reset) => {
    const route = 'progress/public-' + series;
    const read = window.requestDojoSync;
    let connection;
    let saved;
    let loaded = false;
    let revision = 0;
    let queue = Promise.resolve();
    const options = document.querySelector('#ipa-options');

    async function refresh() {
      const current = ++revision;
      let session;
      try { session = await read('session'); }
      catch {
        if (current !== revision) return;
        if (connection?.key) {
          reset();
          connection = undefined;
          saved = null;
          loaded = false;
          render(null);
          report('ログイン状態を確認できませんでした。再読み込みしてください。');
          return;
        }
      }
      await queue;
      if (current !== revision) return;
      const key = session?.sessionKey ?? null;
      if (loaded && connection?.key === key) return;
      if (loaded || (key && connection?.key !== key)) reset();
      loaded = false;
      options.inert = true;
      render(null);
      connection = { key, version: null };
      try {
        if (key) {
          const record = await read(route, 'GET', undefined, key);
          if (current !== revision) return;
          connection.version = record.version;
          saved = record.snapshot;
        } else {
          saved = guestSnapshot(series);
        }
        loaded = true;
        render(saved);
        report('');
      } catch {
        if (current === revision) report('保存済みの進み具合を取得できませんでした。再読み込みしてください。');
      } finally {
        if (current === revision) options.inert = false;
      }
    }

    function save(snapshot) {
      if (!loaded) {
        report('進み具合を保存できませんでした。');
        return;
      }
      const target = connection;
      saved = snapshot;
      render(saved);
      if (!target.key) {
        try {
          if (snapshot) {
            localStorage.setItem(guestKey(series), JSON.stringify(snapshot));
            window.noteDojoRound('public-' + series);
          }
          else localStorage.removeItem(guestKey(series));
        } catch { report('ブラウザーに進み具合を保存できませんでした。'); }
        return;
      }
      queue = queue.then(async () => {
        if (connection !== target || target.failed) return;
        try {
          const result = await read(route, snapshot ? 'PUT' : 'DELETE',
            { version: target.version, ...(snapshot ? { snapshot } : {}) }, target.key);
          target.version = result.version;
        } catch (error) {
          target.failed = true;
          if (connection === target) {
            loaded = false;
            report(error.status === 409
              ? '別の端末で進み具合が更新されました。再読み込みして続きから開いてください。'
              : '端末間に同期できませんでした。再読み込みして保存済みの進み具合を確認してください。');
          }
        }
      });
    }

    options.inert = true;
    refresh();
    window.addEventListener('free-account-change', refresh);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') refresh();
    });
    window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
    return { snapshot: () => loaded && saved, save };
  };
})();
