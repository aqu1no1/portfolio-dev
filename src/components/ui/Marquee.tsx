import type { ReactNode } from "react";

export function Marquee({ label, children }: { label: string; children: ReactNode[] }) {
  return (
    <div
      role="region"
      aria-label={label}
      className="marquee-wrap mx-[calc(50%-50vw)] overflow-hidden pt-2 pb-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div className="marquee-track animate-marquee flex w-max motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center">
        {children.map((child, i) => (
          <div key={i} className="flex w-[min(440px,82vw)] flex-none box-content pr-5">
            {child}
          </div>
        ))}
        {children.map((child, i) => (
          <div key={`copy-${i}`} aria-hidden="true" inert className="flex w-[min(440px,82vw)] flex-none box-content pr-5 motion-reduce:hidden">
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
