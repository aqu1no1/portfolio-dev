"use client";

import Image from "next/image";
import { useLanguage } from "@/content/LanguageProvider";
import { recommendations, type Recommendation } from "@/data/recommendations";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { Tag } from "@/components/ui/Tag";
import { ArrowUpRightIcon } from "@/components/ui/icons";

const MARQUEE_MIN = 4;

function RecommendationCard({ rec }: { rec: Recommendation }) {
  const { l } = useLanguage();
  return (
    <article className="lift box-border flex min-h-[340px] w-full flex-col gap-[18px] rounded-[20px] border border-line bg-surface p-7">
      <Tag className="self-start px-3 py-1">{l(rec.context)}</Tag>
      <p className="m-0 grow whitespace-pre-line text-[17px] leading-relaxed text-text">“{l(rec.comment)}”</p>
      <div className="flex items-center gap-3 border-t border-line pt-4">
        <div className="relative flex size-[46px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-badge text-sm font-semibold text-badge-ink">
          {rec.photo ? <Image src={rec.photo} alt={rec.name} fill sizes="46px" className="object-cover" /> : rec.initials}
        </div>
        <div className="flex min-w-0 flex-col">
          <a
            href={rec.linkedin}
            target="_blank"
            rel="noopener"
            aria-label={`${rec.name} · LinkedIn`}
            className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline"
          >
            {rec.name}
            <ArrowUpRightIcon />
          </a>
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
