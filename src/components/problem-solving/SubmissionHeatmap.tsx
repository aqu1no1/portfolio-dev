import type { HeatLevel } from "@/lib/heatmap";

export type HeatCell = { date: number; count: number; level: HeatLevel } | null;

const tones: Record<"blue" | "green", Partial<Record<HeatLevel, string>>> = {
  blue: { 0: "bg-line-strong", 1: "bg-accent/30", 2: "bg-accent/60", 3: "bg-accent" },
  green: { 0: "bg-line", 1: "bg-[#0e4429]", 2: "bg-[#006d32]", 3: "bg-[#26a641]", 4: "bg-[#39d353]" },
};

function scrollToEnd(element: HTMLDivElement | null) {
  if (element) element.scrollLeft = element.scrollWidth;
}

function label(cell: NonNullable<HeatCell>) {
  const date = new Date(cell.date * 1000).toISOString().slice(0, 10);
  return `${date}: ${cell.count}`;
}

type SubmissionHeatmapProps = {
  cells: HeatCell[];
  title: string;
  less: string;
  more: string;
  tone?: "blue" | "green";
};

export function SubmissionHeatmap({ cells, title, less, more, tone = "blue" }: SubmissionHeatmapProps) {
  const style = tones[tone];
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <span className="font-semibold text-ink">{title}</span>
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted" aria-hidden="true">
          {less}
          {Object.entries(style).map(([level, color]) => (
            <span key={level} className={`size-[11px] rounded-[3px] ${color}`} />
          ))}
          {more}
        </div>
      </div>
      <div ref={scrollToEnd} className="overflow-x-auto pb-1">
        <div role="img" aria-label={title} className="grid w-max auto-cols-[11px] grid-flow-col grid-rows-[repeat(7,11px)] gap-1">
          {cells.map((cell, i) =>
            cell ? (
              <span key={i} title={label(cell)} className={`size-[11px] rounded-[3px] ${style[cell.level]}`} />
            ) : (
              <span key={i} />
            ),
          )}
        </div>
      </div>
    </>
  );
}
