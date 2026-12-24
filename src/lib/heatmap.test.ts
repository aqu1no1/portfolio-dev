import { describe, expect, it } from "vitest";
import { buildHeatmap, levelFor } from "./heatmap";


describe("levelFor", () => {
  it("maps counts to four levels relative to the max", () => {
    expect(levelFor(0, 9)).toBe(0);
    expect(levelFor(3, 9)).toBe(1);
    expect(levelFor(6, 9)).toBe(2);
    expect(levelFor(9, 9)).toBe(3);
  });

  it("supports a five-level scale", () => {
    expect([0, 1, 4, 5, 8].map((count) => levelFor(count, 8, 4))).toEqual([0, 1, 2, 3, 4]);
  });
});

describe("buildHeatmap", () => {
  const end = new Date(Date.UTC(2026, 9, 3));

  it("returns 52 weeks of cells, padding days after the end date", () => {
    const cells = buildHeatmap({}, end, 52);
    expect(cells).toHaveLength(52 * 7);
    const filled = cells.filter(Boolean);
    expect(filled.at(-1)!.date).toBe(Date.UTC(2026, 9, 3) / 1000);
    expect(new Date(filled[0]!.date * 1000).getUTCDay()).toBe(0);
    expect(cells.length - filled.length).toBe(6 - end.getUTCDay());
  });

  it("places submissions on their day and scales levels", () => {
    const calendar = { [String(Date.UTC(2026, 9, 1) / 1000)]: 4, [String(Date.UTC(2026, 9, 2) / 1000 + 3600)]: 1 };
    const cells = buildHeatmap(calendar, end, 2).filter(Boolean);
    const oct1 = cells.find((c) => c!.date === Date.UTC(2026, 9, 1) / 1000)!;
    const oct2 = cells.find((c) => c!.date === Date.UTC(2026, 9, 2) / 1000)!;
    expect(oct1).toMatchObject({ count: 4, level: 3 });
    expect(oct2).toMatchObject({ count: 1, level: 1 });
  });
});
