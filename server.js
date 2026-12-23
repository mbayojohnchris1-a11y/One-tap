const express = require('express');
const path = require('path');
const { initializeDatabase, getDatabase } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

initializeDatabase();
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => res.json({ ok: true, app: 'Kazi Katanga' }));

app.get('/api/jobs', (req, res) => {
  const db = getDatabase();
  const { city = '', q = '' } = req.query;
  let sql = `SELECT id, company, role, city, salary, deadline, description, status, created_at
             FROM jobs WHERE status = 'open'`;
  const params = [];
  if (city) { sql += ' AND city = ?'; params.push(city); }
  if (q) {
    sql += ' AND (role LIKE ? OR company LIKE ? OR description LIKE ?)';
    const term = `%${q}%`;
    params.push(term, term, term);
  }
  sql += ' ORDER BY created_at DESC';
  res.json(db.prepare(sql).all(...params));
});

app.post('/api/jobs', (req, res) => {
  const { company, role, city, salary = '', deadline, description, contact } = req.body || {};
  const allowedCities = ['Lubumbashi', 'Likasi', 'Kolwezi'];
  if (!company || !role || !allowedCities.includes(city) || !deadline || !description || !contact) {
    return res.status(400).json({ error: 'Veuillez remplir tous les champs obligatoires avec des informations valides.' });
  }
  if (String(company).length > 100 || String(role).length > 100 ||
      String(description).length > 2000 || String(contact).length > 40) {
    return res.status(400).json({ error: 'Un des champs dépasse la longueur autorisée.' });
  }
  const db = getDatabase();
  const result = db.prepare(`
    INSERT INTO jobs (company, role, city, salary, deadline, description, contact)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(company.trim(), role.trim(), city, String(salary).trim(), deadline, description.trim(), contact.trim());

  res.status(201).json({ id: result.lastInsertRowid, message: 'Offre enregistrée. Elle doit être vérifiée avant une diffusion publique.' });
});

app.use((req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Route API introuvable.' });
  res.status(404).sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Kazi Katanga démarré sur http://localhost:${PORT}`);
});
