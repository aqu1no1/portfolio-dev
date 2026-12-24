import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export const headingClass = "m-0 text-[clamp(34px,4.6vw,52px)] leading-[1.05] font-bold tracking-[-0.035em] text-ink";
export const monoHeadingClass = "m-0 font-mono text-[clamp(24px,2.4vw,28px)] leading-[1.15] font-medium text-ink";

type SectionHeaderProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  aside?: ReactNode;
  mono?: boolean;
  children?: ReactNode;
};

export function SectionHeader({ title, subtitle, aside, mono = false, children }: SectionHeaderProps) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-6">
      <div className="flex flex-col gap-3">
        <h2 className={mono ? monoHeadingClass : headingClass}>{title}</h2>
        {subtitle && <p className="m-0 max-w-[60ch] text-[15px] text-muted">{subtitle}</p>}
        {children}
      </div>
      {aside}
    </Reveal>
  );
}
