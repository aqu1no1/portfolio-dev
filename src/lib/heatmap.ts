export type HeatLevel = 0 | 1 | 2 | 3 | 4;

export const HEATMAP_WEEKS = 52;
const DAY = 86400;

function utcDay(date: Date) {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 1000;
}

export function levelFor(count: number, max: number, steps: 3 | 4 = 3): HeatLevel {
  if (count <= 0 || max <= 0) return 0;
  return Math.min(steps, Math.ceil((count * steps) / max)) as HeatLevel;
}

export function buildHeatmap(
  calendar: Record<string, number>,
  end: Date = new Date(),
  weeks: number = HEATMAP_WEEKS,
  steps: 3 | 4 = 3,
): ({ date: number; count: number; level: HeatLevel } | null)[] {
  const byDay = new Map<number, number>();
  for (const [ts, count] of Object.entries(calendar)) {
    const day = utcDay(new Date(Number(ts) * 1000));
    byDay.set(day, (byDay.get(day) ?? 0) + count);
  }

  const today = utcDay(end);
  const weekday = new Date(today * 1000).getUTCDay();
  const start = today - (weeks - 1) * 7 * DAY - weekday * DAY;

  const days: { date: number; count: number }[] = [];
  for (let d = start; d <= today; d += DAY) days.push({ date: d, count: byDay.get(d) ?? 0 });

  const max = Math.max(0, ...days.map((d) => d.count));
  const cells: ({ date: number; count: number; level: HeatLevel } | null)[] = days.map((d) => ({
    ...d,
    level: levelFor(d.count, max, steps),
  }));
  while (cells.length < weeks * 7) cells.push(null);
  return cells;
}
