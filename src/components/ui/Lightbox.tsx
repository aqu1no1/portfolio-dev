"use client";

import { Modal } from "@heroui/react";
import type { KeyboardEvent, ReactNode } from "react";
import { useLanguage } from "@/content/LanguageProvider";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

const navButton =
  "flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-surface text-text hover:border-accent";

export function Lightbox({ index, count, onChange, onClose, label, title, caption, children }: {
  index: number | null;
  count: number;
  onChange: (index: number) => void;
  onClose: () => void;
  label: string;
  title: ReactNode;
  caption: ReactNode;
  children: ReactNode;
}) {
  const { t } = useLanguage();
  const isOpen = index !== null;
  const current = index ?? 0;
  const prev = () => onChange((current - 1 + count) % count);
  const next = () => onChange((current + 1) % count);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  return (
    <Modal.Backdrop
      isOpen={isOpen}
      onOpenChange={(open) => !open && onClose()}
      className="bg-black/90 backdrop-blur-md"
    >
      <Modal.Container placement="center" className="w-full max-w-none p-4 sm:p-6">
        <Modal.Dialog aria-label={label} className="w-full max-w-none bg-transparent p-0 shadow-none">
          <div onKeyDown={onKeyDown} className="flex items-center justify-center gap-4">
            <button type="button" onClick={prev} aria-label={t.prevPhoto} className={`${navButton} hidden sm:flex`}>
              <ChevronLeftIcon />
            </button>
            <figure className="m-0 flex w-full max-w-[min(920px,calc((100dvh-220px)*1.6))] flex-col gap-3.5 pb-1">
              <div
                key={current}
                className="relative flex aspect-[16/10] animate-in items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface-2 font-mono text-sm text-faint fade-in-0 duration-300"
              >
                {children}
              </div>
              <figcaption className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <span className="text-lg font-semibold text-ink">{title}</span>
                  <span className="text-sm text-muted">{caption}</span>
                </div>
                <span className="font-mono text-[13px] text-muted">
                  {current + 1} / {count}
                </span>
              </figcaption>
              <div className="flex items-center justify-center gap-3">
                <button type="button" onClick={prev} aria-label={t.prevPhoto} className={`${navButton} sm:hidden`}>
                  <ChevronLeftIcon />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-10 cursor-pointer rounded-full border border-line-strong bg-transparent px-[18px] text-sm text-text hover:border-accent"
                >
                  {t.close}
                </button>
                <button type="button" onClick={next} aria-label={t.nextPhoto} className={`${navButton} sm:hidden`}>
                  <ChevronRightIcon />
                </button>
              </div>
            </figure>
            <button type="button" onClick={next} aria-label={t.nextPhoto} className={`${navButton} hidden sm:flex`}>
              <ChevronRightIcon />
            </button>
          </div>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
