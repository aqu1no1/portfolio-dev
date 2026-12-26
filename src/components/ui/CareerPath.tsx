import type { ReactNode } from "react";
import { L, T } from "@/content/LanguageProvider";
import type { CareerStep } from "@/types/career";

const dots: Record<CareerStep["state"], string> = {
  past: "border-2 border-faint",
  current: "animate-pulse-accent bg-accent",
  next: "border-2 border-dashed border-accent",
};

/** Props do componente CareerPath. */
type CareerPathProps = {
  /** Etapas em ordem cronológica. */
  steps: CareerStep[];
  /** Conteúdo extra no rodapé do card. */
  children?: ReactNode;
};

/**
 * Card com a trajetória em uma empresa, em linha do tempo vertical.
 *
 * O marcador muda pelo `state` da etapa: contorno para as passadas, preenchido e pulsando para a atual
 * e tracejado para a que ainda vai começar.
 *
 * @example
 * ```tsx
 * <CareerPath steps={unect.career} />
 * ```
 */
export function CareerPath({ steps, children }: CareerPathProps) {
  return (
    <div className="lift flex flex-col gap-6 rounded-[18px] border border-line bg-surface p-7">
      <span className="font-mono text-xs text-muted">
        <T k="careerPath" />
      </span>
      <ol className="m-0 flex list-none flex-col p-0">
        {steps.map((step, i) => {
          const isLast = i === steps.length - 1;
          return (
            <li key={step.title.en} className="grid grid-cols-[20px_1fr] gap-4">
              <div className="flex flex-col items-center">
                <span className={`mt-1.5 size-3 rounded-full ${dots[step.state]}`} />
                {!isLast && <span className="mt-1 w-0.5 grow bg-line-strong" />}
              </div>
              <div className={`flex flex-col gap-1 ${isLast ? "" : "pb-6"}`}>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-muted">
                    <L value={step.date} />
                  </span>
                  {step.badge && (
                    <span className="rounded-full bg-badge px-2 py-0.5 font-mono text-[11px] text-badge-ink">
                      <L value={step.badge} />
                    </span>
                  )}
                </div>
                <span className={`font-semibold ${step.state === "past" ? "text-text" : "text-ink"}`}>
                  <L value={step.title} />
                </span>
                <span className="text-sm text-muted">
                  <L value={step.description} />
                </span>
              </div>
            </li>
          );
        })}
      </ol>
      {children}
    </div>
  );
}
