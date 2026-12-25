'use client';
/**
 * /admin/adify: Adsterra and other ad-network units, with placement, device and
 * page targeting. Same idea as the Adify panel on mushroomidentifiers.com.
 */
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  CircleDollarSign, Plus, Power, Eye, Pencil, Trash2, Monitor, Smartphone, Save, X, Info,
} from 'lucide-react';
import {
  PageHeader, Card, Button, Field, Input, Textarea, Select, Toggle, Badge, Notice, LoadingBlock, EmptyState,
} from '@/components/admin/ui';
import { useModal } from '@/components/admin/AdminModal';
import { AD_DEVICES, AD_PAGES, AD_PLACEMENTS, pagesLabel, placementLabel } from '@/lib/ad-placements';
import { cn } from '@/lib/utils';

const EMPTY_FORM = {
  name: '',
  code: '',
  placement: 'after_title',
  device: 'all',
  pages: 'all',
  page_filter: '',
  width: 300,
  height: 250,
  paragraph: 2,
  repeat_every: 0,
  max_per_page: 1,
  loading: 'lazy',
  active: true,
};

function placementDetail(unit) {
  if (unit.placement !== 'in_content') return placementLabel(unit.placement);
  const every = Number(unit.repeat_every) ? ` · every ${unit.repeat_every}¶` : '';
  return `In-content (after paragraph ${unit.paragraph})${every} · max ${unit.max_per_page}`;
}

async function api(method, body) {
  const res = await fetch('/api/admin/ads', {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

function IconButton({ title, onClick, className, children }) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      className={cn('p-1.5 rounded-lg text-ink-500 hover:text-ink-900 hover:bg-ink-100/70 transition-colors', className)}
    >
      {children}
    </button>
  );
}

function UnitForm({ form, setForm, saving, onSave, onClose }) {
  const set = (key, value) => setForm({ ...form, [key]: value });
  const placement = AD_PLACEMENTS.find((p) => p.id === form.placement);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink-900/40 p-4 sm:p-8">
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-xl">
        <header className="flex items-center justify-between gap-4 px-5 py-4 border-b border-ink-100">
          <h2 className="text-[15px] font-bold text-ink-900">{form.id ? 'Edit ad unit' : 'Add ad unit'}</h2>
          <button
            type="button"
            onClick={() => !saving && onClose()}
            aria-label="Close"
            className="p-1.5 rounded-lg text-ink-300 hover:text-ink-900 hover:bg-ink-50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave();
          }}
        >
          <div className="p-5 space-y-4">
            <Field label="Name" htmlFor="ad-name">
              <Input
                id="ad-name"
                autoFocus
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder="e.g. Rectangle 300×250 — In-content"
              />
            </Field>

            <Field label="Ad code" htmlFor="ad-code" hint="Paste it exactly as Adsterra gives it. It is served exactly as pasted.">
              <Textarea
                id="ad-code"
                mono
                rows={7}
                spellCheck={false}
                value={form.code}
                onChange={(e) => set('code', e.target.value)}
                placeholder={'<script>\n  atOptions = { ... };\n</script>\n<script src="https://..."></script>'}
                className="text-[12px] resize-y"
              />
            </Field>

            <Field label="Placement" htmlFor="ad-placement" hint={placement?.hint}>
              <Select id="ad-placement" value={form.placement} onChange={(e) => set('placement', e.target.value)}>
                {AD_PLACEMENTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </Select>
            </Field>

            {form.placement === 'in_content' && (
              <div className="grid sm:grid-cols-3 gap-3">
                <Field label="After paragraph" htmlFor="ad-paragraph">
                  <Input id="ad-paragraph" type="number" min={1} value={form.paragraph} onChange={(e) => set('paragraph', e.target.value)} />
                </Field>
                <Field label="Repeat every" htmlFor="ad-every" hint="Paragraphs. 0 = once.">
                  <Input id="ad-every" type="number" min={0} value={form.repeat_every} onChange={(e) => set('repeat_every', e.target.value)} />
                </Field>
                <Field label="Max per page" htmlFor="ad-max">
                  <Input id="ad-max" type="number" min={1} value={form.max_per_page} onChange={(e) => set('max_per_page', e.target.value)} />
                </Field>
              </div>
            )}

            {placement?.framed !== false && (
              <div className="grid sm:grid-cols-2 gap-3">
                <Field label="Width (px)" htmlFor="ad-width">
                  <Input id="ad-width" type="number" min={1} value={form.width} onChange={(e) => set('width', e.target.value)} />
                </Field>
                <Field label="Height (px)" htmlFor="ad-height">
                  <Input id="ad-height" type="number" min={1} value={form.height} onChange={(e) => set('height', e.target.value)} />
                </Field>
              </div>
            )}

            <div className="grid sm:grid-cols-3 gap-3">
              <Field label="Device" htmlFor="ad-device">
                <Select id="ad-device" value={form.device} onChange={(e) => set('device', e.target.value)}>
                  {AD_DEVICES.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Pages" htmlFor="ad-pages">
                <Select id="ad-pages" value={form.pages} onChange={(e) => set('pages', e.target.value)}>
                  {AD_PAGES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Loading" htmlFor="ad-loading">
                <Select id="ad-loading" value={form.loading} onChange={(e) => set('loading', e.target.value)}>
                  <option value="lazy">Lazy (when near the screen)</option>
                  <option value="eager">Eager (with the page)</option>
                </Select>
              </Field>
            </div>

            {form.pages === 'custom' && (
              <Field label="Paths" htmlFor="ad-paths" hint="One path per line. End with * to match everything under it, e.g. /study-guides/economics/*">
                <Textarea
                  id="ad-paths"
                  mono
                  rows={3}
                  value={form.page_filter || ''}
                  onChange={(e) => set('page_filter', e.target.value)}
                  className="text-[12px]"
                />
              </Field>
            )}

            <Toggle checked={form.active} onChange={(active) => set('active', active)} label="Active" />
          </div>

          <footer className="flex items-center justify-end gap-2 px-5 py-4 border-t border-ink-100">
            <Button variant="secondary" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" variant="accent" icon={Save} loading={saving}>
              {form.id ? 'Save unit' : 'Add unit'}
            </Button>
          </footer>
        </form>
      </div>
    </div>
  );
}

export default function AdifyPage() {
  const { showConfirm } = useModal();
  const [units, setUnits] = useState(null);
  const [enabled, setEnabled] = useState(true);
  const [savedEnabled, setSavedEnabled] = useState(true);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const data = await api('GET');
      setUnits(data.units);
      setEnabled(data.enabled);
      setSavedEnabled(data.enabled);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const saveMaster = async () => {
    setSaving(true);
    try {
      await api('PUT', { enabled });
      setSavedEnabled(enabled);
      toast.success(enabled ? 'Ads are on' : 'Ads are off');
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  };

  const saveUnit = async () => {
    setSaving(true);
    try {
      await api(form.id ? 'PATCH' : 'POST', form);
      toast.success(form.id ? 'Unit saved' : 'Unit added');
      setForm(null);
      await load();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  };

  const toggle = async (unit) => {
    try {
      await api('PATCH', { id: unit.id, active: unit.active === false });
      await load();
    } catch (e) {
      toast.error(e.message);
    }
  };

  const remove = async (unit) => {
    const ok = await showConfirm('Delete ad unit', `"${unit.name}" will be permanently deleted.`, 'danger');
    if (!ok) return;
    try {
      await api('DELETE', { id: unit.id });
      toast.success('Unit deleted');
      await load();
    } catch (e) {
      toast.error(e.message);
    }
  };

  if (error) return <Notice tone="error" title="Could not load the ad units">{error}</Notice>;
  if (!units) return <LoadingBlock label="Loading ad units…" />;

  return (
    <div className="max-w-5xl">
      <PageHeader
        icon={CircleDollarSign}
        title="Adify"
        description="Manage Adsterra and other ad-network units: placement, device and page targeting, all sitewide."
        actions={
          <Button variant="accent" icon={Plus} onClick={() => setForm({ ...EMPTY_FORM })}>
            Add ad unit
          </Button>
        }
      />

      <Card className="mb-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <Power className={cn('w-5 h-5 mt-0.5 shrink-0', enabled ? 'text-emerald-600' : 'text-ink-300')} />
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink-900">
                All ads sitewide: <span className={enabled ? 'text-emerald-600' : 'text-red-500'}>{enabled ? 'ON' : 'OFF'}</span>
              </p>
              <p className="text-[12px] text-ink-500">
                Master switch for every ad unit below. Turning it off keeps each unit&apos;s own setting, so turning it back on
                restores them exactly.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Toggle checked={enabled} onChange={setEnabled} label={enabled ? 'On' : 'Off'} />
            <Button variant="accent" icon={Save} size="sm" onClick={saveMaster} loading={saving} disabled={enabled === savedEnabled}>
              Save
            </Button>
          </div>
        </div>
      </Card>

      <Notice tone="info" className="mb-5">
        <strong>How it works:</strong> each banner runs in its own isolated frame, so several Adsterra tags never clash and an
        ad can never redirect your site. Paste a code, pick a placement, and it goes live straight away. Popunder codes are
        refused.
      </Notice>

      {units.length === 0 ? (
        <Card>
          <EmptyState
            icon={CircleDollarSign}
            title="No ad units yet"
            text="Add your first unit and pick where it should show."
            action={
              <Button variant="accent" icon={Plus} onClick={() => setForm({ ...EMPTY_FORM })}>
                Add ad unit
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="space-y-3">
          {units.map((u) => {
            const framed = u.placement !== 'sitewide_script';
            const active = u.active !== false;
            return (
              <div key={u.id} className="rounded-2xl bg-white border border-ink-100 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-ink-900">{u.name}</p>
                    <Badge tone="violet">{placementDetail(u)}</Badge>
                    {framed && (
                      <Badge tone="blue">
                        {u.width}×{u.height}
                      </Badge>
                    )}
                    <Badge tone={active ? 'green' : 'gray'}>{active ? 'ACTIVE' : 'PAUSED'}</Badge>
                  </div>
                  <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[12px] text-ink-500">
                    {u.device !== 'mobile' && <Monitor className="w-3.5 h-3.5" aria-label="Desktop" />}
                    {u.device !== 'desktop' && <Smartphone className="w-3.5 h-3.5" aria-label="Mobile" />}
                    <span>{pagesLabel(u.pages)}</span>
                    <span>·</span>
                    <span>{u.loading === 'eager' ? 'Eager' : 'Lazy'}</span>
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {framed && (
                    <a
                      href={`/ads/u/${u.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Preview"
                      aria-label="Preview"
                      className="p-1.5 rounded-lg text-ink-500 hover:text-ink-900 hover:bg-ink-100/70 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </a>
                  )}
                  <IconButton title={active ? 'Pause' : 'Activate'} onClick={() => toggle(u)} className={active ? 'text-emerald-600' : ''}>
                    <Power className="w-4 h-4" />
                  </IconButton>
                  <IconButton title="Edit" onClick={() => setForm({ ...EMPTY_FORM, ...u, page_filter: u.page_filter || '' })}>
                    <Pencil className="w-4 h-4" />
                  </IconButton>
                  <IconButton title="Delete" onClick={() => remove(u)} className="text-red-500 hover:text-red-600 hover:bg-red-50">
                    <Trash2 className="w-4 h-4" />
                  </IconButton>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="mt-5 flex items-center gap-1.5 text-[12px] text-ink-300">
        <Info className="w-3.5 h-3.5" /> Ads are hidden while you are signed in to this admin, so your own visits never count as
        impressions.
      </p>

      {form && <UnitForm form={form} setForm={setForm} saving={saving} onSave={saveUnit} onClose={() => setForm(null)} />}
    </div>
  );
}
