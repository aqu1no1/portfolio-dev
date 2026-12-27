"use client";

import Image from "next/image";
import { useLanguage } from "@/content/LanguageProvider";
import type { ProjectCover as Cover } from "@/types/project";

const glow = "bg-[radial-gradient(ellipse_at_50%_100%,rgba(88,166,255,0.22),transparent_70%)]";

type CoverOf<T extends Cover["type"]> = Extract<Cover, { type: T }>;

function DevicesCover({ cover }: { cover: CoverOf<"devices"> }) {
  return (
    <div className={`shot absolute inset-0 overflow-hidden ${glow}`}>
      <div
        className={`absolute top-6 overflow-hidden rounded-t-[10px] border border-line-strong bg-surface-2 shadow-2xl ${cover.app ? "left-[6%] w-[74%]" : "inset-x-[10%]"}`}
      >
        <div className="flex h-6 items-center gap-1.5 border-b border-line-strong px-3">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
        </div>
        <Image
          src={cover.web.src}
          alt={cover.web.alt}
          width={cover.web.width}
          height={cover.web.height}
          sizes="(max-width: 760px) 80vw, 440px"
          className="block h-auto w-full"
        />
      </div>
      {cover.app && (
        <div className="absolute top-11 right-[6%] w-[112px] overflow-hidden rounded-t-[18px] border-[3px] border-b-0 border-[#2b2b2b] bg-black shadow-2xl">
          <Image src={cover.app.src} alt={cover.app.alt} width={cover.app.width} height={cover.app.height} sizes="112px" className="block h-auto w-full" />
        </div>
      )}
    </div>
  );
}

function ChatCover({ cover }: { cover: CoverOf<"chat"> }) {
  const { l } = useLanguage();
  return (
    <div className={`shot absolute inset-0 flex items-center justify-center px-5 ${glow}`}>
      <div className="flex w-full max-w-[400px] items-end gap-2.5">
        <Image src={cover.avatar} alt="" width={32} height={32} className="size-8 shrink-0 rounded-full" />
        <div className="min-w-0 grow rounded-2xl rounded-bl-[4px] border border-[#24384d] bg-[#182533] px-3.5 py-2.5 text-xs leading-[1.55] text-text shadow-2xl">
          <span className="block font-semibold text-accent">{cover.sender}</span>
          <span className="block font-semibold text-ink">{l(cover.heading)}</span>
          {cover.lines.map((line) => (
            <span key={l(line)} className="block truncate">
              {l(line)}
            </span>
          ))}
          <span className="flex items-center justify-between gap-3">
            <span className="text-accent underline">{l(cover.action)}</span>
            <span className="text-[10px] text-muted">{cover.time}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProjectCover({ cover }: { cover: Cover }) {
  switch (cover.type) {
    case "image":
      return (
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(max-width: 760px) 100vw, 580px"
          className="shot object-cover object-[center_40%]"
        />
      );
    case "devices":
      return <DevicesCover cover={cover} />;
    case "chat":
      return <ChatCover cover={cover} />;
  }
}
