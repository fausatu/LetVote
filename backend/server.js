const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: '*',
  }
});

app.use(cors());
app.use(express.json());

// Connexion à la base MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // à adapter selon ta config
  database: 'letvote'
});

db.connect((err) => {
  if (err) throw err;
  console.log('Connecté à MySQL');
});

// Routes API (exemple)
app.get('/api/status', (req, res) => {
  res.json({ status: 'API opérationnelle' });
});

const authRoutes = require('./auth');
app.use('/api/auth', authRoutes);

const voteRoutes = require('./vote');
app.use('/api/vote', voteRoutes);

// Socket.io pour les votes en temps réel
io.on('connection', (socket) => {
  console.log('Nouvel utilisateur connecté');

  socket.on('getResults', () => {
    db.query('SELECT choice, COUNT(*) as count FROM votes GROUP BY choice', (err, results) => {
      if (!err) socket.emit('results', results);
    });
  });

  // Lorsqu'un vote est enregistré, on envoie les résultats à tous
  socket.on('newVote', () => {
    db.query('SELECT choice, COUNT(*) as count FROM votes GROUP BY choice', (err, results) => {
      if (!err) io.emit('results', results);
    });
  });
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Serveur Node.js lancé sur le port ${PORT}`);
});
