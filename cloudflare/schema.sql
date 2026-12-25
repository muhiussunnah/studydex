-- Tables of the studydex-cms D1 database (bound as DB in wrangler.jsonc).
-- One row per CMS record, stored as JSON, so the admin's tables need no migrations.
CREATE TABLE IF NOT EXISTS cms_rows (
  tbl  TEXT NOT NULL,
  pk   TEXT NOT NULL,
  pos  INTEGER NOT NULL DEFAULT 0,
  json TEXT NOT NULL,
  PRIMARY KEY (tbl, pk)
);
-- A table listed here has been written at least once. Until then the site uses
-- its built-in defaults (src/lib/cms-seed.js). The stamp grows with every change.
CREATE TABLE IF NOT EXISTS cms_tables (
  tbl   TEXT PRIMARY KEY,
  stamp INTEGER NOT NULL
);
