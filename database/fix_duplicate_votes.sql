-- Étape 1 : Supprimer les doublons existants (garder seulement le premier vote de chaque utilisateur)
DELETE v1 FROM votes v1
INNER JOIN votes v2 
WHERE v1.id > v2.id AND v1.user_id = v2.user_id;

-- Étape 2 : Ajouter la contrainte UNIQUE sur user_id
ALTER TABLE votes ADD UNIQUE KEY unique_user_vote (user_id);
