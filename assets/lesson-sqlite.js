const sqliteAssets = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/';
let library;

async function initializeSqlite() {
  const script = document.createElement('script');
  script.src = sqliteAssets + 'sql-wasm.js';
  try {
    await new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = () => reject(new Error('SQLite script failed to load'));
      document.head.append(script);
    });
    return await window.initSqlJs({ locateFile: file => sqliteAssets + file });
  } catch (error) {
    script.remove();
    throw error;
  }
}

export function loadLessonSqlite() {
  library ??= initializeSqlite().catch(error => {
    library = undefined;
    throw error;
  });
  return library;
}
