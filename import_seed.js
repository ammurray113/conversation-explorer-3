const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'db.sqlite');
const seedPath = path.join(__dirname, 'conversations_seed.json');

const db = new sqlite3.Database(dbPath);
const seed = JSON.parse(fs.readFileSync(seedPath, 'utf-8'));

// Ensure table exists
const createTable = `
CREATE TABLE IF NOT EXISTS conversations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  mechanics TEXT
);
`;

db.serialize(() => {
  db.run(createTable);
  db.run('DELETE FROM conversations');

  const stmt = db.prepare('INSERT INTO conversations (title, mechanics) VALUES (?, ?)');
  seed.forEach(conv => {
    stmt.run(conv.title, JSON.stringify(conv.mechanics));
  });
  stmt.finalize();

  console.log(`Imported ${seed.length} conversations.`);
  db.close();
});