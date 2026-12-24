import type { Metadata } from "next";
import type { ReactNode } from "react";
import { L, T } from "@/content/LanguageProvider";
import { machines, machinesGroup, setupGroups, type SetupGroup } from "@/data/setup";
import type { Localized } from "@/types/content";
import { SubNav } from "@/components/layout/SubNav";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRightIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Setup",
  description: "The machines, editors and tools Maurício Aquino uses every day to code, test APIs and ship projects.",
  alternates: { canonical: "/setup" },
};

const mainBadge = "rounded-[4px] bg-badge px-1.5 py-0.5 font-mono text-[10px] text-accent";

type SetupBlockProps = {
  title: Localized;
  subtitle: Localized;
  children: ReactNode;
};

function SetupBlock({ title, subtitle, children }: SetupBlockProps) {
  return (
    <Reveal as="div" className="grid gap-6 border-t border-line py-12 lg:grid-cols-[252px_1fr]">
      <div className="flex flex-col gap-2">
        <h2 className="m-0 font-mono text-[22px] font-medium text-ink">
          <L value={title} />
        </h2>
        <p className="m-0 max-w-[24ch] text-sm leading-[1.6] text-muted">
          <L value={subtitle} />
        </p>
      </div>
      {children}
    </Reveal>
  );
}

type SetupListProps = {
  group: SetupGroup;
};

function SetupList({ group }: SetupListProps) {
  return (
    <ul className="m-0 list-none border-b border-line p-0">
      {group.items.map((item) => (
        <li key={item.name} className="grid gap-x-6 gap-y-1 border-t border-line px-2 py-4 sm:grid-cols-[200px_1fr_auto] sm:items-center">
          <span className="flex items-center gap-2.5 text-[15px] font-medium text-ink">
            {item.href ? (
              <a href={item.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 border-b border-faint text-ink">
                {item.name}
                <ArrowUpRightIcon />
              </a>
            ) : (
              item.name
            )}
            {item.main && (
              <span className={mainBadge}>
                <T k="setupMain" />
              </span>
            )}
          </span>
          <span className="text-sm text-body">
            <L value={item.description} />
          </span>
          <span className="font-mono text-[11px] text-faint sm:text-right">
            <L value={item.tag} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function SetupPage() {
  return (
    <>
      <SubNav back={<T k="setupBack" />} />
      <main className="mx-auto max-w-[1048px] px-6 pt-20 pb-24">
        <div className="flex flex-col gap-5 pb-14">
          <span className="enter d1 font-mono text-xs text-accent">
            <T k="setupKicker" />
          </span>
          <h1 className="enter d2 m-0 text-[clamp(52px,7vw,76px)] leading-none font-bold tracking-[-0.045em] text-ink">
            <T k="setupT" />
          </h1>
          <p className="enter d3 m-0 max-w-[52ch] text-[17px] leading-[1.7] text-body">
            <T k="setupS" />
          </p>
        </div>

        <SetupBlock title={machinesGroup.title} subtitle={machinesGroup.subtitle}>
          <div className="grid gap-4 sm:grid-cols-2">
            {machines.map((machine) => (
              <div key={machine.kind.en} className="flex flex-col gap-5 rounded-2xl border border-line-strong bg-surface p-[22px]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[11px] text-muted">
                      <L value={machine.kind} />
                    </span>
                    <span className="text-[19px] font-semibold text-ink">
                      <L value={machine.name} />
                    </span>
                  </div>
                  {machine.main && (
                    <span className={mainBadge}>
                      <T k="setupMain" />
                    </span>
                  )}
                </div>
                <dl className="m-0 grid grid-cols-[90px_1fr] gap-y-2.5 text-sm">
                  {machine.specs.map((spec) => (
                    <div key={spec.label} className="contents">
                      <dt className="font-mono text-[11px] leading-[20px] text-faint">{spec.label}</dt>
                      <dd className="m-0 text-text">
                        <L value={spec.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="m-0 text-sm leading-[1.6] text-body">
                  <L value={machine.note} />
                </p>
              </div>
            ))}
          </div>
        </SetupBlock>

        {setupGroups.map((group) => (
          <SetupBlock key={group.title.en} title={group.title} subtitle={group.subtitle}>
            <SetupList group={group} />
          </SetupBlock>
        ))}

        <p className="m-0 pt-10 text-xs text-muted">
          <T k="setupUpdated" />
        </p>
      </main>
    </>
  );
}
