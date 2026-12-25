import { describe, expect, it } from "vitest";
import { rateLimit } from "./rate-limit";

describe("rateLimit", () => {
  it("allows up to the limit then blocks", () => {
    const key = "test:allow-block";
    const opts = { limit: 3, windowMs: 60_000 };
    expect(rateLimit(key, opts).success).toBe(true);
    expect(rateLimit(key, opts).success).toBe(true);
    expect(rateLimit(key, opts).success).toBe(true);
    const blocked = rateLimit(key, opts);
    expect(blocked.success).toBe(false);
    expect(blocked.remaining).toBe(0);
  });

  it("tracks separate keys independently", () => {
    const opts = { limit: 1, windowMs: 60_000 };
    expect(rateLimit("test:key-a", opts).success).toBe(true);
    expect(rateLimit("test:key-b", opts).success).toBe(true);
    expect(rateLimit("test:key-a", opts).success).toBe(false);
  });
});
