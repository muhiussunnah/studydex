import { NextResponse } from "next/server";
import { absoluteUrl } from "@/config/site";
import { getLiveGuides } from "@/lib/study-guides";
import { submitToIndexNow, INDEXNOW_KEY } from "@/lib/indexnow";

export const dynamic = "force-dynamic";

/**
 * Submits recently-published guides to IndexNow again, by hand:
 * GET /api/study-guides/indexnow?token=...&hours=26 (cloudflare/announce.mjs does it on its own).
 * Protected by INDEXNOW_TOKEN (falls back to the IndexNow key).
 *
 * Because publishing is time-gated (a page becomes live when now >= publishAt),
 * "recently published" = guides whose publishAt landed within the last `hours`.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get("token");
  const expected = process.env.INDEXNOW_TOKEN ?? INDEXNOW_KEY;
  if (token !== expected) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const hours = Math.min(Math.max(Number(url.searchParams.get("hours") ?? 26), 1), 168);
  const now = Date.now();
  const cutoff = now - hours * 3_600_000;

  const fresh = getLiveGuides(new Date())
    .filter((g) => {
      if (!g.publishAt) return false;
      const t = Date.parse(g.publishAt);
      return !Number.isNaN(t) && t >= cutoff && t <= now;
    })
    .map((g) => absoluteUrl(`/study-guides/${g.subject}/${g.slug}`));

  if (fresh.length === 0) {
    return NextResponse.json({ submitted: 0, note: "no guides published in window" }, {
      headers: { "Cache-Control": "no-store" },
    });
  }

  const result = await submitToIndexNow(fresh);
  return NextResponse.json(
    { submitted: result.count, indexnowStatus: result.status, ok: result.ok, urls: fresh.slice(0, 50) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
