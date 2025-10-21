import fetch from 'node-fetch';

export async function quoteFromFinnhub(ticker: string) {
  const key = process.env.FINNHUB_API_KEY;
  if (!key) throw new Error('FINNHUB_API_KEY missing');
  const url = `https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(ticker)}&token=${key}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('finnhub failed');
  const j = await res.json();
  // Finnhub returns { c: current, ... }
  return { price: j.c, ts: new Date() };
}

export async function quoteFromAlphaVantage(ticker: string) {
  const key = process.env.ALPHAVANTAGE_API_KEY;
  if (!key) throw new Error('ALPHAVANTAGE_API_KEY missing');
  const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${encodeURIComponent(ticker)}&apikey=${key}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('alphavantage failed');
  const j = await res.json();
  const p = Number(j['Global Quote']?.['05. price']);
  return { price: p, ts: new Date() };
}

export async function getQuote(ticker: string) {
  try { return await quoteFromFinnhub(ticker); }
  catch { return await quoteFromAlphaVantage(ticker); }
}
