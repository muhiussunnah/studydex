'use client';
/**
 * Content numbers for /admin/pages (moved here from the Dashboard):
 * post counts, on-site views and form submissions as stat cards on top,
 * plus "Most viewed articles" and "Latest contact messages" below the list.
 * Both read GET /api/admin/stats once.
 */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Eye, FileText, PenLine, Clock, Mail } from 'lucide-react';
import { Card, EmptyState, Notice, StatCard } from '@/components/admin/ui';

const fmt = (n) => (n == null ? '—' : Number(n).toLocaleString('en-US'));

function timeAgo(iso) {
  if (!iso) return '—';
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/** { data, error, loading } for /api/admin/stats; `reloadKey` refetches (e.g. after a delete). */
export function useContentStats(reloadKey) {
  const [state, setState] = useState({ loading: true });
  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/stats', { cache: 'no-store' })
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || `Request failed (${res.status})`);
        return json;
      })
      .then((data) => !cancelled && setState({ data }))
      .catch((err) => !cancelled && setState({ error: err.message || 'Request failed' }));
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);
  return state;
}

export function ContentStatCards({ stats }) {
  if (stats.error) {
    return (
      <Notice tone="error" title="Could not load content stats" className="mb-6">
        {stats.error}
      </Notice>
    );
  }
  const d = stats.data;
  const weekHint = (f) => (f?.last7d ? `+${fmt(f.last7d)} in the last 7 days` : f?.latestAt ? `Latest ${timeAgo(f.latestAt)}` : 'None yet');
  const next = d?.upcoming?.[0]?.scheduled_at;

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <StatCard label="Published" value={fmt(d?.posts.published)} icon={FileText} tone="green" hint={d ? `${fmt(d.posts.total)} posts in total` : undefined} />
        <StatCard label="Drafts" value={fmt(d?.posts.draft)} icon={PenLine} tone="amber" />
        <StatCard
          label="Scheduled"
          value={fmt(d?.posts.scheduled)}
          icon={Clock}
          tone="blue"
          hint={next ? `Next: ${new Date(next).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}` : undefined}
        />
        <StatCard
          label="Total views"
          value={fmt(d?.views.total)}
          icon={Eye}
          tone="pink"
          hint={d?.views.pages != null ? `On-site counter · ${fmt(d.views.pages)} pages` : undefined}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard label="Contact messages" value={fmt(d?.forms.contact.total)} icon={Mail} tone="violet" hint={d ? weekHint(d.forms.contact) : undefined} />
      </div>
    </>
  );
}

export function ContentLists({ stats }) {
  const d = stats.data;
  if (!d) return null;
  const { topPosts, latestMessages } = d;
  const maxViews = topPosts[0]?.views || 1;

  return (
    <div className="grid lg:grid-cols-2 gap-6 mt-6">
      <Card title="Most viewed articles" description="On-site view counter." bodyClassName="p-0 pt-3">
        {topPosts.length === 0 ? (
          <EmptyState icon={Eye} title="No views yet" text="Views are counted when visitors open an article." />
        ) : (
          <ol>
            {topPosts.map((p, i) => (
              <li key={p.id} className="flex items-center gap-3 px-5 py-3 border-b border-ink-50 last:border-0">
                <div className="min-w-0 flex-1">
                  <Link href={`/admin/pages/edit?id=${p.id}`} className="block text-[13px] font-semibold text-ink-900 truncate hover:text-primary-700">
                    {p.title || '(untitled)'}
                  </Link>
                  <p className="text-[12px] text-ink-300 truncate">{p.slug}</p>
                </div>
                <div className="w-32 shrink-0">
                  <div className="flex items-center justify-end gap-1.5 text-[13px] font-bold text-ink-900">
                    <span className="text-[11px] font-semibold text-ink-300 mr-auto">#{i + 1}</span>
                    {fmt(p.views)}
                  </div>
                  <div className="mt-1 h-1 rounded-full bg-ink-100 overflow-hidden">
                    <div className="h-full rounded-full bg-primary-600" style={{ width: `${(p.views / maxViews) * 100}%` }} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}
      </Card>

      <Card title="Latest contact messages" description="Newest submissions of the contact form." bodyClassName="p-0 pt-3">
        {latestMessages.length === 0 ? (
          <EmptyState icon={Mail} title="No messages yet" />
        ) : (
          <ul>
            {latestMessages.map((m) => (
              <li key={m.id} className="px-5 py-3 border-b border-ink-50 last:border-0">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[13px] font-semibold text-ink-900 truncate">{m.subject || '(no subject)'}</p>
                  <span className="text-[12px] text-ink-300 shrink-0">{timeAgo(m.created_at)}</span>
                </div>
                <p className="text-[12px] text-ink-500 truncate">
                  {m.name || 'Anonymous'}
                  {m.email && (
                    <>
                      {' · '}
                      <a href={`mailto:${m.email}`} className="text-primary-700 hover:underline">{m.email}</a>
                    </>
                  )}
                </p>
                {m.message && <p className="mt-1 text-[12px] text-ink-500 line-clamp-2">{m.message}</p>}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
