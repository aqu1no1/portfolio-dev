import { describe, expect, it } from "vitest";
import { createRateLimiter } from "./rate-limit";

describe("createRateLimiter", () => {
  it("blocks a key over the limit and releases it as the window slides", () => {
    const take = createRateLimiter({ limit: 2, windowMs: 1000, maxKeys: 10 });
    expect(take("a", 0)).toBe(true);
    expect(take("a", 500)).toBe(true);
    expect(take("a", 999)).toBe(false);
    expect(take("a", 1000)).toBe(true);
    expect(take("a", 1001)).toBe(false);
  });

  it("counts each key separately", () => {
    const take = createRateLimiter({ limit: 1, windowMs: 1000, maxKeys: 10 });
    expect(take("a", 0)).toBe(true);
    expect(take("b", 0)).toBe(true);
    expect(take("a", 1)).toBe(false);
  });

  it("refuses new keys when full and reuses the space of expired ones", () => {
    const take = createRateLimiter({ limit: 1, windowMs: 1000, maxKeys: 2 });
    expect(take("a", 0)).toBe(true);
    expect(take("b", 0)).toBe(true);
    expect(take("c", 500)).toBe(false);
    expect(take("c", 1000)).toBe(true);
  });
});
