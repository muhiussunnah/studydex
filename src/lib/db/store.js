import fs from 'node:fs';
import path from 'node:path';
import { cloud, liveRows, liveStamp } from './live-tables';

/**
 * Tables of the CMS. The live site keeps them in Cloudflare D1
 * (cloudflare/tables.mjs). On a developer's machine they are JSON files:
 *
 *   .cms-data/<table>.json   (or CMS_DATA_DIR)
 *
 * File reads are cached by mtime, so a read costs one stat() call. Writes go to
 * a temp file and are renamed into place, so a crash never leaves a
 * half-written table.
 */
export function dataDir() {
  return path.resolve(process.env.CMS_DATA_DIR || path.join(process.cwd(), '.cms-data'));
}

const cache = new Map();
const tableFile = (name) => path.join(dataDir(), `${name}.json`);

const files = {
  read(name, fallback) {
    const file = tableFile(name);
    let stat;
    try {
      stat = fs.statSync(file);
    } catch {
      return fallback;
    }
    const hit = cache.get(name);
    if (hit && hit.mtimeMs === stat.mtimeMs && hit.size === stat.size) return hit.rows;
    // A corrupt table must fail loudly: returning [] here would let the next
    // write replace real data with an empty list.
    const rows = JSON.parse(fs.readFileSync(file, 'utf8'));
    cache.set(name, { rows, mtimeMs: stat.mtimeMs, size: stat.size });
    return rows;
  },
  stamp(name) {
    try {
      const s = fs.statSync(tableFile(name));
      return `${s.mtimeMs}:${s.size}`;
    } catch {
      return 'none';
    }
  },
  write(name, rows) {
    fs.mkdirSync(dataDir(), { recursive: true });
    const file = tableFile(name);
    const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(rows));
    fs.renameSync(tmp, file);
    const stat = fs.statSync(file);
    cache.set(name, { rows, mtimeMs: stat.mtimeMs, size: stat.size });
  },
};
globalThis.__sdFiles = files;

/** Rows of a table, or `fallback` when it has never been written. Throws if the data is unreadable. */
export const readTable = liveRows;

/** Stamp that changes whenever the table changes (used to rebuild derived caches). */
export const tableStamp = liveStamp;

/**
 * Replace a table's rows. On Cloudflare the change is visible at once in this
 * request and saved to D1 before the response leaves (cloudflare/worker.mjs).
 */
export function writeTable(name, rows) {
  (cloud() ?? files).write(name, rows);
}
