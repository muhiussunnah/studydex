import { describe, expect, it } from "vitest";
import { cn, formatDate, readingTime, seededRandom } from "./utils";

describe("cn", () => {
  it("merges conflicting tailwind classes, last wins", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });
  it("drops falsy values", () => {
    expect(cn("a", false, undefined, "b")).toBe("a b");
  });
});

describe("readingTime", () => {
  it("returns at least 1 minute", () => {
    expect(readingTime("short")).toBe(1);
  });
  it("scales with word count", () => {
    const text = Array.from({ length: 660 }, () => "word").join(" ");
    expect(readingTime(text)).toBe(3);
  });
});

describe("formatDate", () => {
  it("formats an ISO date in a stable, human way", () => {
    expect(formatDate("2026-07-10")).toBe("July 10, 2026");
  });
});

describe("seededRandom", () => {
  it("is deterministic for a given seed", () => {
    const a = seededRandom("studydex");
    const b = seededRandom("studydex");
    expect(a()).toBe(b());
    expect(a()).toBe(b());
  });
  it("stays within [0, 1)", () => {
    const rand = seededRandom("range");
    for (let i = 0; i < 50; i++) {
      const v = rand();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
});
