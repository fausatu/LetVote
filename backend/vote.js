const express = require('express');
const router = express.Router();
const mysql = require('mysql2');

// Connexion à la base MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'letvote'
});


// Récupérer tous les candidats
router.get('/candidates', (req, res) => {
  db.query('SELECT * FROM choices ORDER BY id', (err, results) => {
    if (err) return res.status(500).json({ error: 'Erreur serveur' });
    res.json(results);
  });
});

// Ajouter un candidat
router.post('/candidates', (req, res) => {
  const { label, photo_url } = req.body;
  if (!label) return res.status(400).json({ error: 'Label requis' });
  db.query('INSERT INTO choices (label, photo_url) VALUES (?, ?)', [label, photo_url || null], (err, result) => {
    if (err) {
      console.error('POST /api/vote/candidates error:', err);
      return res.status(500).json({ error: 'Erreur serveur', details: err.sqlMessage || err.message });
    }
    res.json({ success: true, id: result.insertId });
  });
});

// Supprimer un candidat
router.delete('/candidates/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM choices WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: 'Erreur serveur' });
    res.json({ success: true });
  });
});


// Enregistrer un vote (1 seul vote par utilisateur)
router.post('/vote', (req, res) => {
  const { userId, choice } = req.body;
  if (!userId || !choice) return res.status(400).json({ error: 'Champs requis' });
  // Vérifier si l'utilisateur a déjà voté
  db.query('SELECT id FROM votes WHERE user_id = ?', [userId], (err, results) => {
    if (err) return res.status(500).json({ error: 'Erreur serveur' });
    if (results.length > 0) return res.status(403).json({ error: 'Vous avez déjà voté.' });
    
    db.query('INSERT INTO votes (user_id, choice) VALUES (?, ?)', [userId, choice], (err2) => {
      if (err2) return res.status(500).json({ error: 'Erreur serveur' });
      res.json({ success: true });
    });
  });
});

// Récupérer les résultats
router.get('/results', (req, res) => {
  db.query(`
    SELECT c.label as choice, COUNT(v.id) as count 
    FROM choices c 
    LEFT JOIN votes v ON c.label = v.choice 
    GROUP BY c.label
    ORDER BY count DESC
  `, (err, results) => {
    if (err) return res.status(500).json({ error: 'Erreur serveur' });
    res.json(results);
  });
});

module.exports = router;
