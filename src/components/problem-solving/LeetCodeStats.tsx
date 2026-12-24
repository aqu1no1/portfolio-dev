"use client";

import { useLanguage } from "@/content/LanguageProvider";
import type { LeetCodeStats as Stats } from "@/lib/leetcode";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { SubmissionHeatmap, type HeatCell } from "./SubmissionHeatmap";

const colors = { Easy: "#22c55e", Medium: "#eab308", Hard: "#f43f5e" };
const R = 50;
const C = 2 * Math.PI * R;
const GAP = 3;

function arcs(levels: Stats["levels"], solved: number) {
  let offset = 0;
  return levels.map((level) => {
    const length = solved > 0 ? (level.solved / solved) * C : 0;
    const arc = { name: level.name, dash: `${Math.max(length - GAP, 0).toFixed(1)} ${C.toFixed(1)}`, offset: -offset };
    offset += length;
    return arc;
  });
}

export function LeetCodeStats({ stats, cells }: { stats: Stats; cells: HeatCell[] }) {
  const { t } = useLanguage();
  const solved = stats.levels.reduce((sum, l) => sum + l.solved, 0);
  const tiles = [
    { label: t.lcRank, value: stats.ranking },
    { label: t.lcAcc, value: stats.acceptance },
    { label: t.lcStreak, value: `${stats.maxStreak} ${t.days}` },
    { label: t.lcLang, value: stats.mainLanguage },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">
        <Reveal className="lift flex flex-wrap items-center justify-center gap-7 rounded-[18px] border border-line bg-surface p-7">
          <div className="relative size-[180px] shrink-0">
            <svg viewBox="0 0 120 120" width="180" height="180" role="img" aria-label={`${solved} ${t.lcSolvedAria}`} className="-rotate-90">
              <circle cx="60" cy="60" r={R} fill="none" stroke="#262626" strokeWidth="8" />
              {arcs(stats.levels, solved).map((a) => (
                <circle
                  key={a.name}
                  cx="60"
                  cy="60"
                  r={R}
                  fill="none"
                  stroke={colors[a.name]}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={a.dash}
                  strokeDashoffset={a.offset}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[38px] leading-none font-bold tracking-[-0.03em] text-ink">{solved}</span>
              <span className="font-mono text-xs text-muted">{t.lcSolvedL}</span>
            </div>
          </div>
          <div className="flex min-w-[180px] grow flex-col gap-4">
            {stats.levels.map((level) => (
              <div key={level.name} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold" style={{ color: colors[level.name] }}>
                    {level.name}
                  </span>
                  <span className="font-mono text-body">
                    {level.solved}
                    <span className="text-faint"> / {level.total}</span>
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(level.total ? (level.solved / level.total) * 100 : 0, 2).toFixed(1)}%`,
                      background: colors[level.name],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="grid grid-cols-2 gap-3.5">
          {tiles.map((tile) => (
            <div key={tile.label} className="lift flex flex-col justify-center gap-1.5 rounded-2xl border border-line bg-surface p-4 sm:p-5">
              <span className="font-mono text-xs text-muted">{tile.label}</span>
              <span className="text-[clamp(18px,2.2vw,26px)] font-bold tracking-[-0.02em] text-ink">{tile.value}</span>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal className="lift flex flex-col gap-4 rounded-[18px] border border-line bg-surface p-6">
        <SubmissionHeatmap cells={cells} title={t.lcHeat} less={t.less} more={t.more} />
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-muted">{t.lcTopics}</span>
          {stats.topTopics.map((topic) => (
            <Tag key={topic} className="chip-hover">
              {topic}
            </Tag>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
