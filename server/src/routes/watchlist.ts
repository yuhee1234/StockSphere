import { Router } from 'express';
import { query } from '../db.js';

const router = Router();

router.get('/:userId', async (req, res) => {
  const { rows } = await query(`
    SELECT w.id, w.name, json_agg(s.ticker ORDER BY wi.position) items
    FROM watchlists w
    JOIN watchlist_items wi ON wi.watchlist_id=w.id
    JOIN symbols s ON s.ticker=wi.ticker
    WHERE w.user_id=$1
    GROUP BY w.id
  `, [req.params.userId]);
  res.json(rows);
});

router.post('/:userId', async (req, res) => {
  const { name, tickers } = req.body;
  const u = req.params.userId;
  const { rows } = await query('INSERT INTO watchlists (user_id, name) VALUES ($1,$2) RETURNING id', [u, name]);
  const wid = rows[0].id;
  let pos = 0;
  for (const t of tickers || []) {
    await query('INSERT INTO watchlist_items (watchlist_id, ticker, position) VALUES ($1,$2,$3)', [wid, t, pos++]);
  }
  res.status(201).json({ id: wid });
});

export default router;
