"use client";

import type { ReactNode } from "react";

export function Gallery<T>({ items, index, onSelect, renderMain, renderThumb, thumbLabel }: {
  items: T[];
  index: number;
  onSelect: (i: number) => void;
  renderMain: (item: T) => ReactNode;
  renderThumb: (item: T, i: number) => ReactNode;
  thumbLabel: (item: T) => string;
}) {
  return (
    <div className="flex flex-col gap-3 p-5">
      <div
        key={index}
        className="relative flex aspect-[4/3] animate-in items-center justify-center overflow-hidden rounded-[14px] border border-line bg-bg fade-in-0 duration-300"
      >
        {renderMain(items[index])}
      </div>
      {items.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onSelect(i)}
              aria-label={thumbLabel(item)}
              aria-pressed={i === index}
              className={`relative flex aspect-square cursor-pointer items-center justify-center overflow-hidden rounded-[10px] border-2 bg-bg p-0 font-mono text-[10px] text-faint ${
                i === index ? "border-accent" : "border-line"
              }`}
            >
              {renderThumb(item, i)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
