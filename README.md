# CyberTwin — Simulateur de risque cyber pour PME

Application web Fullstack qui modélise une entreprise fictive, gère ses actifs et vulnérabilités, et calcule automatiquement son niveau de risque cyber.

- **Frontend** : Nuxt 3 (Vue 3, Vue Router intégré, Pinia, Fetch API)
- **Backend** : Node.js + Express
- **Base de données** : MySQL

Entreprise fictive de démonstration : **Brasserie Lumen** (brasserie artisanale passée au numérique).
> Pense à changer les données dans `backend/seed.sql` pour personnaliser ton projet.

---

## Prérequis

- Node.js 18+ et npm
- MySQL 8 (ou MariaDB) en local

---

## 1. Base de données

```bash
cd backend
mysql -u root -p < schema.sql   # crée la base + les tables
mysql -u root -p < seed.sql     # insère les données d'exemple
```

## 2. Backend (API)

```bash
cd backend
cp .env.example .env            # adapte DB_USER / DB_PASSWORD à ta config
npm install
npm run dev                     # API sur http://localhost:3001
```

## 3. Frontend

```bash
cd frontend
npm install
npm run dev                     # site sur http://localhost:3000
```

Le front appelle l'API sur `http://localhost:3001`. Pour changer cette URL :
`NUXT_PUBLIC_API_BASE=http://autre-host:3001 npm run dev`.

---

## Fonctionnalités

- **Entreprise** : consulter et modifier la fiche (secteur, effectif, services exposés).
- **Actifs** : ajouter / modifier / supprimer / lister les actifs du parc.
- **Vulnérabilités** : associer des failles aux actifs avec un niveau de criticité.
- **Calcul du risque** : score 0-100 et niveau (faible / moyen / élevé).
- **Tableau de bord** : indicateurs clés, jauge de risque et graphiques.
- **Rapport** : synthèse imprimable (présentation, inventaire, failles, reco).

---

## Documentation de l'API REST

Base : `http://localhost:3001`

| Méthode | Route                     | Description                              |
|---------|---------------------------|------------------------------------------|
| GET     | `/company`                | Récupère la fiche entreprise             |
| PUT     | `/company`                | Modifie la fiche entreprise              |
| GET     | `/assets`                 | Liste les actifs                         |
| GET     | `/assets/:id`             | Détail d'un actif                        |
| POST    | `/assets`                 | Crée un actif                            |
| PUT     | `/assets/:id`             | Modifie un actif                         |
| DELETE  | `/assets/:id`             | Supprime un actif (+ ses vulnérabilités) |
| GET     | `/vulnerabilities`        | Liste les vulnérabilités (`?asset_id=`)  |
| POST    | `/vulnerabilities`        | Crée une vulnérabilité                   |
| PUT     | `/vulnerabilities/:id`    | Modifie une vulnérabilité                |
| DELETE  | `/vulnerabilities/:id`    | Supprime une vulnérabilité               |
| POST    | `/risk/calculate`         | Calcule le risque sur l'état courant     |

### Exemples

**Créer un actif**
```http
POST /assets
Content-Type: application/json

{ "nom": "Serveur mail", "type": "serveur_web", "expose_internet": true, "description": "Postfix" }
```

Types d'actifs : `serveur_web`, `base_de_donnees`, `poste_utilisateur`, `routeur`, `pare_feu`, `application_metier`.

**Créer une vulnérabilité**
```http
POST /vulnerabilities
Content-Type: application/json

{ "asset_id": 1, "titre": "Port 22 ouvert", "type": "Port exposé", "criticite": "moyenne" }
```

Criticités : `faible`, `moyenne`, `elevee`, `critique`.

**Réponse de `/risk/calculate`**
```json
{
  "score": 70,
  "niveau": "eleve",
  "details": {
    "nb_actifs": 6,
    "nb_vulnerabilites": 7,
    "nb_actifs_exposes": 3,
    "nb_services_exposes": 4,
    "repartition_criticite": { "faible": 1, "moyenne": 3, "elevee": 2, "critique": 1 }
  },
  "recommandations": ["..."]
}
```

---

## Calcul du risque

Le moteur (`backend/services/riskEngine.js`) procède ainsi :

1. Chaque vulnérabilité est pondérée par sa criticité : faible=1, moyenne=2, élevée=4, critique=8.
2. Une vulnérabilité sur un actif exposé à Internet voit son poids **doublé**.
3. On ajoute un bonus lié au nombre de services exposés (surface d'attaque).
4. Le total est normalisé sur 100 selon la taille du parc, puis classé :
   - `< 33` → **faible**
   - `33-65` → **moyen**
   - `>= 66` → **élevé**

---

## Architecture

```
cybertwin/
├── backend/
│   ├── server.js            # point d'entrée Express
│   ├── db.js                # pool de connexions MySQL
│   ├── schema.sql           # création des tables
│   ├── seed.sql             # données d'exemple
│   ├── routes/              # company, assets, vulnerabilities, risk
│   └── services/riskEngine.js
└── frontend/
    ├── nuxt.config.ts
    ├── app.vue
    ├── pages/               # index, entreprise, actifs, vulnerabilites, dashboard, rapport
    ├── components/          # AppNav, RiskGauge, BarChart, StatCard
    ├── stores/              # Pinia : company, assets, vulnerabilities, risk
    ├── composables/useApi.js
    └── assets/css/main.css
```
