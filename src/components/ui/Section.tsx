import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  label?: string;
  divider?: boolean;
};

export function Section({ id, children, className = "", label, divider = true }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`flex flex-col gap-10 py-24 ${divider ? "border-t border-line" : ""} ${className}`}
    >
      {children}
    </section>
  );
}
