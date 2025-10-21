export const metadata = { title: 'StockSphere', description: 'Personal stock dashboard' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{fontFamily:'Inter, system-ui, -apple-system, Segoe UI, Roboto'}}>
        <div style={{maxWidth:1100, margin:'0 auto', padding:'24px'}}>
          <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16}}>
            <h1 style={{margin:0}}>📈 StockSphere</h1>
            <nav style={{display:'flex', gap:12}}>
              <a href="/">Dashboard</a>
              <a href="/watchlist">Watchlist</a>
              <a href="/alerts">Alerts</a>
            </nav>
          </header>
          {children}
          <footer style={{marginTop:24, opacity:0.7}}>MIT © 2025</footer>
        </div>
      </body>
    </html>
  );
}
