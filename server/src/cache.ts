import Redis from 'ioredis';
let client: Redis | null = null;
export function redis() {
  if (!client && process.env.REDIS_URL) client = new Redis(process.env.REDIS_URL);
  return client;
}
export async function cache<T>(key: string, ttl: number, fn: () => Promise<T>): Promise<T> {
  const r = redis();
  if (r) {
    const hit = await r.get(key);
    if (hit) return JSON.parse(hit);
  }
  const val = await fn();
  if (r) await r.setex(key, ttl, JSON.stringify(val));
  return val;
}
