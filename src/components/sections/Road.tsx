"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/content/LanguageProvider";
import { road } from "@/data/road";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

const WIDTH = 1160;
const HEIGHT = 300;
const PAD_X = 90;

const points = road.map((stop, i) => ({
  x: PAD_X + (i * (WIDTH - PAD_X * 2)) / (road.length - 1),
  y: stop.y,
}));

function curve(pts: { x: number; y: number }[]) {
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

const path = curve(points);
const last = road.length - 1;

export function Road() {
  const { t, l } = useLanguage();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(last);
  const stop = road[index];
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const x = (points[index].x / WIDTH) * element.scrollWidth;
    element.scrollTo({ left: x - element.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
  }, [index, reduce]);

  return (
    <Section id="road">
      <SectionHeader title={t.roadT} subtitle={t.roadS} />

      <Reveal>
        <div ref={track} className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="block h-auto w-full min-w-[1000px] overflow-visible"
            role="group"
            aria-label={t.roadT}
          >
            <motion.path
              d={path}
              fill="none"
              stroke="#58a6ff"
              strokeWidth="2"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
            />
            <path d={`M ${points[0].x - 16} ${points[0].y - 4} l 12 -2 l -5 10 z`} fill="#58a6ff" transform={`rotate(-20 ${points[0].x} ${points[0].y})`} />
            {road.map((s, i) => {
              const p = points[i];
              const selected = i === index;
              const isLast = i === last;
              return (
                <g
                  key={s.year}
                  role="button"
                  tabIndex={0}
                  aria-pressed={selected}
                  aria-label={`${s.year} · ${l(s.label)}`}
                  onClick={() => setIndex(i)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setIndex(i)}
                  className="cursor-pointer outline-none"
                >
                  <circle cx={p.x} cy={p.y} r="26" fill="transparent" />
                  {isLast ? (
                    <circle cx={p.x} cy={p.y} r="12" fill="#58a6ff" style={{ filter: "drop-shadow(0 0 10px #58a6ff)" }} />
                  ) : (
                    <circle cx={p.x} cy={p.y} r="8" fill={selected ? "#58a6ff" : "#000"} stroke="#58a6ff" strokeWidth="2" />
                  )}
                  <text x={p.x} y={p.y + 36} textAnchor="middle" className="fill-accent font-mono text-[11px]">
                    {s.year}
                  </text>
                  <text
                    x={p.x}
                    y={p.y + 58}
                    textAnchor="middle"
                    className={`text-[13px] ${selected ? "fill-ink" : "fill-body"}`}
                  >
                    {l(s.label)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </Reveal>

      <Reveal className="flex flex-col items-start justify-between gap-5 rounded-2xl sm:flex-row sm:items-center sm:gap-6 border border-line-strong bg-surface px-[26px] py-6">
        <div key={index} className="flex animate-in flex-col gap-1.5 fade-in-0 duration-300" aria-live="polite">
          <span className="font-mono text-xs text-accent">{stop.year}</span>
          <span className="text-[20px] font-semibold tracking-[-0.01em] text-ink">{l(stop.title)}</span>
          <span className="text-[15px] text-body">{l(stop.description)}</span>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label={t.roadPrev}
            onClick={() => setIndex((i) => (i - 1 + road.length) % road.length)}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-line-strong text-sm text-text hover:border-accent"
          >
            ←
          </button>
          <button
            type="button"
            aria-label={t.roadNext}
            onClick={() => setIndex((i) => (i + 1) % road.length)}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-line-strong text-sm text-text hover:border-accent"
          >
            →
          </button>
        </div>
      </Reveal>
    </Section>
  );
}
