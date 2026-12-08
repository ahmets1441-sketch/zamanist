-- Cookieless visit counter. "ziyaretci" is sha256(daily salt + IP + user agent): it identifies a visitor within one
-- Istanbul day only and cannot be turned back into an IP. The function creates this table on first use.
CREATE TABLE IF NOT EXISTS ziyaretler (
  gun TEXT NOT NULL,          -- YYYY-MM-DD, Europe/Istanbul
  ziyaretci TEXT NOT NULL,    -- daily-salted hash, see above
  yol TEXT NOT NULL,          -- page path
  kaynak TEXT,                -- referrer host, NULL for direct or same-site
  tarih INTEGER NOT NULL      -- unix seconds
);
CREATE INDEX IF NOT EXISTS ziyaretler_gun ON ziyaretler (gun);
