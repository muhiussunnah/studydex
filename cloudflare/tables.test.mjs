// @vitest-environment node
import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';
import { CloudTables, PUBLIC_TABLES } from './tables.mjs';

// Vite does not know this built-in module yet.
const { DatabaseSync } = process.getBuiltinModule('node:sqlite');

/** The part of the D1 API that tables.mjs uses, on SQLite in memory. */
function fakeD1() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(readFileSync('cloudflare/schema.sql', 'utf8'));
  const statement = (sql, args = []) => ({
    bind: (...next) => statement(sql, next),
    all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
    run: async () => sqlite.prepare(sql).run(...args),
  });
  return {
    fail: false,
    prepare: (sql) => statement(sql),
    async batch(list) {
      if (this.fail) throw new Error('D1 is down');
      sqlite.exec('BEGIN');
      const out = [];
      for (const s of list) out.push(await s.all());
      sqlite.exec('COMMIT');
      return out;
    },
  };
}

let env;
/** A second isolate looking at the same database. */
const isolate = async () => {
  const t = new CloudTables(env);
  await t.refreshAll();
  return t;
};
beforeEach(() => {
  env = { DB: fakeD1() };
});

describe('CloudTables', () => {
  it('uses the fallback until a table is written, then the saved rows in order', async () => {
    const a = await isolate();
    expect(a.read('menu_items', ['seed'])).toEqual(['seed']);
    expect(a.stamp('menu_items')).toBe('none');
    a.write('menu_items', [{ id: 'z' }, { id: 'b' }]);
    expect(a.read('menu_items')).toEqual([{ id: 'z' }, { id: 'b' }]);
    await a.flush();
    expect((await isolate()).read('menu_items')).toEqual([{ id: 'z' }, { id: 'b' }]);
  });

  it('keeps an emptied table empty instead of going back to the defaults', async () => {
    const a = await isolate();
    a.write('site_scripts', [{ id: '1' }]);
    a.write('site_scripts', []);
    await a.flush();
    expect((await isolate()).read('site_scripts', ['seed'])).toEqual([]);
  });

  it('saves only changed rows, so edits in two isolates both survive', async () => {
    const a = await isolate();
    a.write('site_settings', [{ key: 'x', value: 1 }, { key: 'y', value: 1 }]);
    await a.flush();
    const b = await isolate();
    const c = await isolate();
    b.write('site_settings', b.read('site_settings').map((r) => (r.key === 'x' ? { ...r, value: 2 } : r)));
    c.write('site_settings', c.read('site_settings').map((r) => (r.key === 'y' ? { ...r, value: 3 } : r)));
    await b.flush();
    await c.flush();
    expect((await isolate()).read('site_settings')).toEqual([{ key: 'x', value: 2 }, { key: 'y', value: 3 }]);
  });

  it('changes the stamp on every write and sees changes from elsewhere', async () => {
    const a = await isolate();
    a.write('redirects', [{ id: 1 }]);
    const first = a.stamp('redirects');
    a.write('redirects', [{ id: 1 }, { id: 2 }]);
    expect(a.stamp('redirects')).not.toBe(first);
    await a.flush();
    const b = await isolate();
    const before = b.stamp('redirects');
    a.write('redirects', [{ id: 2 }]);
    await a.flush();
    await b.refresh(PUBLIC_TABLES, 60_000);
    expect(b.stamp('redirects')).toBe(before); // still fresh enough
    await b.refresh(PUBLIC_TABLES);
    expect(b.read('redirects')).toEqual([{ id: 2 }]);
  });

  it('refuses to read or overwrite a table it has not loaded', async () => {
    const a = await isolate();
    a.write('contact_messages', [{ id: 1 }]);
    await a.flush();
    const b = new CloudTables(env);
    await b.refresh(PUBLIC_TABLES);
    expect(() => b.read('contact_messages', [])).toThrow(/not loaded/);
    expect(() => b.write('contact_messages', [])).toThrow(/not loaded/);
  });

  it('drops a change that could not be saved', async () => {
    const a = await isolate();
    a.write('redirects', [{ id: 1 }]);
    await a.flush();
    await a.refreshAll();
    a.write('redirects', []);
    env.DB.fail = true;
    await expect(a.flush()).rejects.toThrow('D1 is down');
    env.DB.fail = false;
    await a.refreshAll();
    expect(a.read('redirects')).toEqual([{ id: 1 }]);
  });

  it('counts views, 404s and redirect hits inside the database', async () => {
    const a = await isolate();
    expect(await a.countView('/x')).toBe(1);
    expect(await (await isolate()).countView('/x')).toBe(2);
    a.write('redirects', [{ id: 7, hits: 1 }]);
    await a.flush();
    for (const referrer of ['https://r.example', null])
      await a.saveCounters({ hits: new Map([[7, 2]]), notFound: new Map([['/gone', { hits: 3, referrer }]]) });
    const b = await isolate();
    expect(b.read('page_views')).toMatchObject([{ slug: '/x', views: 2 }]);
    expect(b.read('redirects')).toMatchObject([{ id: 7, hits: 5 }]);
    expect(b.read('not_found_log')).toMatchObject([{ path: '/gone', hits: 6, referrer: 'https://r.example' }]);
    await b.trimNotFoundLog();
    expect((await isolate()).read('not_found_log')).toHaveLength(1);
  });
});
