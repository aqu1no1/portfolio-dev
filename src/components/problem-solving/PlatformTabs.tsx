"use client";

import { Tabs } from "@heroui/react";
import { useState, type Key } from "react";
import { useLanguage } from "@/content/LanguageProvider";
import type { LeetCodeStats as LeetCodeData } from "@/lib/leetcode";
import type { BeecrowdStats as BeecrowdData } from "@/lib/beecrowd";
import { headingClass } from "@/components/ui/SectionHeader";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { LeetCodeStats } from "./LeetCodeStats";
import { BeecrowdStats } from "./BeecrowdStats";
import type { HeatCell } from "./SubmissionHeatmap";

type Platform = "leetcode" | "beecrowd";

export function PlatformTabs({ leetcode, beecrowd, cells }: {
  leetcode: LeetCodeData;
  beecrowd: BeecrowdData;
  cells: HeatCell[];
}) {
  const { t } = useLanguage();
  const [platform, setPlatform] = useState<Platform>("leetcode");
  const current = platform === "leetcode" ? leetcode : beecrowd;

  return (
    <Tabs selectedKey={platform} onSelectionChange={(key: Key) => setPlatform(key as Platform)} className="flex flex-col gap-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <h2 className={headingClass}>{t.psT}</h2>
          <p className="m-0 max-w-[54ch] text-muted">{t.lcS}</p>
          <Tabs.ListContainer className="mt-2 self-start rounded-xl border border-line bg-surface">
            <Tabs.List aria-label={t.platform} className="gap-1.5 p-1">
              {(["leetcode", "beecrowd"] as const).map((id) => (
                <Tabs.Tab
                  key={id}
                  id={id}
                  className="min-h-10 cursor-pointer rounded-lg px-[18px] text-sm font-semibold text-body data-[selected=true]:text-black"
                >
                  {id === "leetcode" ? "LeetCode" : "beecrowd"}
                  <Tabs.Indicator className="rounded-lg bg-accent" />
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.ListContainer>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {current.isSample && (
            <span className="rounded-full border border-dashed border-line-strong px-2.5 py-[3px] font-mono text-[11px] text-muted">
              {t.sample}
            </span>
          )}
          <a
            href={current.profileUrl}
            target="_blank"
            rel="noopener"
            className="btn btn-ghost inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-line-strong px-[18px] text-sm"
          >
            {t.lcProfile}
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>

      <Tabs.Panel id="leetcode" className="p-0">
        <LeetCodeStats stats={leetcode} cells={cells} />
      </Tabs.Panel>
      <Tabs.Panel id="beecrowd" className="p-0">
        <BeecrowdStats stats={beecrowd} />
      </Tabs.Panel>
    </Tabs>
  );
}
