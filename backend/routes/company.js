import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// Renvoie l'entreprise (on travaille sur l'entreprise id=1)
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM company WHERE id = 1');
    if (rows.length === 0) return res.status(404).json({ error: 'Entreprise introuvable' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// Modifier les informations de l'entreprise
router.put('/', async (req, res, next) => {
  try {
    const { nom, secteur, nb_employes, nb_serveurs, nb_postes, services_exposes } = req.body;

    if (!nom || !secteur) {
      return res.status(400).json({ error: 'Le nom et le secteur sont obligatoires' });
    }

    await pool.query(
      `UPDATE company
         SET nom = ?, secteur = ?, nb_employes = ?, nb_serveurs = ?, nb_postes = ?, services_exposes = ?
       WHERE id = 1`,
      [
        nom,
        secteur,
        Number(nb_employes) || 0,
        Number(nb_serveurs) || 0,
        Number(nb_postes) || 0,
        JSON.stringify(Array.isArray(services_exposes) ? services_exposes : []),
      ]
    );

    const [rows] = await pool.query('SELECT * FROM company WHERE id = 1');
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

export default router;
