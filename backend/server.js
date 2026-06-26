import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import { checkConnection } from './db.js';
import companyRoutes from './routes/company.js';
import assetsRoutes from './routes/assets.js';
import vulnRoutes from './routes/vulnerabilities.js';
import riskRoutes from './routes/risk.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => res.json({ name: 'CyberTwin API', status: 'ok' }));
app.use('/company', companyRoutes);
app.use('/assets', assetsRoutes);
app.use('/vulnerabilities', vulnRoutes);
app.use('/risk', riskRoutes);

// 404
app.use((req, res) => res.status(404).json({ error: 'Route introuvable' }));

// Gestion centralisée des erreurs
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Erreur serveur', detail: err.message });
});

checkConnection()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API CyberTwin démarrée sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Impossible de se connecter à MySQL :', err.message);
    console.error('Vérifie ton fichier .env et que MySQL tourne, puis que schema.sql + seed.sql sont importés.');
    process.exit(1);
  });
