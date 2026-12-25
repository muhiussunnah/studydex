import { site, absoluteUrl } from "@/config/site";

/**
 * IndexNow — instant-indexing ping for Bing, Yandex, Seznam, Naver (and read
 * indirectly by other engines). The key is public by design: it's hosted at
 * /{key}.txt to prove ownership. Google doesn't consume IndexNow, but the
 * gradual sitemap + internal-linking strategy covers Google discovery.
 */
export const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY ?? "6860e1a5cf6b9002bc9063d8e8488a9f";

/** The key for the admin's Indexing Report and /indexnow-key. */
export const indexNowKey = () => INDEXNOW_KEY;

const ENDPOINT = "https://api.indexnow.org/indexnow";

function hostname(): string {
  try {
    return new URL(site.url).hostname;
  } catch {
    return "studydex.io";
  }
}

/** Submit a batch of absolute URLs to IndexNow. Returns the HTTP status. */
export async function submitToIndexNow(urls: string[]): Promise<{ ok: boolean; status: number; count: number }> {
  const urlList = urls.filter(Boolean).slice(0, 10000);
  if (urlList.length === 0) return { ok: true, status: 200, count: 0 };

  const body = {
    host: hostname(),
    key: INDEXNOW_KEY,
    keyLocation: absoluteUrl(`/${INDEXNOW_KEY}.txt`),
    urlList,
  };

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  return { ok: res.ok, status: res.status, count: urlList.length };
}
