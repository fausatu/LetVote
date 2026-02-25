
# Guide rapide LetVote

## Structure du projet

- **backend/** : Serveur Node.js (API, votes, résultats en temps réel)
- **frontend/** : Application React (interface de vote et résultats)
- **database/** : Fichier `schema.sql` pour créer la base MySQL

---

## 1. Lancer le backend (API)

1. Ouvre un terminal dans le dossier `backend`.
2. Installe les dépendances si besoin :
   ```
   npm install
   ```
3. Démarre le serveur :
   ```
   npm start
   ```
4. Le backend écoute sur http://localhost:3001

---

## 2. Lancer le frontend (interface)

1. Ouvre un terminal dans le dossier `frontend`.
2. Installe les dépendances si besoin :
   ```
   npm install
   ```
3. Démarre l’application React :
   ```
   npm start
   ```
4. L’interface s’ouvre sur http://localhost:3000

---

## 3. Initialiser la base de données

1. Ouvre `database/schema.sql` dans phpMyAdmin ou un outil MySQL.
2. Exécute le script pour créer la base et les tables.

---

## 4. Utilisation

- **Voter** : Page par défaut, chaque utilisateur entre le nom de son candidat et valide.
- **Résultats** : Accessible uniquement avec un code d’accès (par défaut : `letvote2026`).
    - Idéal pour projeter les résultats sur un écran externe.

---

## 5. Fichiers importants

- backend/server.js : Démarrage du serveur et gestion API/socket
- backend/vote.js : Logique des votes et résultats
- frontend/src/VoteForm.js : Formulaire de vote
- frontend/src/ResultsLive.js : Affichage des résultats en direct

---

Pour toute question ou personnalisation, modifie les fichiers dans `frontend/src` ou `backend/` selon tes besoins.

---

## 5. Fonctionnement global

1. **Inscription/Connexion** : L’utilisateur crée un compte ou se connecte (API `/api/auth/register` et `/api/auth/login`).
2. **Vote** : L’utilisateur choisit une option et vote (API `/api/vote/vote`).
3. **Résultats en temps réel** : Dès qu’un vote est enregistré, le serveur envoie les nouveaux résultats à tous les utilisateurs connectés via Socket.io.

---

## 6. Pour aller plus loin
- Ajouter une vraie interface d’inscription/connexion côté React.
- Sécuriser les routes (JWT, sessions).
- Gérer les erreurs et les cas particuliers.
- Personnaliser l’interface utilisateur.

---

N’hésite pas à demander une explication sur une partie précise ou à demander des exemples de code détaillés pour chaque étape !