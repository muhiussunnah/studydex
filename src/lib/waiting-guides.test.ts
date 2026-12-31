import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { isWaitingGuide } from "@/lib/redirects/live";
import { getLiveGuide } from "@/lib/study-guides";

const DIR = path.join(process.cwd(), "src/content/study-guides");
const guides = fs
  .readdirSync(DIR)
  .filter((s) => fs.statSync(path.join(DIR, s)).isDirectory())
  .flatMap((s) => fs.readdirSync(path.join(DIR, s)).map((f) => [s, f.replace(/\.mdx?$/, "")] as const));

describe("isWaitingGuide", () => {
  it("agrees with the page for every guide, now and before and after the schedule", () => {
    for (const day of ["2026-12-26", "2027-01-05", "2027-01-26", "2027-02-05", "2027-02-20", "2027-03-15"]) {
      const now = new Date(`${day}T00:00:00Z`);
      const wrong = guides.filter(
        ([s, slug]) => isWaitingGuide(`/study-guides/${s}/${slug}`, now.getTime()) === !!getLiveGuide(s, slug, now),
      );
      expect(wrong).toEqual([]);
    }
  });

  it("leaves unknown pages, hubs and other sections alone", () => {
    for (const p of ["/study-guides/dod-security-training/no-such-page", "/study-guides/dod-security-training", "/blog/x", "/"])
      expect(isWaitingGuide(p, 0)).toBe(false);
  });

  it("ignores case and a trailing slash", () => {
    const at = Date.parse("2026-12-26T00:00:00Z");
    expect(isWaitingGuide("/study-guides/food-safety/HACCP-plan/", at)).toBe(true);
  });
});
