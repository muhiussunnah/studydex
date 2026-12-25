// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import { announce, dueGuides, listsToRefresh } from './announce.mjs';

vi.mock('../src/generated/guide-times.json', () => ({
  default: { 'subj/one': Date.parse('2026-12-24T13:42:00.000Z'), 'subj/two': Date.parse('2026-12-24T20:00:00.000Z') },
}));

const at = (iso) => Date.parse(iso);
const now = at('2026-12-25T00:00:00.000Z');
const times = {
  'a/fresh': at('2026-12-24T13:42:00.000Z'),
  'a/future': at('2026-12-25T00:01:00.000Z'),
  'a/old': at('2026-12-20T00:00:00.000Z'),
  'a/always': 0,
};

describe('dueGuides', () => {
  it('returns guides that went live within the lookback window', () => {
    expect(dueGuides(times, [], now)).toEqual(['a/fresh']);
  });

  it('skips the ones announced before', () => {
    expect(dueGuides(times, ['a/fresh'], now)).toEqual([]);
  });
});

describe('listsToRefresh', () => {
  it('names the lists only shortly after a guide opened', () => {
    const opened = { 'a/x': now - 30 * 60_000 };
    expect(listsToRefresh(opened, now)).toEqual(['/study-guides/a', '/study-guides', '/', '/sitemap.xml']);
    expect(listsToRefresh(opened, now + 60 * 60_000)).toEqual([]);
  });
});

describe('announce', () => {
  afterEach(() => vi.unstubAllGlobals());

  const run = async (statusOf, indexNow) => {
    const saved = [];
    const posted = [];
    vi.stubGlobal('fetch', async (_url, init) => {
      posted.push(JSON.parse(init.body).urlList);
      return new Response(null, { status: indexNow });
    });
    const env = {
      DB: {
        prepare: () => ({ all: async () => ({ results: [] }), bind: (ref) => ref }),
        batch: async (refs) => saved.push(...refs),
      },
      WORKER_SELF_REFERENCE: {
        fetch: async (url) => new Response('', { status: statusOf(url) }),
      },
    };
    return { result: await announce(env, now), saved, posted };
  };

  it('submits only guides that really opened, and remembers them', async () => {
    const { saved, posted } = await run((url) => (url.endsWith('/two') ? 404 : 200), 200);
    expect(posted).toEqual([['https://studydex.io/study-guides/subj/one']]);
    expect(saved).toEqual(['subj/one']);
  });

  it('tries again later when IndexNow refuses', async () => {
    const { saved, result } = await run(() => 200, 429);
    expect(saved).toEqual([]);
    expect(result.indexnow).toBe(429);
  });
});
