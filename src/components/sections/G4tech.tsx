import Image from "next/image";
import { L, T } from "@/content/LanguageProvider";
import { g4tech } from "@/data/work";
import { Section } from "@/components/ui/Section";
import { headingClass } from "@/components/ui/SectionHeader";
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

        <div className="lift flex flex-col gap-6 rounded-[18px] border border-line bg-surface p-7">
          <span className="font-mono text-xs text-muted">
            <T k="careerPath" />
          </span>
          <ol className="m-0 flex list-none flex-col p-0">
            <li className="grid grid-cols-[20px_1fr] gap-4">
              <div className="flex flex-col items-center">
                <span className="mt-1.5 size-3 rounded-full border-2 border-faint" />
                <span className="mt-1 w-0.5 grow bg-line-strong" />
              </div>
              <div className="flex flex-col gap-1 pb-6">
                <span className="font-mono text-xs text-muted">
                  <T k="sep25" />
                </span>
                <span className="font-semibold text-text">
                  <T k="gIntern" />
                </span>
                <span className="text-sm text-muted">
                  <T k="gInternD" />
                </span>
              </div>
            </li>
            <li className="grid grid-cols-[20px_1fr] gap-4">
              <div className="flex flex-col items-center">
                <span className="animate-pulse-accent mt-1.5 size-3 rounded-full bg-accent" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-muted">
                    {g4tech.promotedOn ? (
                      <L value={g4tech.promotedOn} />
                    ) : (
                      <>
                        [<T k="monthYear" />]
                      </>
                    )}
                  </span>
                  <span className="rounded-full bg-badge px-2 py-0.5 font-mono text-[11px] text-badge-ink">
                    <T k="promoted" />
                  </span>
                </div>
                <span className="font-semibold text-ink">
                  <T k="gRole" />
                </span>
                <span className="text-sm text-muted">
                  <T k="gJrD" />
                </span>
              </div>
            </li>
          </ol>
          <div className="grid grid-cols-3 gap-2.5 border-t border-line pt-1">
            {g4tech.areas.map((area) => (
              <div key={area.title} className="flex flex-col gap-0.5 pt-4">
                <span className="text-[15px] font-semibold text-ink">{area.title}</span>
                <span className="text-xs text-muted">{area.note}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
