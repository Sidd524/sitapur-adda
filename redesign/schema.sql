CREATE TABLE IF NOT EXISTS news (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 title TEXT NOT NULL,
 category TEXT NOT NULL DEFAULT 'सीतापुर',
 summary TEXT NOT NULL DEFAULT '',
 body TEXT NOT NULL DEFAULT '',
 image_url TEXT NOT NULL DEFAULT '',
 source_url TEXT NOT NULL DEFAULT '',
 status TEXT NOT NULL DEFAULT 'published',
 created_at TEXT NOT NULL DEFAULT (datetime('now')),
 updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_news_status_created ON news(status, created_at DESC);
CREATE TABLE IF NOT EXISTS epapers (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 title TEXT NOT NULL,
 edition_date TEXT NOT NULL DEFAULT '',
 url TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT (datetime('now'))
);