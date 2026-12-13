CREATE TABLE IF NOT EXISTS news (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 title TEXT NOT NULL,
 category TEXT NOT NULL DEFAULT 'सीतापुर',
 summary TEXT NOT NULL DEFAULT '',
 body TEXT NOT NULL DEFAULT '',
 image_key TEXT,
 image_url TEXT,
 source_url TEXT,
 status TEXT NOT NULL DEFAULT 'published' CHECK(status IN ('draft','published')),
 created_at TEXT NOT NULL DEFAULT (datetime('now')),
 updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_news_status_date ON news(status,created_at DESC);
CREATE TABLE IF NOT EXISTS epapers (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 title TEXT NOT NULL,
 edition_date TEXT NOT NULL,
 object_key TEXT NOT NULL,
 file_name TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_epapers_date ON epapers(edition_date DESC);