import { L, T } from "@/content/LanguageProvider";
import { now, nowUpdatedAt } from "@/data/now";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function Now() {
  return (
    <Section id="now">
      <SectionHeader
        title={<T k="nowT" />}
        subtitle={<T k="nowS" />}
        aside={
          <span className="inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1.5 font-mono text-[11px] text-body">
            <span className="size-1.5 rounded-full bg-live" />
            <T k="nowUpdated" /> <L value={nowUpdatedAt} />
          </span>
        }
      />
      <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4">
        {now.map((card) => (
          <div key={card.label.en} className="lift flex flex-col gap-5 rounded-2xl border border-line-strong bg-surface p-[22px]">
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-lg bg-badge font-mono text-sm text-accent">
                {card.icon}
              </span>
              <span className="font-mono text-[13px] text-body">
                <L value={card.label} />
              </span>
            </div>
            <div className="flex flex-col gap-3.5">
              {card.items.map((item, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <span className="text-[15px] font-medium text-ink">
                    <L value={item.title} />
                  </span>
                  <span className="text-xs text-muted">
                    <L value={item.note} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
