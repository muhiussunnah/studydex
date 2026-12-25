import { loadRows, newRow, saveRows, tableDef, uniqueViolation } from './tables';

/**
 * The subset of the supabase-js API this codebase uses, running over the
 * JSON tables in store.js instead of a database server:
 *
 *   const { data, error, count } = await db
 *     .from('blog_posts')
 *     .select('id, title', { count: 'exact' })
 *     .eq('status', 'published')
 *     .order('published_at', { ascending: false })
 *     .range(0, 24);
 *
 * Supported: select (columns, count 'exact', head), insert, update, upsert
 * (onConflict, ignoreDuplicates), delete, returning via .select(); filters eq,
 * neq, gt, gte, lt, lte, like, ilike, is, in, or (PostgREST filter syntax incl.
 * nested and()/or()); order, range, limit, single, maybeSingle.
 */

const DATE_LIKE = /^\d{4}-\d{2}-\d{2}/;

/** Comparable form: numbers stay numbers, timestamps become epoch ms, Dates too. */
function comparable(v) {
  if (v instanceof Date) return v.getTime();
  if (typeof v === 'string' && DATE_LIKE.test(v)) {
    const t = Date.parse(v);
    if (!Number.isNaN(t)) return t;
  }
  return v;
}

function compare(a, b) {
  const x = comparable(a);
  const y = comparable(b);
  if (typeof x === 'number' && typeof y === 'string' && y !== '' && !Number.isNaN(Number(y))) return x - Number(y);
  if (typeof y === 'number' && typeof x === 'string' && x !== '' && !Number.isNaN(Number(x))) return Number(x) - y;
  if (x < y) return -1;
  if (x > y) return 1;
  return 0;
}

function likeRegex(pattern, flags) {
  const escaped = String(pattern)
    .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
    .replace(/%/g, '.*')
    .replace(/_/g, '.');
  return new RegExp(`^${escaped}$`, flags);
}

const OPS = {
  eq: (a, b) => a != null && compare(a, b) === 0,
  neq: (a, b) => a != null && compare(a, b) !== 0,
  gt: (a, b) => a != null && compare(a, b) > 0,
  gte: (a, b) => a != null && compare(a, b) >= 0,
  lt: (a, b) => a != null && compare(a, b) < 0,
  lte: (a, b) => a != null && compare(a, b) <= 0,
  like: (a, b) => a != null && likeRegex(b, 's').test(String(a)),
  ilike: (a, b) => a != null && likeRegex(b, 'is').test(String(a)),
};

/* PostgREST or()/and() filter-string parser */

function splitTopLevel(s) {
  const parts = [];
  let depth = 0;
  let quoted = false;
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '"' && s[i - 1] !== '\\') quoted = !quoted;
    else if (!quoted && ch === '(') depth++;
    else if (!quoted && ch === ')') depth--;
    if (ch === ',' && depth === 0 && !quoted) {
      parts.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur);
  return parts.map((p) => p.trim()).filter(Boolean);
}

function unquote(v) {
  const t = v.trim();
  return t.length >= 2 && t.startsWith('"') && t.endsWith('"') ? t.slice(1, -1).replace(/\\"/g, '"') : t;
}

function parseCondition(cond) {
  const group = cond.match(/^(not\.)?(and|or)\((.*)\)$/s);
  if (group) {
    const inner = splitTopLevel(group[3]).map(parseCondition);
    const test = group[2] === 'and' ? (row) => inner.every((f) => f(row)) : (row) => inner.some((f) => f(row));
    return group[1] ? (row) => !test(row) : test;
  }

  const m = cond.match(/^([A-Za-z_][A-Za-z0-9_]*)\.(not\.)?(eq|neq|gt|gte|lt|lte|like|ilike|is|in)\.(.*)$/s);
  if (!m) throw new Error(`Unsupported filter: ${cond}`);
  const [, col, not, op, rawValue] = m;
  let test;
  if (op === 'is') {
    const v = rawValue.trim().toLowerCase();
    if (v === 'null') test = (row) => row[col] == null;
    else if (v === 'true') test = (row) => row[col] === true;
    else if (v === 'false') test = (row) => row[col] === false;
    else throw new Error(`Unsupported is value: ${rawValue}`);
  } else if (op === 'in') {
    const values = splitTopLevel(rawValue.trim().replace(/^\(/, '').replace(/\)$/, '')).map(unquote);
    test = (row) => values.some((v) => OPS.eq(row[col], v));
  } else {
    let value = unquote(rawValue);
    if (op === 'like' || op === 'ilike') value = value.replace(/\*/g, '%');
    test = (row) => OPS[op](row[col], value);
  }
  return not ? (row) => !test(row) : test;
}

/* Builder */

function project(row, columns) {
  const raw = (columns ?? '*').trim();
  if (raw === '' || raw === '*') return row;
  const out = {};
  for (const c of raw.split(',').map((x) => x.trim()).filter(Boolean)) {
    if (c === '*') return row;
    out[c] = row[c] ?? null;
  }
  return out;
}

class QueryBuilder {
  constructor(table) {
    this.table = table;
    this.op = 'select';
    this.columns = '*';
    this.countMode = null;
    this.head = false;
    this.filters = [];
    this.orders = [];
    this.limitN = null;
    this.offsetN = 0;
    this.returning = null;
    this.values = null;
    this.onConflict = null;
    this.ignoreDuplicates = false;
    this.resultMode = 'many';
  }

  select(columns = '*', opts = {}) {
    if (this.op === 'select') {
      this.columns = columns;
      this.countMode = opts.count || null;
      this.head = !!opts.head;
    } else {
      this.returning = columns || '*';
    }
    return this;
  }

  insert(values) {
    this.op = 'insert';
    this.values = values;
    return this;
  }

  upsert(values, opts = {}) {
    this.op = 'upsert';
    this.values = values;
    this.onConflict = opts.onConflict || tableDef(this.table).pk;
    this.ignoreDuplicates = !!opts.ignoreDuplicates;
    return this;
  }

  update(values) {
    this.op = 'update';
    this.values = values;
    return this;
  }

  delete() {
    this.op = 'delete';
    return this;
  }

  _cmp(col, op, value) {
    this.filters.push((row) => OPS[op](row[col], value));
    return this;
  }

  eq(col, v) { return v === null ? this.is(col, null) : this._cmp(col, 'eq', v); }
  neq(col, v) { return this._cmp(col, 'neq', v); }
  gt(col, v) { return this._cmp(col, 'gt', v); }
  gte(col, v) { return this._cmp(col, 'gte', v); }
  lt(col, v) { return this._cmp(col, 'lt', v); }
  lte(col, v) { return this._cmp(col, 'lte', v); }
  like(col, v) { return this._cmp(col, 'like', v); }
  ilike(col, v) { return this._cmp(col, 'ilike', v); }

  is(col, v) {
    if (v === null) this.filters.push((row) => row[col] == null);
    else if (v === true || v === false) this.filters.push((row) => row[col] === v);
    else throw new Error(`Unsupported is() value: ${v}`);
    return this;
  }

  in(col, values) {
    const list = Array.isArray(values) ? values : [];
    this.filters.push((row) => list.some((v) => OPS.eq(row[col], v)));
    return this;
  }

  or(filterString) {
    const parts = splitTopLevel(filterString).map(parseCondition);
    if (parts.length) this.filters.push((row) => parts.some((f) => f(row)));
    return this;
  }

  order(col, opts = {}) {
    const ascending = opts.ascending !== false;
    // Same as PostgreSQL: NULLS LAST ascending, NULLS FIRST descending.
    const nullsFirst = opts.nullsFirst ?? !ascending;
    this.orders.push({ col, ascending, nullsFirst });
    return this;
  }

  limit(n) {
    this.limitN = Number(n);
    return this;
  }

  range(from, to) {
    this.offsetN = Number(from);
    this.limitN = Number(to) - Number(from) + 1;
    return this;
  }

  single() {
    this.resultMode = 'single';
    return this;
  }

  maybeSingle() {
    this.resultMode = 'maybe';
    return this;
  }

  _match(row) {
    return this.filters.every((f) => f(row));
  }

  _sort(rows) {
    if (!this.orders.length) return rows;
    return [...rows].sort((a, b) => {
      for (const { col, ascending, nullsFirst } of this.orders) {
        const x = a[col];
        const y = b[col];
        if (x == null && y == null) continue;
        if (x == null) return nullsFirst ? -1 : 1;
        if (y == null) return nullsFirst ? 1 : -1;
        const c = compare(x, y);
        if (c !== 0) return ascending ? c : -c;
      }
      return 0;
    });
  }

  _result(rows, count) {
    const returnsRows = this.op === 'select' || !!this.returning;
    if (!returnsRows) return { data: null, error: null, count, status: this.op === 'insert' ? 201 : 204 };
    const cols = this.op === 'select' ? this.columns : this.returning;
    const out = rows.map((r) => project(r, cols));
    if (this.resultMode === 'single') {
      if (out.length !== 1) {
        return {
          data: null,
          error: { message: `JSON object requested, multiple (or no) rows returned (${out.length})`, code: 'PGRST116' },
          count,
          status: 406,
        };
      }
      return { data: out[0], error: null, count, status: 200 };
    }
    if (this.resultMode === 'maybe') {
      if (out.length > 1) {
        return { data: null, error: { message: 'Multiple rows returned', code: 'PGRST116' }, count, status: 406 };
      }
      return { data: out[0] ?? null, error: null, count, status: 200 };
    }
    return { data: out, error: null, count, status: 200 };
  }

  _select() {
    const matched = loadRows(this.table).filter((r) => this._match(r));
    const count = this.countMode ? matched.length : null;
    if (this.head) return { data: null, error: null, count: matched.length, status: 200 };
    const sorted = this._sort(matched);
    const end = this.limitN != null ? this.offsetN + Math.max(0, this.limitN) : undefined;
    return this._result(sorted.slice(this.offsetN, end), count);
  }

  _rows() {
    const rows = Array.isArray(this.values) ? this.values : [this.values];
    return rows.filter((r) => r && typeof r === 'object');
  }

  _duplicate() {
    return {
      data: null,
      error: { message: 'duplicate key value violates unique constraint', code: '23505' },
      count: null,
      status: 409,
    };
  }

  _insert() {
    const rows = [...loadRows(this.table)];
    const created = [];
    for (const values of this._rows()) {
      const row = newRow(this.table, values, rows);
      if (uniqueViolation(this.table, row, rows)) return this._duplicate();
      rows.push(row);
      created.push(row);
    }
    if (!created.length) throw new Error('No rows to insert');
    saveRows(this.table, rows);
    return this._result(created, null);
  }

  _upsert() {
    const rows = [...loadRows(this.table)];
    const conflict = this.onConflict.split(',').map((c) => c.trim());
    const touched = [];
    const stamp = new Date().toISOString();
    for (const values of this._rows()) {
      const at = rows.findIndex((r) => conflict.every((c) => compare(r[c], values[c]) === 0));
      if (at === -1) {
        const row = newRow(this.table, values, rows);
        rows.push(row);
        touched.push(row);
      } else if (!this.ignoreDuplicates) {
        const clean = Object.fromEntries(Object.entries(values).filter(([, v]) => v !== undefined));
        rows[at] = { ...rows[at], ...clean, updated_at: stamp };
        touched.push(rows[at]);
      }
    }
    saveRows(this.table, rows);
    return this._result(touched, null);
  }

  _update() {
    const entries = Object.entries(this.values || {}).filter(([, v]) => v !== undefined);
    if (!entries.length) throw new Error('No columns to update');
    if (!this.filters.length) throw new Error('Refusing to update without a filter');
    const rows = [...loadRows(this.table)];
    const { pk } = tableDef(this.table);
    const stamp = new Date().toISOString();
    const updated = [];
    for (let i = 0; i < rows.length; i++) {
      if (!this._match(rows[i])) continue;
      const next = { ...rows[i], ...Object.fromEntries(entries), updated_at: stamp };
      if (uniqueViolation(this.table, next, rows, rows[i][pk])) return this._duplicate();
      rows[i] = next;
      updated.push(next);
    }
    if (updated.length) saveRows(this.table, rows);
    return this._result(updated, null);
  }

  _delete() {
    if (!this.filters.length) throw new Error('Refusing to delete without a filter');
    const rows = loadRows(this.table);
    const removed = rows.filter((r) => this._match(r));
    if (removed.length) saveRows(this.table, rows.filter((r) => !this._match(r)));
    return this._result(removed, null);
  }

  _execute() {
    try {
      if (this.op === 'select') return this._select();
      if (this.op === 'insert') return this._insert();
      if (this.op === 'upsert') return this._upsert();
      if (this.op === 'update') return this._update();
      if (this.op === 'delete') return this._delete();
      throw new Error(`Unknown operation ${this.op}`);
    } catch (err) {
      return { data: null, error: { message: err?.message || String(err), code: err?.code }, count: null, status: 500 };
    }
  }

  then(resolve, reject) {
    if (!this._promise) this._promise = Promise.resolve().then(() => this._execute());
    return this._promise.then(resolve, reject);
  }
}

export function createQueryClient(storage, rpc) {
  return { from: (table) => new QueryBuilder(table), rpc, storage };
}

// Exported for unit tests.
export const __test = { splitTopLevel, parseCondition, compare };
