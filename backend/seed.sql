USE cybertwin;

INSERT INTO company (id, nom, secteur, nb_employes, nb_serveurs, nb_postes, services_exposes)
VALUES (
  1,
  'Brasserie Lumen',
  'Agroalimentaire / Brasserie artisanale',
  42,
  6,
  35,
  JSON_ARRAY('Boutique e-commerce', 'Portail client B2B', 'Webmail', 'VPN télétravail')
);

INSERT INTO asset (id, company_id, nom, type, expose_internet, description) VALUES
  (1, 1, 'Serveur boutique en ligne',        'serveur_web',        1, 'Héberge le site e-commerce sous WordPress + WooCommerce'),
  (2, 1, 'Base clients & commandes',          'base_de_donnees',    0, 'MySQL contenant les comptes clients et l''historique des commandes'),
  (3, 1, 'Postes administratifs',             'poste_utilisateur',  0, 'Postes comptabilité et RH'),
  (4, 1, 'Routeur principal site Lyon',       'routeur',            1, 'Routeur du site de production'),
  (5, 1, 'Pare-feu périmétrique',             'pare_feu',           1, 'Filtrage du trafic entrant/sortant'),
  (6, 1, 'ERP gestion production',            'application_metier', 0, 'Suivi des cuves, stocks et fermentation (capteurs IoT)');

INSERT INTO vulnerability (asset_id, titre, type, criticite, description) VALUES
  (1, 'WordPress non mis à jour',        'Logiciel obsolète',     'elevee',   'Version avec CVE connues, plugins non patchés'),
  (1, 'Port 22 (SSH) exposé',            'Port exposé',           'moyenne',  'SSH accessible depuis Internet sans restriction d''IP'),
  (2, 'Mot de passe admin faible',       'Mot de passe faible',   'critique', 'Compte root MySQL avec mot de passe par défaut'),
  (2, 'Absence de sauvegarde chiffrée',  'Absence de sauvegarde', 'elevee',   'Pas de backup automatisé de la base clients'),
  (3, 'Antivirus désactivé',             'Logiciel obsolète',     'moyenne',  'Postes RH sans protection endpoint à jour'),
  (4, 'Firmware routeur obsolète',       'Logiciel obsolète',     'moyenne',  'Firmware non mis à jour depuis 3 ans'),
  (6, 'Capteurs IoT sans authentification','Port exposé',         'faible',   'Capteurs accessibles sur le réseau interne sans auth');
