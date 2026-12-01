import { loadLessonSqlite } from '/assets/lesson-sqlite.js';

const practice = document.getElementById('count-practice');
const buttons = [...practice.querySelectorAll('[data-run-count]')];
const status = document.getElementById('count-status');
const output = document.getElementById('count-output');
const lastQuery = document.getElementById('count-last-query');
const results = new Map();

function queryFor(column) {
  const query = document.getElementById('count-query').cloneNode(true);
  const list = query.querySelector('[data-count-list]');
  list.replaceChildren(list.querySelector('[data-count-term="' + column + '"]'));
  return query.textContent;
}

function execute(sqlite, query) {
  const db = new sqlite.Database();
  try {
    db.run('CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, name TEXT NOT NULL)');
    db.run('CREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL)');
    for (const row of document.getElementById('count-customers').tBodies[0].rows) {
      db.run('INSERT INTO customers VALUES (?, ?)', [Number(row.cells[0].textContent), row.cells[1].textContent]);
    }
    for (const row of document.getElementById('count-orders').tBodies[0].rows) {
      db.run('INSERT INTO orders VALUES (?, ?)', [Number(row.cells[0].textContent), Number(row.cells[1].textContent)]);
    }
    return db.exec(query)[0].values;
  } finally {
    db.close();
  }
}

function displayCounts(column, values) {
  results.set(column, new Map(values.map(([id, , total]) => [id, total])));
  const rows = values.map(([id, name]) => {
    const row = document.createElement('tr');
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = name;
    row.append(heading);
    const joined = results.get('joined_rows')?.get(id);
    const orders = results.get('order_count')?.get(id);
    row.insertCell().textContent = joined ?? '—';
    row.insertCell().textContent = orders ?? '—';
    row.classList.toggle('different', joined !== undefined && orders !== undefined && joined !== orders);
    return row;
  });
  output.tBodies[0].replaceChildren(...rows);
  output.hidden = false;
}

for (const button of buttons) {
  button.addEventListener('click', async () => {
    for (const action of buttons) action.disabled = true;
    status.textContent = 'SQLを実行しています…';
    try {
      const column = button.dataset.runCount;
      const query = queryFor(column);
      const values = execute(await loadLessonSqlite(), query);
      displayCounts(column, values);
      lastQuery.querySelector('code').textContent = query;
      lastQuery.hidden = false;
      status.textContent = results.size === buttons.length
        ? '山田さんの行は残ります。注文IDがNULLなので、注文数は0件です。'
        : '「—」の列はまだ実行していません。';
    } catch {
      status.textContent = 'SQLを実行できませんでした。通信を確認してもう一度お試しください。結果は上の図でも確認できます。';
    } finally {
      for (const action of buttons) action.disabled = false;
    }
  });
}
practice.hidden = false;
