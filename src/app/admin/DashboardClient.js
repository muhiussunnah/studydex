'use client';
/**
 * Admin Dashboard UI (rendered by ./page.js): traffic for studydex.io in
 * three tabs — Google Analytics 4, Google Search Console and Bing
 * Webmaster Tools — each with stat cards, a daily chart and top lists.
 * Data: GET /api/admin/analytics?source=ga|gsc|bing&period=…
 * (Content stats live on /admin/pages.)
 */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard, Eye, Clock, Users, Calendar, TrendingUp, Activity, Layers, Globe, Search,
  MousePointerClick, Share2, ArrowUpRight, Plus, CheckCircle2, XCircle, Percent, Settings2,
  BarChart3, Hash, Compass,
} from 'lucide-react';
import { PageHeader, Card, Notice, StatCard, EmptyState, LoadingBlock, Select, Toggle } from '@/components/admin/ui';
import ClearCacheButton from '@/components/admin/ClearCacheButton';
import { absoluteUrl } from '@/lib/site';
import { cn } from '@/lib/utils';
import { NO_TRACK_COOKIE, NO_TRACK_MAX_AGE, hasCookie, setCookie } from '@/lib/tracking';

// ── helpers ──────────────────────────────────────────────────────────

const PERIODS = [
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: 'this_month', label: 'This month' },
  { value: 'last_month', label: 'Last month' },
  { value: 'this_year', label: 'This year' },
  { value: 'last_year', label: 'Last year' },
  { value: '365d', label: 'Last 365 days' },
  { value: 'lifetime', label: 'Lifetime' },
];

const TABS = [
  { value: 'ga', label: 'Google Analytics', icon: BarChart3, intro: 'Visitors from Google Analytics 4' },
  { value: 'gsc', label: 'Google Search Console', icon: Search, intro: 'Search performance from Google Search Console' },
  { value: 'bing', label: 'Bing Webmaster', icon: Compass, intro: 'Search data from Bing Webmaster Tools' },
];

const TAB_STORAGE_KEY = 'studydex-admin-dashboard-tab';

const fmt = (n) => (n == null ? '—' : Number(n).toLocaleString('en-US'));

function shortDate(ymd, unit = 'day') {
  if (!ymd) return '';
  if (unit === 'month') {
    return new Date(`${ymd}-01T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
  }
  return new Date(`${ymd}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

/**
 * GET a JSON admin endpoint. Results are kept per URL, so switching back
 * to an already-loaded tab or period shows it instantly.
 */
function useAdminJson(url) {
  const [results, setResults] = useState({});

  useEffect(() => {
    if (results[url]?.data) return undefined;
    let cancelled = false;
    fetch(url, { cache: 'no-store' })
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || `Request failed (${res.status})`);
        return json;
      })
      .then((data) => {
        if (!cancelled) setResults((r) => ({ ...r, [url]: { data } }));
      })
      .catch((err) => {
        if (!cancelled) setResults((r) => ({ ...r, [url]: { error: err.message || 'Request failed' } }));
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  return results[url] || { loading: true };
}

function LinkButton({ href, icon: Icon, children, variant = 'secondary', external }) {
  const cls = cn(
    'inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl text-[13px] font-semibold whitespace-nowrap transition-colors',
    variant === 'accent'
      ? 'bg-primary text-white hover:bg-primary-500 shadow-pink'
      : 'bg-white text-ink-700 border border-ink-100 hover:border-ink-200 hover:bg-ink-50'
  );
  const content = (
    <>
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{content}</a>
  ) : (
    <Link href={href} className={cls}>{content}</Link>
  );
}

// ── chart ────────────────────────────────────────────────────────────

/** Long ranges are summed into weeks (> 92 days) or months (> 400 days). */
function bucketDaily(daily) {
  if (daily.length <= 92) return { unit: 'day', rows: daily };
  const unit = daily.length > 400 ? 'month' : 'week';
  const groups = new Map();
  daily.forEach((d, i) => {
    const key = unit === 'month' ? d.date.slice(0, 7) : daily[i - (i % 7)].date;
    const g = groups.get(key) || { date: key };
    for (const [k, v] of Object.entries(d)) if (k !== 'date') g[k] = (g[k] || 0) + (v || 0);
    groups.set(key, g);
  });
  return { unit, rows: [...groups.values()] };
}

/** Bar chart of one series ({ key, name, bar }) over the daily rows. */
function DailyChart({ daily, series }) {
  const { unit, rows } = bucketDaily(daily);
  const max = Math.max(1, ...rows.map((r) => r[series.key] || 0));
  const total = rows.reduce((s, r) => s + (r[series.key] || 0), 0);

  if (rows.length === 0) {
    return <div className="h-48 flex items-center justify-center text-sm text-ink-300">No data for this period yet</div>;
  }

  const unitLabel = unit === 'day' ? 'Daily' : unit === 'week' ? 'Weekly' : 'Monthly';

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mb-3 text-[12px] text-ink-500">
        <span className="font-semibold text-ink-300">{unitLabel} totals</span>
        <span className="inline-flex items-center gap-1.5">
          <span className={cn('w-2.5 h-2.5 rounded-sm', series.bar)} />
          {series.name} <span className="font-bold text-ink-900">{fmt(total)}</span>
        </span>
      </div>

      <div className="relative">
        {/* recessive grid: max + half */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
          <div className="border-t border-dashed border-ink-100" />
          <div className="border-t border-dashed border-ink-100" />
          <div className="border-t border-ink-200" />
        </div>
        <span className="absolute -top-2 left-0 text-[10px] text-ink-300 bg-white pr-1">{fmt(max)}</span>

        <div className="relative flex items-end gap-[2px] h-48" role="img" aria-label={`${unitLabel} ${series.name}: ${fmt(total)}`}>
          {rows.map((r, i) => {
            const align = i < rows.length / 3 ? 'left-0' : i > (rows.length * 2) / 3 ? 'right-0' : 'left-1/2 -translate-x-1/2';
            const label = unit === 'week' ? `Week of ${shortDate(r.date)}` : shortDate(r.date, unit);
            return (
              <div key={r.date} className="group relative flex-1 h-full flex items-end justify-center hover:bg-ink-50/80 rounded-t">
                <div
                  className={cn('w-full max-w-[28px] rounded-t-[4px]', series.bar)}
                  style={{ height: `${((r[series.key] || 0) / max) * 100}%` }}
                />
                <div className={cn('absolute -top-2 -translate-y-full z-10 hidden group-hover:block pointer-events-none', align)}>
                  <div className="rounded-lg border border-ink-100 bg-white shadow-soft px-2.5 py-1.5 text-[11px] whitespace-nowrap">
                    <p className="font-bold text-ink-900">{label}</p>
                    <p className="flex items-center gap-1.5 text-ink-500">
                      <span className={cn('w-2 h-2 rounded-sm', series.bar)} />
                      {series.name}: <span className="font-semibold text-ink-900">{fmt(r[series.key])}</span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between mt-2 text-[10px] text-ink-300">
        <span>{shortDate(rows[0].date, unit)}</span>
        <span>{shortDate(rows[rows.length - 1].date, unit)}</span>
      </div>
    </div>
  );
}

/** Chart card with a small switch between the series of one source. */
function ChartCard({ title, subtitle, daily, options }) {
  const [active, setActive] = useState(options[0].key);
  const series = options.find((o) => o.key === active) || options[0];
  return (
    <Card
      className="mb-6"
      title={title}
      description={subtitle}
      actions={
        options.length > 1 && (
          <div className="inline-flex rounded-lg border border-ink-100 bg-ink-50 p-0.5">
            {options.map((o) => (
              <button
                key={o.key}
                type="button"
                onClick={() => setActive(o.key)}
                className={cn(
                  'px-2.5 h-7 rounded-md text-[12px] font-semibold transition-colors',
                  o.key === series.key ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-900'
                )}
              >
                {o.name}
              </button>
            ))}
          </div>
        )
      }
    >
      <DailyChart daily={daily} series={series} />
    </Card>
  );
}

// ── lists ────────────────────────────────────────────────────────────

function BarList({ items, empty, accent = 'bg-primary-600', render }) {
  if (!items.length) return <p className="px-5 py-10 text-center text-sm text-ink-300">{empty}</p>;
  const max = items[0].value || 1;
  return (
    <ol className="max-h-[460px] overflow-y-auto">
      {items.map((it, i) => (
        <li key={it.key} className="px-5 py-2.5 border-b border-ink-50 last:border-0">
          <div className="flex items-center gap-3">
            <span className={cn('w-7 shrink-0 text-[11px] font-bold', i < 3 ? 'text-ink-900' : 'text-ink-300')}>#{i + 1}</span>
            <div className="min-w-0 flex-1">{render(it)}</div>
            <span className="text-[13px] font-bold text-ink-900 shrink-0">{fmt(it.value)}</span>
          </div>
          <div className="ml-10 mt-1.5 h-1 rounded-full bg-ink-100 overflow-hidden">
            <div className={cn('h-full rounded-full', accent)} style={{ width: `${(it.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ol>
  );
}

function SearchTable({ rows, firstLabel, first, showCtr = true }) {
  return (
    <div className="max-h-[460px] overflow-auto">
      <table className="w-full text-[12px]">
        <thead className="sticky top-0 bg-white">
          <tr className="border-b border-ink-100 text-[10px] font-bold uppercase tracking-wide text-ink-300">
            <th className="text-left pl-5 pr-2 py-2.5">#</th>
            <th className="text-left px-2 py-2.5">{firstLabel}</th>
            <th className="text-right px-2 py-2.5">Clicks</th>
            <th className="text-right px-2 py-2.5">Impr.</th>
            {showCtr && <th className="text-right px-2 py-2.5">CTR</th>}
            <th className="text-right pl-2 pr-5 py-2.5">Pos.</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-ink-50 last:border-0">
              <td className="pl-5 pr-2 py-2.5 font-bold text-ink-300">{i + 1}</td>
              <td className="px-2 py-2.5 text-ink-900 max-w-[260px] truncate">{first(r)}</td>
              <td className="px-2 py-2.5 text-right font-bold text-ink-900">{fmt(r.clicks)}</td>
              <td className="px-2 py-2.5 text-right text-ink-500">{fmt(r.impressions)}</td>
              {showCtr && <td className="px-2 py-2.5 text-right text-ink-500">{r.ctr}%</td>}
              <td className="pl-2 pr-5 py-2.5 text-right text-ink-500">{r.position || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TableCard({ title, description, rows, emptyIcon, emptyText, ...table }) {
  return (
    <Card title={title} description={description} bodyClassName="p-0 pt-3">
      {rows.length ? (
        <SearchTable rows={rows} {...table} />
      ) : (
        <EmptyState icon={emptyIcon} title="No data yet" text={emptyText} />
      )}
    </Card>
  );
}

const pageLink = (r) => (
  <a href={r.url || absoluteUrl(r.page)} target="_blank" rel="noopener noreferrer" className="hover:text-primary-700">
    {r.page}
  </a>
);

// ── status + setup ───────────────────────────────────────────────────

function StatusLine({ label, status, detail }) {
  if (!status.configured) {
    return (
      <p className="mb-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-500">
        <Settings2 className="w-4 h-4" /> {label} not connected yet
      </p>
    );
  }
  if (status.connected) {
    return (
      <p className="mb-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-emerald-700">
        <CheckCircle2 className="w-4 h-4" /> {label} connected
        {detail && <span className="font-normal text-ink-300">· {detail}</span>}
      </p>
    );
  }
  return (
    <p className="mb-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-red-600">
      <XCircle className="w-4 h-4" /> {label} error
    </p>
  );
}

function EnvList({ items, missing }) {
  return (
    <ul className="space-y-1.5">
      {items.map(([key, text]) => (
        <li key={key} className="flex flex-wrap items-baseline gap-2">
          <code className={cn('px-1.5 py-0.5 rounded-md text-[12px] font-bold', missing.includes(key) ? 'bg-red-50 text-red-600' : 'bg-ink-50 text-ink-700')}>
            {key}
          </code>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

function GoogleSetupCard({ missing }) {
  return (
    <Card title="Connect Google" className="mb-6">
      <div className="text-[13px] text-ink-500 leading-relaxed space-y-3">
        <p>
          Set these in <strong className="text-ink-900">Cloudflare → Workers → studydex → Settings → Variables and Secrets</strong>:
        </p>
        <EnvList
          missing={missing}
          items={[
            ['GOOGLE_SERVICE_ACCOUNT_EMAIL', 'the service account e-mail (…@….iam.gserviceaccount.com)'],
            ['GOOGLE_PRIVATE_KEY', 'the service account private key (\\n line breaks are fine)'],
                        ['GSC_SITE_URL', 'optional — Search Console property, default sc-domain:studydex.io'],
          ]}
        />
        <p>
          Add the service account e-mail as a <strong className="text-ink-900">Viewer</strong> in GA4 (Admin → Property access
          management) and as a user in Search Console (Settings → Users and permissions).
        </p>
      </div>
    </Card>
  );
}

function BingSetupCard({ missing, siteUrl }) {
  return (
    <Card title="Connect Bing Webmaster Tools" className="mb-6">
      <div className="text-[13px] text-ink-500 leading-relaxed space-y-3">
        <ol className="list-decimal pl-5 space-y-1.5">
          <li>
            In <a className="font-semibold text-primary-700 hover:underline" href="https://www.bing.com/webmasters" target="_blank" rel="noopener noreferrer">Bing Webmaster Tools</a>,
            add and verify <strong className="text-ink-900">{siteUrl}</strong> (or import it from Google Search Console).
          </li>
          <li>Open <strong className="text-ink-900">Settings → API access → API key</strong> and generate a key.</li>
          <li>
            In <strong className="text-ink-900">Cloudflare → Workers → studydex → Settings → Variables and Secrets</strong> set these:
          </li>
        </ol>
        <EnvList
          missing={missing}
          items={[
            ['BING_WEBMASTER_API_KEY', 'the API key from step 2'],
            ['BING_SITE_URL', `optional — the site exactly as verified in Bing, default ${siteUrl}`],
          ]}
        />
      </div>
    </Card>
  );
}

function NoDataHint({ show }) {
  if (!show) return null;
  return (
    <Notice tone="info" title="No numbers yet for this period" className="mb-4">
      New properties need a few days before Google and Bing report data. Pick a longer period or check back soon.
    </Notice>
  );
}

// ── panels ───────────────────────────────────────────────────────────

function GaPanel({ data, periodLabel }) {
  const { status, overview, daily, topPages, topCountries, searchEngines, topSources } = data;
  return (
    <>
      <StatusLine label="Google Analytics 4" status={status} />
      {!status.configured && <GoogleSetupCard missing={status.missing} />}
      {status.configured && status.error && (
        <Notice tone="error" title="Google Analytics error" className="mb-4">
          {status.error} — check GA4_PROPERTY_ID and that the service account is a Viewer on the property.
        </Notice>
      )}
      {status.connected && (
        <>
          <NoDataHint show={overview.users === 0 && overview.pageViews === 0} />
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-4">
            <StatCard label={`Visitors · ${periodLabel}`} value={fmt(overview.users)} icon={Users} tone="pink" />
            <StatCard label="Visitors · 7 days" value={fmt(overview.users7d)} icon={Calendar} tone="green" />
            <StatCard label="Visitors · today" value={fmt(overview.usersToday)} icon={Clock} tone="violet" />
            <StatCard label="New visitors" value={fmt(overview.newUsers)} icon={TrendingUp} tone="amber" />
            <StatCard label="Sessions" value={fmt(overview.sessions)} icon={Activity} tone="blue" />
            <StatCard label="Pageviews" value={fmt(overview.pageViews)} icon={Layers} tone="pink" />
          </div>
          <ChartCard
            title={`Daily visitors — ${periodLabel}`}
            subtitle="From Google Analytics"
            daily={daily}
            options={[
              { key: 'users', name: 'Visitors', bar: 'bg-primary-600' },
              { key: 'pageViews', name: 'Pageviews', bar: 'bg-primary-400' },
            ]}
          />
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <Card title="Top 50 pages" description="By pageviews." bodyClassName="p-0 pt-3">
              <BarList
                items={topPages.map((p) => ({ ...p, key: `${p.slug}|${p.title}`, value: p.views }))}
                empty="No page data yet"
                render={(p) => (
                  <>
                    <p className="text-[13px] font-semibold text-ink-900 truncate">{p.title}</p>
                    <a href={absoluteUrl(p.slug)} target="_blank" rel="noopener noreferrer" className="block text-[12px] text-ink-300 truncate hover:text-primary-700">
                      {p.slug}
                    </a>
                  </>
                )}
              />
            </Card>
            <Card title="Top countries" description="By visitors." bodyClassName="p-0 pt-3">
              <BarList
                items={topCountries.map((c) => ({ ...c, key: c.country, value: c.users }))}
                empty="No country data yet"
                accent="bg-emerald-600"
                render={(c) => (
                  <p className="text-[13px] font-semibold text-ink-900 truncate flex items-center gap-1.5">
                    <Globe className="w-3 h-3 text-ink-300 shrink-0" /> {c.country}
                  </p>
                )}
              />
            </Card>
            <Card title="Top search engines" description="Visits from unpaid search results, by sessions." bodyClassName="p-0 pt-3">
              <BarList
                items={searchEngines.map((s) => ({ ...s, key: s.engine, value: s.sessions }))}
                empty="No search engine visits yet"
                accent="bg-sky-600"
                render={(s) => (
                  <>
                    <p className="text-[13px] font-semibold text-ink-900 truncate flex items-center gap-1.5 capitalize">
                      <Search className="w-3 h-3 text-ink-300 shrink-0" /> {s.engine}
                    </p>
                    <p className="text-[12px] text-ink-300">{fmt(s.users)} visitors</p>
                  </>
                )}
              />
            </Card>
            <Card title="All traffic sources" description="Sessions by source / medium." bodyClassName="p-0 pt-3">
              <BarList
                items={topSources.map((s) => ({ ...s, key: `${s.source}|${s.medium}`, value: s.sessions }))}
                empty="No source data yet"
                accent="bg-violet-600"
                render={(s) => (
                  <>
                    <p className="text-[13px] font-semibold text-ink-900 truncate flex items-center gap-1.5">
                      <Share2 className="w-3 h-3 text-ink-300 shrink-0" /> {s.source}
                    </p>
                    <p className="text-[12px] text-ink-300 truncate">{s.medium} · {fmt(s.users)} visitors</p>
                  </>
                )}
              />
            </Card>
          </div>
        </>
      )}
    </>
  );
}

function SearchStats({ totals, periodLabel, position }) {
  return (
    <div className={cn('grid grid-cols-2 gap-4 mb-4', position ? 'lg:grid-cols-4' : 'lg:grid-cols-3')}>
      <StatCard label={`Clicks · ${periodLabel}`} value={fmt(totals.clicks)} icon={MousePointerClick} tone="blue" />
      <StatCard label="Impressions" value={fmt(totals.impressions)} icon={Eye} tone="violet" />
      <StatCard label="Average CTR" value={`${totals.ctr}%`} icon={Percent} tone="green" />
      {position && <StatCard label="Average position" value={totals.position || '—'} icon={Hash} tone="amber" />}
    </div>
  );
}

function GscPanel({ data, periodLabel }) {
  const { status, totals, daily, topKeywords, topPages, topCountries } = data;
  return (
    <>
      <StatusLine label="Search Console" status={status} detail={status.siteUrl} />
      {!status.configured && <GoogleSetupCard missing={status.missing} />}
      {status.configured && status.error && (
        <Notice tone="error" title="Search Console error" className="mb-4">
          {status.error} — property “{status.siteUrl}”. The service account must be a user of this property.
        </Notice>
      )}
      {status.connected && (
        <>
          <NoDataHint show={totals.impressions === 0} />
          <SearchStats totals={totals} periodLabel={periodLabel} position />
          <ChartCard
            title={`Daily clicks — ${periodLabel}`}
            subtitle="From Google Search Console"
            daily={daily}
            options={[
              { key: 'clicks', name: 'Clicks', bar: 'bg-sky-600' },
              { key: 'impressions', name: 'Impressions', bar: 'bg-sky-400' },
            ]}
          />
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <TableCard
              title="Top 50 search keywords"
              description="What people searched on Google, by clicks."
              rows={topKeywords}
              firstLabel="Keyword"
              first={(r) => r.keyword}
              emptyIcon={Search}
              emptyText="Search Console hides rare queries; new properties take a few days to report."
            />
            <TableCard
              title="Top 50 search pages"
              description="Pages that appear in Google, by clicks."
              rows={topPages}
              firstLabel="Page"
              first={pageLink}
              emptyIcon={MousePointerClick}
            />
            <TableCard
              title="Top countries"
              description="Where Google searchers are, by clicks."
              rows={topCountries}
              firstLabel="Country"
              first={(r) => r.country}
              emptyIcon={Globe}
            />
          </div>
        </>
      )}
    </>
  );
}

function CheckRow({ ok, label, detail, action }) {
  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-1 px-5 py-3 border-b border-ink-50 last:border-0">
      {ok ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> : <XCircle className="w-4 h-4 text-red-500 shrink-0" />}
      <span className="text-[13px] font-semibold text-ink-900">{label}</span>
      {detail && <span className="text-[12px] text-ink-500">{detail}</span>}
      {action && <span className="ml-auto">{action}</span>}
    </li>
  );
}

/** Verified? Sitemap submitted? — read live from Bing Webmaster Tools. */
function BingSetupCheck({ site }) {
  const [sitemaps, setSitemaps] = useState(site?.sitemaps || []);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  if (!site) return null;

  const ownSitemap = sitemaps.find((s) => /\/sitemap\.xml$/i.test(s.url));

  async function submit() {
    setBusy(true);
    setNote('');
    try {
      const res = await fetch('/api/admin/indexing-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'submit-sitemap' }),
      });
      const json = await res.json().catch(() => ({}));
      const bing = (json.submitted || []).find((r) => r.engine === 'Bing Webmaster Tools');
      if (bing?.ok) {
        setSitemaps((list) => [...list, { url: json.sitemapUrl, status: 'Submitted', urlCount: 0, submitted: '', lastCrawled: '' }]);
        setNote('Sitemap sent to Bing (and Google). Bing reads it within a day or two.');
      } else {
        setNote(bing?.detail || json.error || 'Bing did not accept the sitemap.');
      }
    } catch (err) {
      setNote(err.message);
    } finally {
      setBusy(false);
    }
  }

  // Only worth the space when something needs fixing.
  if (site.inAccount && site.verified && ownSitemap && !note) return null;

  return (
    <Card title="Bing setup check" description="Read live from Bing Webmaster Tools." className="mb-6" bodyClassName="p-0 pt-2">
      <ul>
        <CheckRow
          ok={site.inAccount}
          label="Site added in Bing Webmaster Tools"
          detail={site.inAccount ? site.siteUrl : `${site.siteUrl} is not in the account of this API key`}
        />
        <CheckRow ok={site.verified} label="Ownership verified" detail={site.verified ? null : 'Verify the site in Bing Webmaster Tools (import from Google Search Console is the quickest).'} />
        <CheckRow
          ok={!!ownSitemap}
          label="Sitemap submitted"
          detail={
            ownSitemap
              ? [ownSitemap.url, ownSitemap.status, ownSitemap.urlCount ? `${fmt(ownSitemap.urlCount)} URLs` : null, ownSitemap.lastCrawled ? `last read ${ownSitemap.lastCrawled}` : null]
                  .filter(Boolean)
                  .join(' · ')
              : 'Bing has no sitemap for this site yet.'
          }
          action={
            !ownSitemap &&
            site.inAccount && (
              <button
                type="button"
                onClick={submit}
                disabled={busy}
                className="inline-flex items-center h-8 px-3 rounded-lg bg-primary text-white text-[12px] font-semibold hover:bg-primary-500 disabled:opacity-60"
              >
                {busy ? 'Submitting…' : 'Submit sitemap to Bing'}
              </button>
            )
          }
        />
      </ul>
      {note && <p className="px-5 py-3 text-[12px] text-ink-500 border-t border-ink-50">{note}</p>}
    </Card>
  );
}

function BingPanel({ data, periodLabel }) {
  const { status, totals, daily, topKeywords, topPages, site } = data;
  return (
    <>
      {!status.connected && <StatusLine label="Bing" status={status} detail={status.siteUrl} />}
      {status.configured && <BingSetupCheck site={site} />}
      {!status.configured && <BingSetupCard missing={status.missing} siteUrl={status.siteUrl} />}
      {status.configured && status.error && (
        <Notice tone="error" title="Bing Webmaster error" className="mb-4">
          {status.error} — check BING_WEBMASTER_API_KEY and that {status.siteUrl} is verified in Bing Webmaster Tools
          (or set BING_SITE_URL to the verified address).
        </Notice>
      )}
      {status.connected && (
        <>
          <NoDataHint show={totals.impressions === 0} />
          <SearchStats totals={totals} periodLabel={periodLabel} />
          <ChartCard
            title={`Daily clicks — ${periodLabel}`}
            subtitle="From Bing Webmaster Tools"
            daily={daily}
            options={[
              { key: 'clicks', name: 'Clicks', bar: 'bg-cyan-600' },
              { key: 'impressions', name: 'Impressions', bar: 'bg-cyan-400' },
            ]}
          />
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <TableCard
              title="Top 50 search keywords"
              description="What people searched on Bing, by clicks."
              rows={topKeywords}
              firstLabel="Keyword"
              first={(r) => r.keyword}
              emptyIcon={Search}
            />
            <TableCard
              title="Top 50 search pages"
              description="Pages that appear in Bing, by clicks."
              rows={topPages}
              firstLabel="Page"
              first={pageLink}
              emptyIcon={MousePointerClick}
            />
          </div>
        </>
      )}
    </>
  );
}

function SourcePanel({ tab, period }) {
  const { data, error, loading } = useAdminJson(`/api/admin/analytics?source=${tab}&period=${period}`);
  const periodLabel = PERIODS.find((p) => p.value === period)?.label;

  if (loading) return <LoadingBlock label="Loading…" className="py-16" />;
  if (error) return <Notice tone="error" title="Could not load the numbers">{error}</Notice>;
  if (tab === 'gsc') return <GscPanel data={data} periodLabel={periodLabel} />;
  if (tab === 'bing') return <BingPanel data={data} periodLabel={periodLabel} />;
  return <GaPanel data={data} periodLabel={periodLabel} />;
}

// ── page ─────────────────────────────────────────────────────────────

/**
 * "Exclude this browser from statistics": a long-lived studydex_no_track
 * cookie; while it exists no analytics script loads on any page. Team
 * members switch it on once per browser (IP filters miss home / mobile).
 */
function ExcludeBrowserCard() {
  const [on, setOn] = useState(null); // null until the cookie is read
  useEffect(() => setOn(hasCookie(NO_TRACK_COOKIE)), []);
  const change = (value) => {
    setCookie(NO_TRACK_COOKIE, value ? NO_TRACK_MAX_AGE : 0);
    setOn(value);
  };
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink-100 bg-white px-5 py-4">
      <div className="min-w-0 max-w-2xl">
        <p className="text-sm font-bold text-ink-900">Exclude this browser from statistics</p>
        <p className="mt-0.5 text-[13px] text-ink-500">
          Google Analytics never loads in this browser, on any page. Switch it on once in each browser you use.
          Admin pages and logged-in admins are never counted, and admin pages are left out of these reports.
        </p>
      </div>
      <Toggle checked={!!on} disabled={on === null} onChange={change} label={on ? 'Excluded' : 'Counted'} />
    </div>
  );
}

export default function DashboardClient() {
  const [tab, setTab] = useState('ga');
  const [period, setPeriod] = useState('30d');

  // Remember the last tab per browser (a convenience; failures are fine).
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(TAB_STORAGE_KEY);
      if (TABS.some((t) => t.value === saved)) setTab(saved);
    } catch {
      /* storage blocked */
    }
  }, []);
  const chooseTab = (value) => {
    setTab(value);
    try {
      window.localStorage.setItem(TAB_STORAGE_KEY, value);
    } catch {
      /* storage blocked */
    }
  };

  const current = TABS.find((t) => t.value === tab) || TABS[0];

  return (
    <div>
      <PageHeader
        icon={LayoutDashboard}
        title="Dashboard"
        description={current.intro}
        actions={
          <>
            <LinkButton href="/admin/pages/new" icon={Plus} variant="accent">New article</LinkButton>
            <LinkButton href="/" icon={ArrowUpRight} external>View site</LinkButton>
            <ClearCacheButton />
            <Select value={period} onChange={(e) => setPeriod(e.target.value)} className="w-auto" aria-label="Period">
              {PERIODS.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </Select>
          </>
        }
      />

      <div role="tablist" aria-label="Traffic source" className="mb-5 inline-flex flex-wrap gap-1 rounded-2xl border border-ink-100 bg-white p-1">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = t.value === tab;
          return (
            <button
              key={t.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => chooseTab(t.value)}
              className={cn(
                'inline-flex items-center gap-2 h-10 px-4 rounded-xl text-[13px] font-semibold transition-colors',
                active ? 'bg-primary text-white shadow-pink' : 'text-ink-500 hover:text-ink-900 hover:bg-ink-50'
              )}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'ga' && <ExcludeBrowserCard />}

      <div role="tabpanel">
        <SourcePanel tab={tab} period={period} />
      </div>
    </div>
  );
}
