import { describe, expect, it } from "vitest";
import { projects } from "./projects";

describe("projects data", () => {
  it("has unique ids", () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
  });

  it("gives every featured project a cover and every project at least one bullet", () => {
    for (const p of projects) {
      if (p.featured) expect(p.cover, p.id).toBeDefined();
      expect(p.bullets.length, p.id).toBeGreaterThan(0);
    }
  });
});
