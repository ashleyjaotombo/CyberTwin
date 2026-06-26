CREATE DATABASE IF NOT EXISTS cybertwin
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE cybertwin;

DROP TABLE IF EXISTS vulnerability;
DROP TABLE IF EXISTS asset;
DROP TABLE IF EXISTS company;

CREATE TABLE company (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  nom             VARCHAR(150)  NOT NULL,
  secteur         VARCHAR(120)  NOT NULL,
  nb_employes     INT           NOT NULL DEFAULT 0,
  nb_serveurs     INT           NOT NULL DEFAULT 0,
  nb_postes       INT           NOT NULL DEFAULT 0,
  services_exposes JSON         NOT NULL,
  created_at      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE asset (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  company_id      INT NOT NULL,
  nom             VARCHAR(150) NOT NULL,
  type            ENUM(
                    'serveur_web',
                    'base_de_donnees',
                    'poste_utilisateur',
                    'routeur',
                    'pare_feu',
                    'application_metier'
                  ) NOT NULL,
  expose_internet TINYINT(1) NOT NULL DEFAULT 0,
  description     VARCHAR(255),
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_asset_company
    FOREIGN KEY (company_id) REFERENCES company(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE vulnerability (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  asset_id      INT NOT NULL,
  titre         VARCHAR(150) NOT NULL,
  type          VARCHAR(120) NOT NULL,
  criticite     ENUM('faible','moyenne','elevee','critique') NOT NULL DEFAULT 'moyenne',
  description   VARCHAR(255),
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_vuln_asset
    FOREIGN KEY (asset_id) REFERENCES asset(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE INDEX idx_asset_company ON asset(company_id);
CREATE INDEX idx_vuln_asset ON vulnerability(asset_id);
