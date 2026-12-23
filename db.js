const Database = require('better-sqlite3');
const path = require('path');

let db;

function getDatabase() {
  if (!db) {
    db = new Database(path.join(__dirname, 'kazi-katanga.sqlite'));
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
  }
  return db;
}

function initializeDatabase() {
  const database = getDatabase();
  database.exec(`
    CREATE TABLE IF NOT EXISTS jobs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      company TEXT NOT NULL,
      role TEXT NOT NULL,
      city TEXT NOT NULL CHECK (city IN ('Lubumbashi', 'Likasi', 'Kolwezi')),
      salary TEXT DEFAULT '',
      deadline TEXT NOT NULL,
      description TEXT NOT NULL,
      contact TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'filled', 'pending')),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const count = database.prepare('SELECT COUNT(*) AS count FROM jobs').get().count;
  if (count === 0) {
    const insert = database.prepare(`
      INSERT INTO jobs (company, role, city, salary, deadline, description, contact, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'open')
    `);
    insert.run('Entreprise Exemple (annonce fictive)', 'Assistant administratif', 'Lubumbashi', 'À discuter', '2027-01-31', 'Annonce de démonstration : les détails sont à confirmer.', 'Contact de démonstration');
    insert.run('Atelier Démo (annonce fictive)', 'Technicien informatique junior', 'Likasi', 'Selon expérience', '2027-02-15', 'Annonce fictive pour tester l’application.', 'Contact de démonstration');
  }
}

module.exports = { getDatabase, initializeDatabase };
