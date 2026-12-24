"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/content/LanguageProvider";
import { handsOn, subjects, tcc } from "@/data/mechatronics";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { ExternalIcon } from "@/components/ui/icons";
import { TccModal } from "@/components/projects/TccModal";

export function Mechatronics() {
  const { t, l } = useLanguage();
  const [tccOpen, setTccOpen] = useState(false);
  const cover = tcc.photos[0];

  return (
    <Section id="mechatronics">
      <SectionHeader title={t.mechT} subtitle="Etec Lauro Gomes · São Bernardo do Campo, SP · 2020 – 2021" />

      <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-5">
        <div className="lift flex flex-col gap-[18px] rounded-[18px] border border-line bg-surface p-7">
          <span className="font-mono text-xs text-muted">{t.studied}</span>
          <div className="flex flex-wrap gap-2">
            {subjects.map((subject, i) => (
              <span
                key={subject.en}
                className={`chip-hover rounded-lg border px-3 py-1.5 text-sm ${
                  i === 0 ? "border-accent bg-accent font-semibold text-bg" : "border-line bg-transparent text-body"
                }`}
              >
                {l(subject)}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2.5 text-sm text-muted">
            <span className="size-2.5 shrink-0 rounded-[3px] bg-accent" />
            {t.progNote}
          </div>
          <div className="flex flex-col gap-2.5 border-t border-line pt-4">
            <span className="font-mono text-xs text-muted">{t.handsOn}</span>
            <div className="flex flex-wrap gap-2">
              {handsOn.map((item) => (
                <Tag key={item} variant="chip">
                  {item}
                </Tag>
              ))}
            </div>
          </div>
        </div>
        <div className="lift flex flex-col justify-center gap-3.5 rounded-[18px] border border-line bg-surface p-7">
          <span className="font-mono text-xs text-accent">{t.quoteLabel}</span>
          <p className="m-0 text-[clamp(20px,2.4vw,26px)] leading-[1.35] font-medium tracking-[-0.01em] text-ink">{t.quote}</p>
        </div>
      </Reveal>

      <Reveal>
        <button
          type="button"
          onClick={() => setTccOpen(true)}
          aria-label={t.openPrevAria}
          className="lift grid w-full cursor-pointer grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] overflow-hidden rounded-[20px] border border-line bg-surface p-0 text-left text-inherit"
        >
          <div className="relative min-h-[260px] overflow-hidden border-line md:max-h-[360px] md:border-r">
            <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 760px) 100vw, 560px" className="shot object-cover" />
          </div>
          <div className="flex flex-col justify-center gap-3.5 p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-badge px-2.5 py-[3px] font-mono text-xs text-badge-ink">{t.tccBadge}</span>
              <span className="font-mono text-xs text-muted">{tcc.year}</span>
            </div>
            <span className="text-[clamp(22px,2.6vw,30px)] leading-[1.15] font-bold tracking-[-0.02em] text-ink">{tcc.title}</span>
            <span className="text-[15px] text-muted">{t.hovShort}</span>
            <span className="text-sm text-body">{t.hovRoleShort}</span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
              {t.openPrev}
              <ExternalIcon />
            </span>
          </div>
        </button>
      </Reveal>

      <TccModal isOpen={tccOpen} onClose={() => setTccOpen(false)} />
    </Section>
  );
}
