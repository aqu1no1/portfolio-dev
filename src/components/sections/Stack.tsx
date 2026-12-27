import Link from "next/link";
import { L, T } from "@/content/LanguageProvider";
import { setupTags, stackRows } from "@/data/stack";
import { Section } from "@/components/ui/Section";
import { monoHeadingClass } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedIcon } from "@/components/ui/AnimatedIcon";
import { TechIcon } from "@/components/ui/TechIcon";

export function Stack() {
  return (
    <Section id="stack" className="lg:flex-row lg:gap-16">
      <Reveal className="flex flex-col gap-4 lg:w-[220px] lg:shrink-0">
        <h2 className={monoHeadingClass}>
          <T k="stackT" />
        </h2>
        <p className="m-0 text-sm leading-[1.6] text-muted">
          <T k="stackS" />
        </p>
      </Reveal>

      <div className="flex min-w-0 grow flex-col gap-11">
        <Reveal as="div">
          <dl className="m-0 border-b border-line">
            {stackRows.map((row) => (
              <div
                key={row.title.en}
                className="grid grid-cols-1 gap-2 border-t border-line py-4 sm:grid-cols-[165px_1fr] sm:items-center"
              >
                <dt className="font-mono text-[11px] tracking-wide text-muted">
                  <L value={row.title} />
                </dt>
                <dd className={`m-0 flex flex-wrap gap-x-[22px] gap-y-2 ${row.dim ? "text-muted" : "text-text"}`}>
                  {row.items.map((item) => (
                    <span key={item.name} className="inline-flex items-center gap-2 text-[15px]">
                      <TechIcon name={item.icon} className={row.dim ? "text-faint" : "text-muted"} />
                      {item.name}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal>
          <Link
            href="/setup"
            className="lift group flex flex-wrap items-center gap-6 rounded-[20px] border border-line-strong bg-surface p-[26px] text-inherit hover:text-inherit"
          >
            <span className="flex size-[52px] shrink-0 items-center justify-center rounded-xl bg-badge text-accent">
              <AnimatedIcon name="terminal" size={24} />
            </span>
            <div className="flex min-w-[240px] grow flex-col gap-1.5">
              <span className="text-[17px] font-semibold text-ink">
                <T k="setupCardT" />
              </span>
              <span className="text-sm text-body">
                <T k="setupCardS" />
              </span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {setupTags.map((tag) => (
                  <span key={tag.en} className="rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[10px] text-body">
                    <L value={tag} />
                  </span>
                ))}
              </div>
            </div>
            <span className="font-mono text-sm text-accent transition-transform group-hover:translate-x-1">
              <T k="setupCardBtn" /> →
            </span>
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
