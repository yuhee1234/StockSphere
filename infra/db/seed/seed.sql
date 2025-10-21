INSERT INTO users (email) VALUES ('demo@stocksphere.local') ON CONFLICT DO NOTHING;
INSERT INTO symbols (ticker, name, exchange) VALUES
('AAPL','Apple Inc','NASDAQ'),
('MSFT','Microsoft Corp','NASDAQ'),
('NVDA','NVIDIA Corp','NASDAQ'),
('TSLA','Tesla Inc','NASDAQ')
ON CONFLICT DO NOTHING;

WITH u AS (SELECT id FROM users WHERE email='demo@stocksphere.local')
INSERT INTO watchlists (user_id, name) SELECT id, 'Tech Watch' FROM u
ON CONFLICT DO NOTHING;

WITH wl AS (SELECT id FROM watchlists LIMIT 1)
INSERT INTO watchlist_items (watchlist_id, ticker, position) VALUES
((SELECT id FROM wl),'AAPL',1),
((SELECT id FROM wl),'MSFT',2),
((SELECT id FROM wl),'NVDA',3),
((SELECT id FROM wl),'TSLA',4)
ON CONFLICT DO NOTHING;
