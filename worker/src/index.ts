import 'dotenv/config';
import { Queue, Worker, Job } from 'bullmq';
import fetch from 'node-fetch';

const connection = { connection: { url: process.env.REDIS_URL } as any };
const queue = new Queue('alerts', connection);

const interval = Number(process.env.ALERT_CHECK_INTERVAL_SEC || 30) * 1000;
console.log(`Alert worker running. Interval ${interval/1000}s`);

async function getLatest(ticker: string) {
  const base = process.env.NEXT_PUBLIC_API_BASE || 'http://server:3001/api';
  const res = await fetch(`${base}/quotes/latest/${encodeURIComponent(ticker)}`);
  if (!res.ok) throw new Error('quote fetch failed');
  return res.json() as Promise<{ticker:string, price:number}>;
}

new Worker('alerts', async (job: Job) => {
  const { ticker, threshold, type } = job.data as {ticker:string; threshold:number; type:'price_above'|'price_below'};
  const q = await getLatest(ticker);
  const pass = type==='price_above' ? (q.price >= threshold) : (q.price <= threshold);
  if (pass) {
    console.log(`ALERT: ${ticker} ${type} ${threshold} (now ${q.price})`);
    if (process.env.ALERT_WEBHOOK_URL) {
      fetch(process.env.ALERT_WEBHOOK_URL, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({event:'alert', data:{ticker, threshold, type, price:q.price}})});
    }
  }
}, connection);

setInterval(async () => {
  // demo jobs
  await queue.add('check', { ticker: 'AAPL', threshold: 400, type: 'price_above' }, { removeOnComplete: true, removeOnFail: true });
}, interval);
