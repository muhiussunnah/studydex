'use client';
/**
 * /admin/redirects — Redirect Manager. Rules apply at once on the whole
 * site (src/proxy.js), no deploy needed. Tabs: redirects, 404 log,
 * test a URL, CSV import / export.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Signpost, Plus, Pencil, Trash2, X, Search, ArrowUp, ArrowDown, AlertTriangle, CheckCircle2,
  FlaskConical, Upload, Download, FileWarning, CornerDownRight, RefreshCw, EyeOff,
} from 'lucide-react';
import {
  PageHeader, Card, Button, Field, Input, Textarea, Select, Toggle, Badge, Notice, EmptyState, LoadingBlock,
} from '@/components/admin/ui';
import { useModal } from '@/components/admin/AdminModal';
import { cn } from '@/lib/utils';

const API = '/api/admin/redirects';
const EMPTY_RULE = { source: '', destination: '', type: 301, match_type: 'exact', keep_query: true, note: '', active: true };
const TYPE_TONE = { 301: 'green', 302: 'blue', 410: 'red' };
const TYPE_LABEL = { 301: '301 permanent', 302: '302 temporary', 410: '410 gone' };

const fmt = (n) => Number(n || 0).toLocaleString('en-US');

function dateShort(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function timeAgo(iso) {
  if (!iso) return 'never';
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return days < 60 ? `${days}d ago` : dateShort(iso);
}

const shownSource = (r) => (r.match_type === 'prefix' ? `${r.source}/*` : r.source);

async function call(body) {
  const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

/** Minimal CSV parser (quotes, commas, CRLF). */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',' || c === ';') {
      row.push(cell);
      cell = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      if (row.some((v) => v.trim() !== '')) rows.push(row);
      row = [];
      cell = '';
    } else cell += c;
  }
  row.push(cell);
  if (row.some((v) => v.trim() !== '')) rows.push(row);
  return rows;
}

/** CSV rows → [{ line, source, destination, type, match_type, keep_query, active, note }]. */
function csvToRules(text) {
  const rows = parseCsv(text);
  if (!rows.length) return [];
  const header = rows[0].map((h) => h.trim().toLowerCase());
  const hasHeader = header.includes('source');
  const col = (name, fallback) => (hasHeader ? header.indexOf(name) : fallback);
  const idx = {
    source: col('source', 0),
    destination: col('destination', 1),
    type: col('type', 2),
    match_type: col('match_type', -1),
    keep_query: col('keep_query', -1),
    active: col('active', -1),
    note: col('note', -1),
  };
  return rows.slice(hasHeader ? 1 : 0).map((r, i) => {
    const get = (k) => (idx[k] >= 0 ? (r[idx[k]] ?? '').trim() : undefined);
    const source = get('source') || '';
    return {
      line: i + (hasHeader ? 2 : 1),
      source,
      destination: get('destination') || '',
      type: Number(get('type')) || 301,
      match_type: get('match_type') || (source.endsWith('*') ? 'prefix' : source.startsWith('^') ? 'regex' : 'exact'),
      keep_query: get('keep_query'),
      active: get('active'),
      note: get('note'),
    };
  });
}

// ── page ─────────────────────────────────────────────────────────────

export default function RedirectsPage() {
  const { showConfirm } = useModal();
  const [tab, setTab] = useState('rules');
  const [rules, setRules] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [form, setForm] = useState(null); // rule being added / edited

  const loadRules = useCallback(async () => {
    try {
      const res = await fetch(API, { cache: 'no-store' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
      setRules(data.redirects || []);
      setLoadError('');
    } catch (err) {
      setLoadError(err.message);
    }
  }, []);

  useEffect(() => {
    loadRules();
  }, [loadRules]);

  const openForm = (rule) => setForm({ ...EMPTY_RULE, ...(rule || {}), note: rule?.note || '', source: rule ? shownSource(rule) : '' });

  async function toggle(rule) {
    const { ok, data } = await call({ action: 'toggle', id: rule.id, active: !rule.active });
    if (!ok) return toast.error(data.error || 'Could not change the redirect');
    setRules((list) => list.map((r) => (r.id === rule.id ? data.redirect : r)));
    toast.success(data.redirect.active ? 'Redirect switched on' : 'Redirect switched off');
  }

  async function remove(rule) {
    const yes = await showConfirm('Delete redirect', `${shownSource(rule)} will stop redirecting. This cannot be undone.`, 'danger');
    if (!yes) return;
    const { ok, data } = await call({ action: 'delete', id: rule.id });
    if (!ok) return toast.error(data.error || 'Could not delete');
    setRules((list) => list.filter((r) => r.id !== rule.id));
    toast.success('Redirect deleted');
  }

  const TABS = [
    { value: 'rules', label: 'Redirects', count: rules?.length },
    { value: '404', label: '404 log' },
    { value: 'test', label: 'Test URL' },
    { value: 'csv', label: 'Import / export' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        icon={Signpost}
        title="Redirects"
        description="Send old or broken URLs to the right page. Changes are live on studydex.io at once, no deploy needed."
        actions={
          <Button variant="accent" icon={Plus} onClick={() => openForm(null)}>
            Add redirect
          </Button>
        }
      />

      <div role="tablist" className="inline-flex flex-wrap gap-1 rounded-2xl border border-ink-100 bg-white p-1">
        {TABS.map((t) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={tab === t.value}
            onClick={() => setTab(t.value)}
            className={cn(
              'inline-flex items-center gap-2 h-9 px-4 rounded-xl text-[13px] font-semibold transition-colors',
              tab === t.value ? 'bg-primary text-white shadow-pink' : 'text-ink-500 hover:text-ink-900 hover:bg-ink-50'
            )}
          >
            {t.label}
            {t.count != null && (
              <span className={cn('rounded-full px-1.5 text-[11px]', tab === t.value ? 'bg-white/25' : 'bg-ink-50 text-ink-500')}>{t.count}</span>
            )}
          </button>
        ))}
      </div>

      {loadError && <Notice tone="error" title="Could not load redirects">{loadError}</Notice>}

      {tab === 'rules' &&
        (rules === null && !loadError ? (
          <LoadingBlock className="py-16" />
        ) : (
          <RulesTable rules={rules || []} onEdit={openForm} onToggle={toggle} onDelete={remove} onAdd={() => openForm(null)} />
        ))}
      {tab === '404' && <NotFoundLog onCreate={(path) => openForm({ ...EMPTY_RULE, source: path })} />}
      {tab === 'test' && <TestPanel />}
      {tab === 'csv' && <CsvPanel onImported={loadRules} />}

      {form && (
        <RuleForm
          initial={form}
          onClose={() => setForm(null)}
          onSaved={(saved) => {
            setRules((list) => {
              const rest = (list || []).filter((r) => r.id !== saved.id);
              return [saved, ...rest];
            });
            setForm(null);
          }}
        />
      )}
    </div>
  );
}

// ── redirects table ──────────────────────────────────────────────────

const COLUMNS = [
  { key: 'source', label: 'Source' },
  { key: 'destination', label: 'Destination' },
  { key: 'type', label: 'Type' },
  { key: 'hits', label: 'Hits', align: 'right' },
  { key: 'last_hit_at', label: 'Last hit' },
  { key: 'active', label: 'Status' },
  { key: 'created_at', label: 'Created' },
];

function RulesTable({ rules, onEdit, onToggle, onDelete, onAdd }) {
  const [q, setQ] = useState('');
  const [sort, setSort] = useState({ key: 'created_at', dir: 'desc' });

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = needle
      ? rules.filter((r) => [r.source, r.destination, r.note, String(r.type)].some((v) => String(v || '').toLowerCase().includes(needle)))
      : rules;
    const val = (r) => {
      const v = r[sort.key];
      if (sort.key === 'hits' || sort.key === 'type') return Number(v || 0);
      if (sort.key === 'active') return v ? 1 : 0;
      return String(v || '');
    };
    return [...filtered].sort((a, b) => {
      const x = val(a);
      const y = val(b);
      const c = x < y ? -1 : x > y ? 1 : 0;
      return sort.dir === 'asc' ? c : -c;
    });
  }, [rules, q, sort]);

  const sortBy = (key) => setSort((s) => ({ key, dir: s.key === key && s.dir === 'desc' ? 'asc' : 'desc' }));

  if (!rules.length) {
    return (
      <Card>
        <EmptyState
          icon={Signpost}
          title="No redirects yet"
          text="Add one, or create them straight from the 404 log."
          action={<Button variant="accent" icon={Plus} onClick={onAdd}>Add redirect</Button>}
        />
      </Card>
    );
  }

  return (
    <Card bodyClassName="p-0">
      <div className="p-4 border-b border-ink-50">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-300" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search source, destination or note…" className="pl-9" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-ink-100 text-[11px] font-bold uppercase tracking-wide text-ink-300">
              {COLUMNS.map((c) => (
                <th key={c.key} className={cn('px-4 py-3 whitespace-nowrap', c.align === 'right' ? 'text-right' : 'text-left')}>
                  <button type="button" onClick={() => sortBy(c.key)} className="inline-flex items-center gap-1 hover:text-ink-700">
                    {c.label}
                    {sort.key === c.key && (sort.dir === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
                  </button>
                </th>
              ))}
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className={cn('border-b border-ink-50 last:border-0 align-top', !r.active && 'opacity-55')}>
                <td className="px-4 py-3 max-w-[260px]">
                  <p className="font-semibold text-ink-900 break-all">{shownSource(r)}</p>
                  <p className="text-[11px] text-ink-300">
                    {r.match_type}
                    {!r.keep_query && ' · drops query string'}
                  </p>
                  {r.note && <p className="mt-0.5 text-[11px] text-ink-500 line-clamp-2">{r.note}</p>}
                </td>
                <td className="px-4 py-3 max-w-[240px] text-ink-700 break-all">
                  {r.type === 410 ? <span className="text-ink-300">—</span> : (
                    <span className="inline-flex items-start gap-1"><CornerDownRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-ink-300" />{r.destination}</span>
                  )}
                </td>
                <td className="px-4 py-3 whitespace-nowrap"><Badge tone={TYPE_TONE[r.type]}>{TYPE_LABEL[r.type]}</Badge></td>
                <td className="px-4 py-3 text-right font-bold text-ink-900">{fmt(r.hits)}</td>
                <td className="px-4 py-3 whitespace-nowrap text-ink-500">{timeAgo(r.last_hit_at)}</td>
                <td className="px-4 py-3"><Toggle checked={r.active} onChange={() => onToggle(r)} label={r.active ? 'On' : 'Off'} /></td>
                <td className="px-4 py-3 whitespace-nowrap text-ink-500">{dateShort(r.created_at)}</td>
                <td className="px-4 py-3 whitespace-nowrap text-right">
                  <button type="button" onClick={() => onEdit(r)} className="p-1.5 rounded-lg text-ink-500 hover:bg-ink-50 hover:text-ink-900" aria-label="Edit" title="Edit">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => onDelete(r)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50" aria-label="Delete" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="px-5 py-10 text-center text-sm text-ink-300">No redirect matches “{q}”.</p>}
      </div>
    </Card>
  );
}

// ── add / edit form ──────────────────────────────────────────────────

function RuleForm({ initial, onClose, onSaved }) {
  const [v, setV] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [warnings, setWarnings] = useState([]);
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e?.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e }));
  const isGone = Number(v.type) === 410;

  async function save(confirm = false, override = {}) {
    setSaving(true);
    setError('');
    const rule = { ...v, ...override, type: Number(override.type ?? v.type) };
    const { ok, status, data } = await call({ action: 'save', rule, confirm });
    setSaving(false);
    if (status === 409 && data.warnings) {
      setWarnings(data.warnings);
      return;
    }
    if (!ok) {
      setError(data.error || 'Could not save');
      setWarnings([]);
      return;
    }
    toast.success(initial.id ? 'Redirect updated' : 'Redirect added');
    onSaved(data.redirect);
  }

  const chain = warnings.find((w) => w.code === 'chain' && w.finalDestination);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="redirect-form-title"
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
          <h2 id="redirect-form-title" className="text-[16px] font-bold text-ink-900">{initial.id ? 'Edit redirect' : 'Add redirect'}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-ink-300 hover:bg-ink-50 hover:text-ink-900">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Redirect type">
              <Select value={v.type} onChange={(e) => { set('type')(e); setWarnings([]); }}>
                <option value={301}>301 — moved permanently (default)</option>
                <option value={302}>302 — temporary</option>
                <option value={410}>410 — gone for good (no destination)</option>
              </Select>
            </Field>
            <Field label="Match type">
              <Select value={v.match_type} onChange={(e) => { set('match_type')(e); setWarnings([]); }}>
                <option value="exact">Exact path (default)</option>
                <option value="prefix">Prefix — the path and everything below</option>
                <option value="regex">Regex (advanced)</option>
              </Select>
            </Field>
          </div>

          <Field
            label="Source"
            hint={
              v.match_type === 'prefix'
                ? 'e.g. /author/* — matches /author and every URL under it.'
                : v.match_type === 'regex'
                  ? 'JavaScript regex on the path, case-insensitive, e.g. ^/old-(.*)$ — use $1 in the destination.'
                  : 'e.g. /home — also matches /home/ and /Home.'
            }
          >
            <Input value={v.source} onChange={(e) => { set('source')(e); setWarnings([]); }} placeholder={v.match_type === 'regex' ? '^/old-article' : '/old-page'} />
          </Field>

          {!isGone && (
            <Field label="Destination" hint="A path on studydex.io (/study-guides) or a full URL to another site.">
              <Input value={v.destination} onChange={(e) => { set('destination')(e); setWarnings([]); }} placeholder="/study-guides" />
            </Field>
          )}

          <div className="flex flex-wrap gap-6">
            {!isGone && <Toggle checked={v.keep_query} onChange={(x) => setV((s) => ({ ...s, keep_query: x }))} label="Keep query string (UTM tags)" />}
            <Toggle checked={v.active} onChange={(x) => setV((s) => ({ ...s, active: x }))} label="Active" />
          </div>

          <Field label="Note (optional)">
            <Textarea rows={2} className="min-h-0" value={v.note || ''} onChange={set('note')} placeholder="Why this redirect exists" />
          </Field>

          {error && <Notice tone="error" title="Cannot save">{error}</Notice>}

          {warnings.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 space-y-2">
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-amber-800"><AlertTriangle className="w-4 h-4" /> Please check before saving</p>
              <ul className="list-disc pl-5 space-y-1 text-[13px] text-amber-900">
                {warnings.map((w, i) => <li key={i}>{w.message}</li>)}
              </ul>
              <div className="flex flex-wrap gap-2 pt-1">
                {chain && (
                  <Button size="sm" variant="primary" loading={saving} onClick={() => { setV((s) => ({ ...s, destination: chain.finalDestination })); save(false, { destination: chain.finalDestination }); }}>
                    Point straight to {chain.finalDestination}
                  </Button>
                )}
                <Button size="sm" variant="secondary" loading={saving} onClick={() => save(true)}>Save anyway</Button>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2 border-t border-ink-100 px-5 py-4">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button variant="accent" loading={saving} onClick={() => save(false)} icon={CheckCircle2}>
            {initial.id ? 'Save changes' : 'Add redirect'}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── 404 log ──────────────────────────────────────────────────────────

function NotFoundLog({ onCreate }) {
  const { showConfirm } = useModal();
  const [rows, setRows] = useState(null);
  const [ignored, setIgnored] = useState([]);
  const [error, setError] = useState('');
  const [hideCovered, setHideCovered] = useState(true);
  const [newPattern, setNewPattern] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await fetch(`${API}?view=404`, { cache: 'no-store' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
      setRows(data.rows || []);
      setIgnored(data.ignored || []);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function remove(path) {
    const { ok } = await call({ action: 'delete-404', path });
    if (ok) setRows((list) => list.filter((r) => r.path !== path));
  }

  async function ignore(pattern) {
    const { ok, data } = await call({ action: 'ignore-404', pattern });
    if (!ok) return toast.error(data.error || 'Could not ignore');
    const removed = new Set(data.removed || []);
    setRows((list) => list.filter((r) => !removed.has(r.path)));
    setIgnored((list) => [...new Set([...list, data.pattern])].sort());
    toast.success(`Ignored ${data.pattern}${removed.size > 1 ? ` (${removed.size} rows removed)` : ''}`);
  }

  async function unignore(pattern) {
    const { ok } = await call({ action: 'unignore-404', pattern });
    if (ok) setIgnored((list) => list.filter((p) => p !== pattern));
  }

  async function clearAll() {
    const yes = await showConfirm('Clear the 404 log', 'Every logged 404 will be removed. New ones are logged again from now on.', 'danger');
    if (!yes) return;
    const { ok } = await call({ action: 'clear-404' });
    if (ok) setRows([]);
  }

  if (error) return <Notice tone="error" title="Could not load the 404 log">{error}</Notice>;
  if (rows === null) return <LoadingBlock className="py-16" />;
  const shown = hideCovered ? rows.filter((r) => !r.covered) : rows;
  // "/telescope/requests" → "/telescope/*" (only for paths with a sub-folder)
  const folderOf = (path) => {
    const parts = path.split('/').filter(Boolean);
    return parts.length > 1 ? `/${parts[0]}/*` : null;
  };

  return (
    <div className="space-y-6">
      <Card
        title="404 log"
        description="Every URL that showed a “page not found”, newest first. Hacker scanners (/wp-admin, .php, /@vite, /telescope, cPanel, Jira …) are ignored automatically; use Ignore for any other junk."
        actions={
          <>
            <Toggle checked={hideCovered} onChange={setHideCovered} label="Hide fixed ones" />
            <Button size="sm" variant="secondary" icon={RefreshCw} onClick={load}>Refresh</Button>
            {rows.length > 0 && <Button size="sm" variant="danger" icon={Trash2} onClick={clearAll}>Clear</Button>}
          </>
        }
        bodyClassName="p-0"
      >
        {!shown.length ? (
          <EmptyState icon={FileWarning} title={rows.length ? 'Every logged 404 has a redirect' : 'No 404s logged yet'} text="Broken URLs show up here as visitors and search engines hit them." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-ink-100 text-[11px] font-bold uppercase tracking-wide text-ink-300">
                  <th className="px-4 py-3 text-left">Path</th>
                  <th className="px-4 py-3 text-right">Hits</th>
                  <th className="px-4 py-3 text-left">First seen</th>
                  <th className="px-4 py-3 text-left">Last seen</th>
                  <th className="px-4 py-3 text-left">Referrer</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {shown.map((r) => {
                  const folder = folderOf(r.path);
                  return (
                    <tr key={r.path} className="border-b border-ink-50 last:border-0 align-top">
                      <td className="px-4 py-3 max-w-[320px]">
                        <a href={r.path} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink-900 break-all hover:text-primary-700">{r.path}</a>
                        {r.covered && <Badge tone="green" className="ml-2">redirected</Badge>}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-ink-900">{fmt(r.hits)}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-ink-500">{dateShort(r.first_seen)}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-ink-500">{timeAgo(r.last_seen)}</td>
                      <td className="px-4 py-3 max-w-[220px] text-[12px] text-ink-500 break-all">{r.referrer || '—'}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-right">
                        <div className="inline-flex flex-wrap items-center justify-end gap-1">
                          {!r.covered && (
                            <Button size="sm" variant="accent" icon={Plus} onClick={() => onCreate(r.path)}>Create redirect</Button>
                          )}
                          <Button size="sm" variant="secondary" icon={EyeOff} onClick={() => ignore(r.path)} title={`Never log ${r.path} again`}>
                            Ignore
                          </Button>
                          {folder && (
                            <Button size="sm" variant="ghost" onClick={() => ignore(folder)} title={`Never log anything under ${folder} again (also removes those rows)`}>
                              Ignore {folder}
                            </Button>
                          )}
                          <button type="button" onClick={() => remove(r.path)} className="p-1.5 rounded-lg text-ink-300 hover:bg-ink-50 hover:text-ink-900" aria-label="Remove from log" title="Remove from log (it comes back if hit again)">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card
        title={`Ignored URLs (${ignored.length})`}
        description="Never logged as 404s. Use /exact-path, /folder/* (the folder and everything in it) or /prefix* (anything starting with it)."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (newPattern.trim()) ignore(newPattern).then(() => setNewPattern(''));
          }}
          className="flex gap-2 max-w-lg"
        >
          <Input value={newPattern} onChange={(e) => setNewPattern(e.target.value)} placeholder="/jira/*" />
          <Button type="submit" variant="secondary" icon={EyeOff}>Ignore</Button>
        </form>
        {ignored.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {ignored.map((p) => (
              <li key={p} className="inline-flex items-center gap-1 rounded-lg border border-ink-100 bg-ink-50 pl-3 pr-1 py-1 text-[12px] font-semibold text-ink-700">
                {p}
                <button type="button" onClick={() => unignore(p)} className="p-1 rounded-md text-ink-300 hover:bg-white hover:text-red-500" aria-label={`Stop ignoring ${p}`} title="Stop ignoring">
                  <X className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

// ── test a URL ───────────────────────────────────────────────────────

function TestPanel() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  async function run(e) {
    e?.preventDefault();
    if (!url.trim()) return;
    setBusy(true);
    const { ok, data } = await call({ action: 'test', url });
    setBusy(false);
    setResult(ok ? data : { error: data.error || 'Test failed' });
  }

  return (
    <Card title="Test a URL" description="Paste a URL or path to see which rule matches and where a visitor ends up.">
      <form onSubmit={run} className="flex gap-2">
        <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://studydex.io/author/studydex-app/?utm_source=x" />
        <Button type="submit" variant="accent" icon={FlaskConical} loading={busy}>Test</Button>
      </form>

      {result?.error && <Notice tone="error" title="Test failed" className="mt-4">{result.error}</Notice>}
      {result && !result.error && (
        <div className="mt-5 rounded-xl border border-ink-100 bg-ink-50/50 p-4 text-[13px] space-y-2">
          <p><span className="font-bold text-ink-900">Path:</span> {result.path}</p>
          {!result.matched ? (
            <p className="flex items-center gap-2">
              <Badge tone={result.status === 200 ? 'green' : result.status === 308 ? 'blue' : 'red'}>{result.status}</Badge>
              {result.note}
            </p>
          ) : (
            <>
              <p className="flex flex-wrap items-center gap-2">
                <Badge tone={TYPE_TONE[result.status]}>{TYPE_LABEL[result.status]}</Badge>
                rule <span className="font-semibold">{shownSource({ source: result.rule.source, match_type: result.rule.matchType })}</span>
                <span className="text-ink-300">({result.rule.matchType})</span>
              </p>
              {result.destination && <p><span className="font-bold text-ink-900">Goes to:</span> {result.destination}</p>}
              {result.chain?.length > 0 && (
                <p className="text-amber-800">
                  <AlertTriangle className="inline w-3.5 h-3.5 mr-1" />
                  Then {result.chain.length} more redirect{result.chain.length > 1 ? 's' : ''} → final {result.final}. Edit the rule to point straight there.
                </p>
              )}
              {result.loop && <p className="text-red-600 font-semibold">This ends in a redirect loop.</p>}
              {result.finalIsLive === false && <p className="text-red-600">The final page is not a live page on studydex.io (404).</p>}
              {result.finalIsLive === true && <p className="text-emerald-700 font-semibold">Ends on a live page ✓</p>}
            </>
          )}
        </div>
      )}
    </Card>
  );
}

// ── CSV import / export ──────────────────────────────────────────────

function CsvPanel({ onImported }) {
  const [rows, setRows] = useState(null);
  const [fileName, setFileName] = useState('');
  const [overwrite, setOverwrite] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);

  async function pick(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setFileName(file.name);
    setResult(null);
    setRows(csvToRules(await file.text()));
  }

  async function runImport() {
    setBusy(true);
    const { ok, data } = await call({ action: 'import', rows, overwrite });
    setBusy(false);
    if (!ok) return toast.error(data.error || 'Import failed');
    setResult(data);
    setRows(null);
    onImported();
    toast.success(`Imported: ${data.created} new, ${data.updated} updated`);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card title="Export" description="Download every redirect as a CSV file (backup or bulk editing).">
        <a
          href={`${API}?view=export`}
          className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-[13px] font-semibold bg-white text-ink-700 border border-ink-100 hover:bg-ink-50"
        >
          <Download className="w-4 h-4" /> Download CSV
        </a>
      </Card>

      <Card title="Import" description="CSV with the columns source, destination, type (match_type, keep_query, active and note are optional). A source ending in * is a prefix.">
        <div className="space-y-4">
          <label className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-[13px] font-semibold bg-white text-ink-700 border border-ink-100 hover:bg-ink-50 cursor-pointer">
            <Upload className="w-4 h-4" /> Choose CSV file
            <input type="file" accept=".csv,text/csv" className="hidden" onChange={pick} />
          </label>
          {rows && (
            <div className="space-y-3">
              <p className="text-[13px] text-ink-700"><strong>{fileName}</strong>: {rows.length} redirect{rows.length === 1 ? '' : 's'} found.</p>
              <ul className="max-h-40 overflow-y-auto rounded-lg border border-ink-100 text-[12px]">
                {rows.slice(0, 50).map((r) => (
                  <li key={r.line} className="px-3 py-1.5 border-b border-ink-50 last:border-0 text-ink-700 break-all">
                    {r.source} → {r.type === 410 ? '410' : r.destination} <span className="text-ink-300">({r.type}, {r.match_type})</span>
                  </li>
                ))}
              </ul>
              <Toggle checked={overwrite} onChange={setOverwrite} label="Overwrite existing redirects with the same source" />
              <Button variant="accent" icon={Upload} loading={busy} disabled={!rows.length} onClick={runImport}>
                Import {rows.length} redirect{rows.length === 1 ? '' : 's'}
              </Button>
            </div>
          )}
          {result && (
            <Notice tone={result.errors.length ? 'warning' : 'success'} title={`${result.created} created · ${result.updated} updated · ${result.skipped} skipped`}>
              {result.errors.length > 0 && (
                <ul className="mt-1 list-disc pl-4">
                  {result.errors.slice(0, 20).map((e, i) => <li key={i}>Line {e.line} ({e.source || 'empty'}): {e.message}</li>)}
                </ul>
              )}
            </Notice>
          )}
        </div>
      </Card>
    </div>
  );
}
