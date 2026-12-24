"use client";

import { useLanguage } from "@/content/LanguageProvider";
import { pinnedDescriptions } from "@/data/github";
import type { GitHubStats } from "@/lib/github";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRightIcon, RepoIcon } from "@/components/ui/icons";
import { SubmissionHeatmap, type HeatCell } from "@/components/problem-solving/SubmissionHeatmap";

const OTHER_COLOR = "#5c5c5c";

type GitHubPanelProps = {
  stats: GitHubStats;
  cells: HeatCell[];
};

export function GitHubPanel({ stats, cells }: GitHubPanelProps) {
  const { t, l } = useLanguage();
  const used = stats.languages.reduce((sum, lang) => sum + lang.percent, 0);
  const languages = used < 100 ? [...stats.languages, { name: t.ghOther, color: OTHER_COLOR, percent: 100 - used }] : stats.languages;
  const streak = typeof stats.longestStreak === "number" ? `${stats.longestStreak} ${t.days}` : `[00 ${t.days}]`;

  const tiles = [
    { label: t.ghContrib, value: stats.contributions },
    { label: t.ghRepos, value: stats.publicRepos },
    { label: t.ghStreak, value: streak },
    { label: t.ghFollowers, value: stats.followers },
  ];

  return (
    <>
      <SectionHeader
        title={t.ghT}
        subtitle={t.ghS}
        aside={
          <div className="flex flex-wrap items-center gap-3">
            {stats.isSample && (
              <span className="rounded-full border border-dashed border-line-strong px-2.5 py-[3px] font-mono text-[11px] text-muted">
                {t.sample}
              </span>
            )}
            <a
              href={stats.profileUrl}
              target="_blank"
              rel="noopener"
              className="btn btn-ghost inline-flex min-h-11 items-center gap-1.5 rounded-[10px] border border-line-strong px-[18px] text-sm text-ink"
            >
              @{stats.username}
              <ArrowUpRightIcon />
            </a>
          </div>
        }
      />

      <Reveal className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        {tiles.map((tile) => (
          <div key={tile.label} className="flex flex-col gap-2 rounded-2xl border border-line bg-surface px-5 py-6">
            <span className="font-mono text-[11px] text-muted">{tile.label}</span>
            <span className="text-[26px] leading-none font-bold tracking-[-0.02em] text-ink">{tile.value}</span>
          </div>
        ))}
      </Reveal>

      <Reveal className="flex flex-col gap-5 rounded-[18px] border border-line bg-surface p-6">
        <SubmissionHeatmap cells={cells} title={t.ghCalendar} less={t.less} more={t.more} tone="green" />
        <div className="flex flex-col gap-3 pt-2">
          <span className="font-mono text-xs text-muted">{t.ghLangs}</span>
          <div className="flex h-1.5 gap-0.5 overflow-hidden rounded-full">
            {languages.map((lang) => (
              <span key={lang.name} style={{ width: `${lang.percent}%`, background: lang.color }} />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[13px]">
            {languages.map((lang) => (
              <span key={lang.name} className="inline-flex items-center gap-1.5 text-text">
                <span className="size-2 rounded-full" style={{ background: lang.color }} />
                {lang.name}
                <span className="text-faint">{lang.percent}%</span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="flex flex-col gap-4">
        <span className="font-mono text-xs text-muted">{t.ghPinned}</span>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-4">
          {stats.pinned.map((repo) => {
            const localized = pinnedDescriptions[repo.name];
            const description = localized ? l(localized) : repo.description;
            return (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener"
                className="lift flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 text-inherit hover:text-inherit"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex min-w-0 items-center gap-2.5 font-mono text-[15px] text-accent">
                    <RepoIcon className="shrink-0 text-muted" />
                    <span className="truncate">{repo.name}</span>
                  </span>
                  <span className="shrink-0 rounded-full border border-line-strong px-2 py-0.5 text-[11px] text-muted">
                    {repo.isPrivate ? t.ghPrivate : t.ghPublic}
                  </span>
                </div>
                {description && <p className="m-0 text-sm leading-[1.6] text-body">{description}</p>}
                {repo.language && (
                  <span className="mt-auto inline-flex items-center gap-2 text-[13px] text-text">
                    <span className="size-2.5 rounded-full" style={{ background: repo.language.color }} />
                    {repo.language.name}
                  </span>
                )}
              </a>
            );
          })}
        </div>
      </Reveal>
    </>
  );
}
