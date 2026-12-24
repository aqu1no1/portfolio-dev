"use client";

import { Modal } from "@heroui/react";
import type { ReactNode } from "react";
import { useLanguage } from "@/content/LanguageProvider";
import { CloseIcon } from "./icons";

export function Dialog({ isOpen, onClose, label, header, children, maxWidth = "max-w-[1000px]" }: {
  isOpen: boolean;
  onClose: () => void;
  label: string;
  header: ReactNode;
  children: ReactNode;
  maxWidth?: string;
}) {
  const { t } = useLanguage();
  return (
    <Modal.Backdrop
      isOpen={isOpen}
      onOpenChange={(open) => !open && onClose()}
      className="bg-black/85 backdrop-blur-md"
    >
      <Modal.Container placement="center" scroll="inside" className="p-4 sm:p-6">
        <Modal.Dialog
          aria-label={label}
          className={`flex max-h-[calc(100dvh-48px)] w-full ${maxWidth} flex-col overflow-hidden rounded-[20px] border border-line bg-surface p-0 text-text shadow-none`}
        >
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
            <div className="flex flex-wrap items-center gap-2.5">{header}</div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.close}
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-line-strong bg-transparent text-text hover:border-accent"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="overflow-y-auto">{children}</div>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
