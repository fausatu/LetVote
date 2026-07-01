# LetVote

Application de vote en ligne avec résultats en temps réel.

**Stack :** Node.js / Express / Socket.IO (backend) · React (frontend) · MySQL

---

## Prérequis

- Node.js 16+
- npm
- MySQL ou MariaDB

---

## Installation

### 1. Base de données

Créez la base et exécutez les scripts SQL fournis dans le dossier `database/` :
```sql
CREATE DATABASE IF NOT EXISTS letvote;
USE letvote;
SOURCE database/schema.sql;
SOURCE database/insert_candidates.sql;
```

> Les scripts optionnels `add_photo_column.sql` et `fix_duplicate_votes.sql` peuvent être exécutés si nécessaire.

### 2. Variables d'environnement

Créez un fichier `.env` à la racine du dossier `backend/` :
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=letvote
PORT=3001
```

### 3. Backend
```bash
cd backend
npm install
node server.js
```

### 4. Frontend
```bash
cd frontend
npm install
npm start
```

---

## Utilisation

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| API | http://localhost:3001 |
| Status | http://localhost:3001/api/status |

---

## Structure du projet
```
LetVote/
├── backend/
│   └── server.js
├── frontend/
├── database/
│   ├── schema.sql
│   ├── insert_candidates.sql
│   └── ...
└── README.md
```