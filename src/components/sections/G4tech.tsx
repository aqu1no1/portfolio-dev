import Image from "next/image";
import { L, T } from "@/content/LanguageProvider";
import { g4tech } from "@/data/work";
import { Section } from "@/components/ui/Section";
import { headingClass } from "@/components/ui/SectionHeader";
import { AnimatedIcon } from "@/components/ui/AnimatedIcon";
import { CareerPath } from "@/components/ui/CareerPath";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

const { aiModule } = g4tech;

export function G4tech() {
  return (
    <Section id="g4tech">
      <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-10">
        <div className="flex flex-col gap-5">
          <Image
            src={g4tech.logo.src}
            alt={g4tech.logo.alt}
            width={72}
            height={72}
            className="block size-[72px] rounded-2xl border border-line"
          />
          <h2 className={headingClass}>G4tech</h2>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-semibold text-text">
              <T k="gRole" />
            </span>
            <span className="font-mono text-xs text-muted">
              <T k="since" /> · <T k="partTime" /> · <T k="onsite" />
            </span>
          </div>
          <p className="m-0 max-w-[46ch] text-muted">
            <T k="gDesc" />
          </p>
          <div className="flex flex-wrap gap-2">
            {g4tech.tags.map((tag) => (
              <Tag key={tag} variant="chip">
                {tag}
              </Tag>
            ))}
          </div>
        </div>

        <CareerPath steps={g4tech.career}>
          <div className="grid grid-cols-3 gap-2.5 border-t border-line pt-1">
            {g4tech.areas.map((area) => (
              <div key={area.title} className="flex flex-col gap-0.5 pt-4">
                <span className="text-[15px] font-semibold text-ink">{area.title}</span>
                <span className="text-xs text-muted">{area.note}</span>
              </div>
            ))}
          </div>
        </CareerPath>
      </Reveal>

      <Reveal className="lift grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-x-12 gap-y-7 rounded-[18px] border border-line bg-surface p-7">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-badge text-accent">
              <AnimatedIcon name="ai" size={20} />
            </span>
            <span className="font-mono text-xs text-muted">
              <L value={aiModule.label} />
            </span>
          </div>
          <h3 className="m-0 text-[22px] font-semibold tracking-[-0.01em] text-ink">
            <L value={aiModule.title} />
          </h3>
          <p className="m-0 text-[15px] leading-[1.65] text-body">
            <L value={aiModule.description} />
          </p>
        </div>
        <dl className="m-0 flex flex-col justify-center gap-4">
          {aiModule.stack.map((group) => (
            <div key={group.title.en} className="flex flex-col gap-2">
              <dt className="font-mono text-xs text-muted">
                <L value={group.title} />
              </dt>
              <dd className="m-0 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Tag key={item} variant="chip">
                    {item}
                  </Tag>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
