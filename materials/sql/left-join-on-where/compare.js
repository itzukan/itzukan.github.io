import { loadLessonSqlite } from '/assets/lesson-sqlite.js';

const run = document.getElementById('run-comparison');
const status = document.getElementById('run-status');
const results = document.getElementById('query-results');
const orderStatus = document.getElementById('order-status');
const orderCell = document.getElementById('suzuki-order-status');

function updateOrderStatus() {
  orderCell.textContent = orderStatus.value;
  results.hidden = true;
}

orderStatus.addEventListener('change', () => {
  updateOrderStatus();
  status.textContent = '鈴木さんの注文を「' + orderStatus.value + '」にしました。SQLを実行して結果を比べましょう。';
});

function runQueries(sqlite) {
  const db = new sqlite.Database();
  try {
    db.run('CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, name TEXT NOT NULL)');
    db.run('CREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL, status TEXT NOT NULL)');
    for (const row of document.getElementById('customers').tBodies[0].rows) {
      db.run('INSERT INTO customers VALUES (?, ?)', [Number(row.cells[0].textContent), row.cells[1].textContent]);
    }
    for (const row of document.getElementById('orders').tBodies[0].rows) {
      db.run('INSERT INTO orders VALUES (?, ?, ?)', [
        Number(row.cells[0].textContent), Number(row.cells[1].textContent), row.cells[2].textContent,
      ]);
    }
    return ['query-on', 'query-where'].map(id => {
      const query = document.getElementById(id).textContent;
      return db.exec(query)[0]?.values ?? [];
    });
  } finally {
    db.close();
  }
}

function showRows(table, values) {
  const rows = values.map(([name, orderStatus]) => {
    const row = document.createElement('tr');
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = name;
    row.append(heading);
    const cell = row.insertCell();
    cell.textContent = orderStatus ?? 'NULL';
    cell.classList.toggle('null', orderStatus === null);
    return row;
  });
  table.tBodies[0].replaceChildren(...rows);
}

run.addEventListener('click', async () => {
  run.disabled = true;
  orderStatus.disabled = true;
  results.hidden = true;
  status.textContent = 'SQLを実行しています…';
  try {
    const sqlite = await loadLessonSqlite();
    const [onRows, whereRows] = runQueries(sqlite);
    showRows(document.getElementById('result-on'), onRows);
    showRows(document.getElementById('result-where'), whereRows);
    results.hidden = false;
    status.textContent = 'ONは' + onRows.length + '行、WHEREは' + whereRows.length + '行です。';
  } catch {
    status.textContent = 'SQLを実行できませんでした。通信を確認して、もう一度お試しください。上の図でも結果を確認できます。';
  } finally {
    run.disabled = false;
    orderStatus.disabled = false;
  }
});
run.hidden = false;
updateOrderStatus();
document.getElementById('order-controls').hidden = false;
