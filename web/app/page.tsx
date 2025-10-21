'use client';
import useSWR from 'swr';

const API = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080/api';
const fetcher = (url: string) => fetch(url).then(r=>r.json());

export default function Dashboard() {
  const { data, error, isLoading } = useSWR(`${API}/quotes/latest/AAPL`, fetcher, { refreshInterval: 15000 });
  return (
    <main>
      <h2>Dashboard</h2>
      {isLoading && <p>Loading…</p>}
      {error && <p style={{color:'red'}}>Failed to load</p>}
      {data && (
        <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:16}}>
          <div style={{padding:16, border:'1px solid #eee', borderRadius:12}}>
            <div>AAPL</div>
            <div style={{fontSize:28, fontWeight:700}}>${'{'}data.price{'}'}</div>
            <div style={{opacity:0.7}}>{'{'}new Date(data.ts).toLocaleString(){'}'}</div>
          </div>
          <div style={{padding:16, border:'1px solid #eee', borderRadius:12}}>
            <div>Quick Links</div>
            <ul>
              <li><a href="/watchlist">Manage Watchlist</a></li>
              <li><a href="/alerts">Price Alerts</a></li>
            </ul>
          </div>
          <div style={{padding:16, border:'1px solid #eee', borderRadius:12}}>
            <div>Provider</div>
            <p>Using Finnhub / Alpha Vantage via API proxy.</p>
          </div>
        </div>
      )}
    </main>
  );
}
