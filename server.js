const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Initialize SQLite database
const db = new sqlite3.Database(path.join(__dirname, 'db.sqlite'), (err) => {
  if (err) {
    console.error('Could not connect to database', err);
  } else {
    console.log('Connected to SQLite database');
  }
});

// Create conversations table if it doesn't exist
const createTable = `
CREATE TABLE IF NOT EXISTS conversations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  mechanics TEXT
);
`;
db.run(createTable);

// Placeholder: Get all conversations
app.get('/conversations', (req, res) => {
  db.all('SELECT id, title FROM conversations', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// Placeholder: Get a single conversation by id
app.get('/conversations/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM conversations WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(row);
    }
  });
});

// Placeholder: Add a new conversation
app.post('/conversations', (req, res) => {
  const { title, mechanics } = req.body;
  db.run('INSERT INTO conversations (title, mechanics) VALUES (?, ?)', [title, JSON.stringify(mechanics)], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json({ id: this.lastID });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});