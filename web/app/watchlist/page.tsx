'use client';
import { useEffect, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8080/api';

export default function Watchlist() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(()=>{
    // demo pulls first user's wl
    fetch(`${API}/watchlist/00000000-0000-0000-0000-000000000000`).then(r=>r.json()).then(setItems).catch(()=>{});
  },[]);
  return (
    <main>
      <h2>Watchlist</h2>
      <pre style={{whiteSpace:'pre-wrap', background:'#fafafa', padding:12, borderRadius:8}}>{JSON.stringify(items, null, 2)}</pre>
    </main>
  );
}
