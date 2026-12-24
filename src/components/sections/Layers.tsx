"use client";

import { useState } from "react";
import { useLanguage } from "@/content/LanguageProvider";
import { layers, type LayerId } from "@/data/layers";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

const PLANE_GAP = 125;
const LIFT = 40;

export function Layers() {
  const { t, l } = useLanguage();
  const [active, setActive] = useState<LayerId>("api");

  return (
    <Section id="layers">
      <SectionHeader title={t.layersT} subtitle={t.layersS} />
      <Reveal className="grid items-center gap-12 lg:grid-cols-[1fr_556px]">
        <div aria-hidden="true" className="relative mx-auto h-[420px] w-full max-w-[460px] max-sm:scale-[0.82]">
          <span className="absolute top-[22px] left-1/2 h-[300px] w-px -translate-x-1/2 bg-line-strong" />
          <span
            className="packet absolute top-[16px] left-1/2 -ml-[5px] size-[10px] rounded-full bg-accent shadow-[0_0_14px_#58a6ff]"
            style={{ ["--packet-distance" as string]: "300px" }}
          />
          {layers.map((layer, i) => {
            const on = layer.id === active;
            return (
              <div
                key={layer.id}
                onMouseEnter={() => setActive(layer.id)}
                className="absolute left-1/2 h-[180px] w-[320px] -ml-[160px]"
                style={{ top: 30 + i * PLANE_GAP, zIndex: on ? layers.length + 1 : i }}
              >
                <div
                  className={`flex size-full items-center justify-center rounded-[28px] border font-mono text-[15px] transition-all duration-500 ${
                    on
                      ? "border-accent bg-[#0e1726] text-accent shadow-[0_0_60px_-8px_rgba(88,166,255,0.75)]"
                      : "border-line-strong bg-surface text-faint"
                  }`}
                  style={{
                    transform: `translateY(${on ? -LIFT : 0}px) rotateX(60deg) rotateZ(-33deg)`,
                    transformOrigin: "center",
                  }}
                >
                  {layer.code}
                </div>
              </div>
            );
          })}
        </div>

        <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
          {layers.map((layer) => {
            const on = layer.id === active;
            return (
              <li
                key={layer.id}
                onMouseEnter={() => setActive(layer.id)}
                onFocus={() => setActive(layer.id)}
                tabIndex={0}
                className={`flex cursor-default flex-col gap-2 rounded-2xl border bg-surface px-[22px] py-5 transition-colors outline-none ${
                  on ? "border-accent" : "border-line"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[19px] font-semibold text-ink">{l(layer.title)}</span>
                  <span className={`font-mono text-xs ${on ? "text-accent" : "text-faint"}`}>{layer.code}</span>
                </div>
                <span className="text-[15px] text-body">{l(layer.description)}</span>
                <span className="font-mono text-[11px] text-faint">{layer.stack.join(" · ")}</span>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
