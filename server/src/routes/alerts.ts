import { Router } from 'express';
import { query } from '../db.js';

const router = Router();

router.get('/:userId', async (req, res) => {
  const { rows } = await query('SELECT * FROM alerts WHERE user_id=$1 ORDER BY created_at DESC', [req.params.userId]);
  res.json(rows);
});

router.post('/:userId', async (req, res) => {
  const { ticker, rule } = req.body; // rule: {type, threshold}
  const { rows } = await query('INSERT INTO alerts (user_id, ticker, rule) VALUES ($1,$2,$3) RETURNING id', [req.params.userId, ticker, rule]);
  res.status(201).json({ id: rows[0].id });
});

export default router;
