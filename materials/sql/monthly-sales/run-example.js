(() => {
  'use strict';

  const sqliteAssets = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/';
  const control = document.getElementById('monthly-sales-control');
  const run = document.getElementById('run-monthly-sales');
  const status = document.getElementById('monthly-sales-status');
  const result = document.getElementById('monthly-sales-result');
  const query = document.querySelector('.monthly-sql pre code').textContent;
  const orders = document.querySelectorAll('#monthly-sales-orders tbody tr');
  let sqlite;

  async function loadSqlite() {
    if (!window.initSqlJs) {
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = sqliteAssets + 'sql-wasm.js';
        script.onload = resolve;
        script.onerror = () => {
          script.remove();
          reject(new Error('SQLite script failed to load'));
        };
        document.head.append(script);
      });
    }
    return window.initSqlJs({ locateFile: file => sqliteAssets + file });
  }

  control.hidden = false;
  run.addEventListener('click', async () => {
    run.disabled = true;
    result.hidden = true;
    status.textContent = 'SQLを実行しています…';
    try {
      sqlite ??= await loadSqlite();
      const db = new sqlite.Database();
      try {
        db.run('CREATE TABLE orders (order_date TEXT NOT NULL, amount INTEGER NOT NULL)');
        for (const order of orders) {
          const date = order.querySelector('time').dateTime;
          const amount = Number(order.querySelector('data').value);
          db.run('INSERT INTO orders VALUES (?, ?)', [date, amount]);
        }

        const [{ values }] = db.exec(query);
        const rows = values.map(([month, amount]) => {
          const row = document.createElement('tr');
          row.insertCell().textContent = month;
          row.insertCell().textContent = amount.toLocaleString('ja-JP') + '円';
          return row;
        });
        result.tBodies[0].replaceChildren(...rows);
        result.hidden = false;
        status.textContent = '実行結果は' + rows.length + '行です。';
      } finally {
        db.close();
      }
    } catch {
      status.textContent = '実行できませんでした。通信を確認してもう一度お試しください。結果は上の図でも確認できます。';
    } finally {
      run.disabled = false;
    }
  });
})();
