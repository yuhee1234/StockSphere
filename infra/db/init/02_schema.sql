-- Core tables
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS symbols (
  ticker TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  exchange TEXT,
  currency TEXT DEFAULT 'USD'
);

CREATE TABLE IF NOT EXISTS watchlists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS watchlist_items (
  watchlist_id UUID REFERENCES watchlists(id) ON DELETE CASCADE,
  ticker TEXT REFERENCES symbols(ticker) ON DELETE CASCADE,
  position INT DEFAULT 0,
  PRIMARY KEY (watchlist_id, ticker)
);

CREATE TABLE IF NOT EXISTS portfolios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS holdings (
  portfolio_id UUID REFERENCES portfolios(id) ON DELETE CASCADE,
  ticker TEXT REFERENCES symbols(ticker) ON DELETE CASCADE,
  qty NUMERIC(20,6) NOT NULL,
  avg_cost NUMERIC(20,6) NOT NULL,
  PRIMARY KEY (portfolio_id, ticker)
);

CREATE TABLE IF NOT EXISTS alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  ticker TEXT REFERENCES symbols(ticker) ON DELETE CASCADE,
  rule JSONB NOT NULL, -- e.g. {"type":"price_above","threshold":430.0}
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  last_fired_at TIMESTAMPTZ
);

-- Price cache (latest)
CREATE TABLE IF NOT EXISTS quotes (
  ticker TEXT REFERENCES symbols(ticker) ON DELETE CASCADE,
  price NUMERIC(20,6) NOT NULL,
  ts TIMESTAMPTZ NOT NULL,
  provider TEXT NOT NULL,
  PRIMARY KEY (ticker)
);
