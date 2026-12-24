"use client";

import { useLanguage } from "@/content/LanguageProvider";
import type { BeecrowdStats as Stats } from "@/lib/beecrowd";
import { Tag } from "@/components/ui/Tag";

export function BeecrowdStats({ stats }: { stats: Stats }) {
  const { t } = useLanguage();
  const max = Math.max(1, ...stats.categories.map((c) => c.solved));
  const ranks = [
    { label: t.beeGlobal, value: stats.rank.global },
    { label: t.beeBrazil, value: stats.rank.brazil },
    { label: "UTFPR", value: stats.rank.utfpr },
  ];

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">
      <div className="lift flex flex-col gap-[22px] rounded-[18px] border border-line bg-surface p-7">
        <div className="flex flex-wrap gap-8">
          <div className="flex flex-col gap-0.5">
            <span className="text-[46px] leading-none font-bold tracking-[-0.03em] text-ink">{stats.solved}</span>
            <span className="font-mono text-xs text-muted">{t.beeSolved}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[46px] leading-none font-bold tracking-[-0.03em] text-accent">{stats.points}</span>
            <span className="font-mono text-xs text-muted">{t.beePoints}</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5 border-t border-line pt-[18px]">
          {ranks.map((rank) => (
            <div key={rank.label} className="flex flex-col gap-0.5">
              <span className="font-mono text-[11px] text-muted">{rank.label}</span>
              <span className="text-[15px] font-semibold text-ink sm:text-lg">{rank.value}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-muted">{t.beeLangs}</span>
          {stats.languages.map((lang) => (
            <Tag key={lang} className="chip-hover">
              {lang}
            </Tag>
          ))}
        </div>
      </div>

      <div className="lift flex flex-col gap-3.5 rounded-[18px] border border-line bg-surface p-7">
        <span className="font-semibold text-ink">{t.beeCats}</span>
        {stats.categories.map((cat) => (
          <div key={cat.name} className="grid grid-cols-[130px_1fr_34px] items-center gap-3 text-[13px]">
            <span className="text-body">{cat.name}</span>
            <div className="h-1.5 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-accent" style={{ width: `${((cat.solved / max) * 100).toFixed(0)}%` }} />
            </div>
            <span className="text-right font-mono text-muted">{cat.solved}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
