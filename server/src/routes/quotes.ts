import { Router } from 'express';
import { cache } from '../cache.js';
import { getQuote } from '../providers.js';
import { query } from '../db.js';

const router = Router();

router.get('/latest/:ticker', async (req, res) => {
  const t = req.params.ticker.toUpperCase();
  const data = await cache(`q:${t}`, 15, async () => {
    const q = await getQuote(t);
    await query('INSERT INTO quotes (ticker, price, ts, provider) VALUES ($1,$2,$3,$4) ON CONFLICT (ticker) DO UPDATE SET price=$2, ts=$3, provider=$4', [t, q.price, q.ts, 'auto']);
    return { ticker: t, price: q.price, ts: q.ts };
  });
  res.json(data);
});

export default router;
