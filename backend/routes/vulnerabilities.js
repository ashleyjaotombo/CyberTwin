import { Router } from 'express';
import pool from '../db.js';

const router = Router();

const CRITICITES = ['faible', 'moyenne', 'elevee', 'critique'];

function validerVuln(body) {
  if (!body.titre || body.titre.trim() === '') return 'Le titre est obligatoire';
  if (!body.type || body.type.trim() === '') return 'Le type est obligatoire';
  if (!CRITICITES.includes(body.criticite)) return 'Criticité invalide';
  if (!body.asset_id) return 'L\'actif associé est obligatoire';
  return null;
}

// Liste des vulnérabilités
router.get('/', async (req, res, next) => {
  try {
    const { asset_id } = req.query;
    let sql = `
      SELECT v.*, a.nom AS asset_nom, a.type AS asset_type
        FROM vulnerability v
        JOIN asset a ON a.id = v.asset_id
       WHERE a.company_id = 1`;
    const params = [];
    if (asset_id) {
      sql += ' AND v.asset_id = ?';
      params.push(asset_id);
    }
    sql += ' ORDER BY v.id';
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// Ajoute une vulnérabilité à un actif
router.post('/', async (req, res, next) => {
  try {
    const erreur = validerVuln(req.body);
    if (erreur) return res.status(400).json({ error: erreur });

    const { asset_id, titre, type, criticite, description } = req.body;

    // Vérifier que l'actif existe
    const [assets] = await pool.query('SELECT id FROM asset WHERE id = ?', [asset_id]);
    if (assets.length === 0) return res.status(400).json({ error: 'Actif introuvable' });

    const [result] = await pool.query(
      `INSERT INTO vulnerability (asset_id, titre, type, criticite, description)
       VALUES (?, ?, ?, ?, ?)`,
      [asset_id, titre.trim(), type.trim(), criticite, description || null]
    );

    const [rows] = await pool.query('SELECT * FROM vulnerability WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// Mdifier une vulnérabilité
router.put('/:id', async (req, res, next) => {
  try {
    const erreur = validerVuln(req.body);
    if (erreur) return res.status(400).json({ error: erreur });

    const { asset_id, titre, type, criticite, description } = req.body;
    const [result] = await pool.query(
      `UPDATE vulnerability
          SET asset_id = ?, titre = ?, type = ?, criticite = ?, description = ?
        WHERE id = ?`,
      [asset_id, titre.trim(), type.trim(), criticite, description || null, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Vulnérabilité introuvable' });

    const [rows] = await pool.query('SELECT * FROM vulnerability WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

//Supression d'une vulnérabilité
router.delete('/:id', async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM vulnerability WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Vulnérabilité introuvable' });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
