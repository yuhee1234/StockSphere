import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { query } from './db.js';
import quotes from './routes/quotes.js';
import watchlist from './routes/watchlist.js';
import alerts from './routes/alerts.js';

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  const { rows } = await query('SELECT 1');
  res.json({ ok: true, db: rows[0]['?column?'] === 1 });
});

app.use('/api/quotes', quotes);
app.use('/api/watchlist', watchlist);
app.use('/api/alerts', alerts);

const port = Number(process.env.PORT || 3001);
app.listen(port, () => console.log(`API listening on :${port}`));
