"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/content/LanguageProvider";
import { tcc } from "@/data/mechatronics";
import { Dialog } from "@/components/ui/Dialog";
import { Gallery } from "@/components/ui/Gallery";
import { Tag } from "@/components/ui/Tag";

export function TccModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);

  const close = () => {
    onClose();
    setIndex(0);
  };

  const facts = [
    [t.kRole, t.hovRole],
    [t.kTeam, tcc.team],
    [t.kAdv, tcc.advisors],
    [t.kSpecs, tcc.specs],
  ];

  return (
    <Dialog
      isOpen={isOpen}
      onClose={close}
      label={t.tccDialog}
      maxWidth="max-w-[980px]"
      header={<span className="font-mono text-xs text-muted">{tcc.meta}</span>}
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))]">
        <Gallery
          items={tcc.photos}
          index={index}
          onSelect={setIndex}
          renderMain={(photo) => (
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 480px" className="object-contain" />
          )}
          renderThumb={(photo) => <Image src={photo.src} alt="" fill sizes="120px" className="object-cover" />}
          thumbLabel={(photo) => `${t.showPhoto}: ${photo.alt}`}
        />
        <div className="flex flex-col gap-4 p-7">
          <span className="text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-ink">{tcc.title}</span>
          <p className="m-0 text-body">{t.hovLong}</p>
          <dl className="m-0 grid grid-cols-[104px_1fr] gap-x-4 gap-y-2 text-sm">
            {facts.map(([key, value]) => (
              <div key={key} className="contents">
                <dt className="font-mono text-muted">{key}</dt>
                <dd className="m-0 text-body">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2">
            {tcc.tags.map((tag) => (
              <Tag key={tag} className="py-1">
                {tag}
              </Tag>
            ))}
          </div>
          <div className="mt-auto flex flex-wrap gap-2.5">
            <a
              href={tcc.paper}
              target="_blank"
              rel="noopener"
              className="btn btn-primary inline-flex min-h-11 items-center rounded-[10px] bg-accent px-[18px] text-sm font-semibold text-bg hover:text-bg"
            >
              {t.readPdf}
            </a>
            <a
              href={tcc.repo}
              target="_blank"
              rel="noopener"
              className="btn btn-ghost inline-flex min-h-11 items-center rounded-[10px] border border-line-strong px-[18px] text-sm"
            >
              {t.viewRepo}
            </a>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
