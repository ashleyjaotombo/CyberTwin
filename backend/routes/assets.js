import { Router } from 'express';
import pool from '../db.js';

const router = Router();

const TYPES_VALIDES = [
  'serveur_web',
  'base_de_donnees',
  'poste_utilisateur',
  'routeur',
  'pare_feu',
  'application_metier',
];

// Validation d'un actif
function validerActif(body) {
  const { nom, type } = body;
  if (!nom || nom.trim() === '') return 'Le nom de l\'actif est obligatoire';
  if (!TYPES_VALIDES.includes(type)) return 'Type d\'actif invalide';
  return null;
}

// liste des actifs
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM asset WHERE company_id = 1 ORDER BY id');
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// Accéder à un actif via son id
router.get('/:id', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM asset WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Actif introuvable' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// Ajout d'un actif
router.post('/', async (req, res, next) => {
  try {
    const erreur = validerActif(req.body);
    if (erreur) return res.status(400).json({ error: erreur });

    const { nom, type, expose_internet, description } = req.body;
    const [result] = await pool.query(
      `INSERT INTO asset (company_id, nom, type, expose_internet, description)
       VALUES (1, ?, ?, ?, ?)`,
      [nom.trim(), type, expose_internet ? 1 : 0, description || null]
    );

    const [rows] = await pool.query('SELECT * FROM asset WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// Modification d'un actif
router.put('/:id', async (req, res, next) => {
  try {
    const erreur = validerActif(req.body);
    if (erreur) return res.status(400).json({ error: erreur });

    const { nom, type, expose_internet, description } = req.body;
    const [result] = await pool.query(
      `UPDATE asset SET nom = ?, type = ?, expose_internet = ?, description = ? WHERE id = ?`,
      [nom.trim(), type, expose_internet ? 1 : 0, description || null, req.params.id]
    );

    if (result.affectedRows === 0) return res.status(404).json({ error: 'Actif introuvable' });

    const [rows] = await pool.query('SELECT * FROM asset WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// Suppression d'un actif
router.delete('/:id', async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM asset WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Actif introuvable' });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
