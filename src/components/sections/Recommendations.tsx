"use client";

import Image from "next/image";
import { useLanguage } from "@/content/LanguageProvider";
import { recommendations, type Recommendation } from "@/data/recommendations";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { Tag } from "@/components/ui/Tag";
import { CheckIcon } from "@/components/ui/icons";

const MARQUEE_MIN = 4;

function RecommendationCard({ rec }: { rec: Recommendation }) {
  const { t, l } = useLanguage();
  return (
    <article className="lift box-border flex min-h-[340px] w-full flex-col gap-[18px] rounded-[20px] border border-line bg-surface p-7">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#052e1a] px-3 py-1 font-mono text-xs text-[#86efac]">
          <CheckIcon />
          {t.approved}
        </span>
        <Tag className="px-3 py-1">{l(rec.context)}</Tag>
      </div>
      <p className="m-0 grow text-[17px] leading-relaxed text-text">“{l(rec.comment)}”</p>
      <div className="flex flex-wrap gap-1.5">
        {rec.traits.map((trait) => (
          <Tag key={l(trait)}>#{l(trait)}</Tag>
        ))}
      </div>
      <div className="flex items-center gap-3 border-t border-line pt-4">
        <div className="relative flex size-[46px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-badge text-sm font-semibold text-badge-ink">
          {rec.photo ? <Image src={rec.photo} alt={rec.name} fill sizes="46px" className="object-cover" /> : rec.initials}
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="font-semibold text-ink">{rec.name}</span>
          <span className="text-sm text-muted">{l(rec.role)}</span>
        </div>
      </div>
    </article>
  );
}

export function Recommendations() {
  const { t } = useLanguage();
  const isMarquee = recommendations.length >= MARQUEE_MIN;
  const cards = recommendations.map((rec) => <RecommendationCard key={rec.name} rec={rec} />);

  return (
    <Section id="recommendations">
      <SectionHeader title={t.recT} subtitle={t.recS} aside={isMarquee && <span className="text-sm text-muted">{t.recHint}</span>} />
      <Reveal>
        {isMarquee ? (
          <Marquee label={t.recT}>{cards}</Marquee>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">{cards}</div>
        )}
      </Reveal>
    </Section>
  );
}
