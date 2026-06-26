import { Router } from 'express';
import pool from '../db.js';
import { calculateRisk } from '../services/riskEngine.js';

const router = Router();

// Calcule le risque à partir des données en base
router.post('/calculate', async (req, res, next) => {
  try {
    const [companies] = await pool.query('SELECT * FROM company WHERE id = 1');
    if (companies.length === 0) return res.status(404).json({ error: 'Entreprise introuvable' });

    const [assets] = await pool.query('SELECT * FROM asset WHERE company_id = 1');
    const [vulns] = await pool.query(
      `SELECT v.* FROM vulnerability v
         JOIN asset a ON a.id = v.asset_id
        WHERE a.company_id = 1`
    );

    const resultat = calculateRisk(companies[0], assets, vulns);
    res.json(resultat);
  } catch (err) {
    next(err);
  }
});

export default router;
