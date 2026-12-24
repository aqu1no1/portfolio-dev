"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/content/LanguageProvider";
import { unect } from "@/data/work";
import { events } from "@/data/events";
import { Section } from "@/components/ui/Section";
import { headingClass } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { Lightbox } from "@/components/ui/Lightbox";

export function Unect() {
  const { t, l } = useLanguage();
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const current = photoIndex === null ? null : events[photoIndex];

  return (
    <Section id="unect" divider={false}>
      <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-10">
        <div className="flex flex-col gap-5">
          <Image src={unect.logo.src} alt={unect.logo.alt} width={72} height={72} className="block size-[72px] rounded-2xl" />
          <h2 className={headingClass}>Unect Jr.</h2>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-semibold text-text">{t.uRole}</span>
            <span className="font-mono text-xs text-muted">
              {t.since} · {t.partTime} · {t.hybrid}
            </span>
          </div>
          <p className="m-0 max-w-[46ch] text-muted">{t.uDesc}</p>
          <div className="flex flex-wrap gap-2">
            {unect.tags.map((tag) => (
              <Tag key={tag} variant="chip">
                {tag}
              </Tag>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {unect.whatIDo.map((card) => (
            <div key={card.path} className="lift flex flex-col gap-2 rounded-2xl border border-line bg-surface p-[22px]">
              <span className="font-mono text-xs text-accent">{card.path}</span>
              <span className="font-semibold text-ink">{l(card.title)}</span>
              <span className="text-sm text-muted">{l(card.description)}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="flex flex-col gap-5 pt-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs text-accent">~/unect/events</span>
            <span className="text-2xl font-bold tracking-[-0.02em] text-ink">{t.eventsT}</span>
          </div>
          <span className="text-sm text-muted">{t.eventsHint}</span>
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,240px),1fr))] gap-3.5">
          {events.map((event, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setPhotoIndex(i)}
              aria-label={`${t.enlarge}: ${l(event.title)}`}
              className="lift flex cursor-pointer flex-col overflow-hidden rounded-[14px] border border-line bg-surface p-0 text-left"
            >
              <div className="h-[220px] w-full overflow-hidden">
                <div className="shot relative flex h-full items-center justify-center bg-surface-2 font-mono text-xs text-faint">
                  {event.photo ? (
                    <Image src={event.photo.src} alt={event.photo.alt} fill sizes="(max-width: 760px) 100vw, 360px" className="object-cover" />
                  ) : (
                    t.photoPh
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-0.5 px-4 py-3.5">
                <span className="text-[15px] font-semibold text-ink">{l(event.title)}</span>
                <span className="font-mono text-xs text-muted">{l(event.date)}</span>
              </div>
            </button>
          ))}
        </div>
      </Reveal>

      <Lightbox
        index={photoIndex}
        count={events.length}
        onChange={setPhotoIndex}
        onClose={() => setPhotoIndex(null)}
        label={t.eventPhoto}
        title={current && l(current.title)}
        caption={current && `${l(current.date)} · ${l(current.caption)}`}
      >
        {current?.photo ? (
          <Image src={current.photo.src} alt={current.photo.alt} fill sizes="920px" className="object-contain" />
        ) : (
          t.photoPh
        )}
      </Lightbox>
    </Section>
  );
}
