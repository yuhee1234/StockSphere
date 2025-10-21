'use client';
import { useState } from 'react';
const API = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080/api';

export default function Alerts() {
  const [ticker, setTicker] = useState('AAPL');
  const [threshold, setThreshold] = useState(400);
  const [type, setType] = useState<'price_above'|'price_below'>('price_above');
  async function createAlert() {
    const userId = '00000000-0000-0000-0000-000000000000';
    const res = await fetch(`${API}/alerts/${userId}`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ ticker, rule: { type, threshold } })
    });
    alert(res.ok ? 'Alert created' : 'Failed');
  }
  return (
    <main>
      <h2>Alerts</h2>
      <div style={{display:'flex', gap:8, alignItems:'center'}}>
        <input value={ticker} onChange={e=>setTicker(e.target.value.toUpperCase())} placeholder="Ticker"/>
        <select value={type} onChange={e=>setType(e.target.value as any)}>
          <option value="price_above">Price Above</option>
          <option value="price_below">Price Below</option>
        </select>
        <input type="number" value={threshold} onChange={e=>setThreshold(Number(e.target.value))}/>
        <button onClick={createAlert}>Create</button>
      </div>
      <p style={{opacity:.7}}>Worker will evaluate alerts every {process.env.NEXT_PUBLIC_INTERVAL || '30'}s.</p>
    </main>
  );
}
