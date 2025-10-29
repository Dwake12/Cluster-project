const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, '..', 'data', 'cluster.db');
const db = new Database(dbPath);

db.prepare(`CREATE TABLE IF NOT EXISTS healthcheck (
  id INTEGER PRIMARY KEY,
  created_at TEXT DEFAULT (datetime('now'))
)`).run();

app.get('/api/health', (req, res) => {
  try {
    const info = db.prepare('SELECT count(*) as count FROM healthcheck').get();
    res.json({ ok: true, info });
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e) });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ API escuchando en http://localhost:${PORT}`);
});