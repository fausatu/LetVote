-- Insérer des candidats d'exemple
USE letvote;

-- Vider la table d'abord (optionnel)
-- TRUNCATE TABLE choices;

-- Insérer des candidats
INSERT INTO choices (label) VALUES 
('Alice Martin'),
('Bob Dupont'),
('Charlie Rousseau'),
('Diana Lambert');
