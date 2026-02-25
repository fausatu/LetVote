-- Ajouter la colonne photo_url aux candidats existants
USE letvote;

-- Ajouter la colonne si elle n'existe pas déjà
ALTER TABLE choices ADD COLUMN IF NOT EXISTS photo_url VARCHAR(255);

-- Exemples de candidats avec photos (URLs d'exemple - remplace par tes vraies photos)
-- Tu peux utiliser des services comme Imgur, Cloudinary, ou héberger les photos toi-même

-- Exemple pour mettre à jour un candidat existant avec une photo:
-- UPDATE choices SET photo_url = 'https://example.com/alice.jpg' WHERE label = 'Alice Martin';
