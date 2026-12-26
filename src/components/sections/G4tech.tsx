import Image from "next/image";
import { T } from "@/content/LanguageProvider";
import { g4tech } from "@/data/work";
import { Section } from "@/components/ui/Section";
import { headingClass } from "@/components/ui/SectionHeader";
import { CareerPath } from "@/components/ui/CareerPath";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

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
    </Section>
  );
}
