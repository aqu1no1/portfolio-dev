import { describe, expect, it } from "vitest";
import { getBeecrowdStats } from "./beecrowd";

describe("getBeecrowdStats", () => {
  it("reads the manual JSON and builds the profile url", async () => {
    const stats = await getBeecrowdStats();
    expect(stats.categories.length).toBeGreaterThan(0);
    expect(stats.profileUrl).toMatch(/^https:\/\/judge\.beecrowd\.com\/en\/profile\//);
  });
});
