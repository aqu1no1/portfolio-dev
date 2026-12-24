import type { ReactNode } from "react";
import { T } from "@/content/LanguageProvider";
import { ArrowUpRightIcon } from "./icons";

/** Props do componente ProfileLink. */
type ProfileLinkProps = {
  /** Endereço do perfil externo. */
  href: string;
  /** Indica que os números da seção são de exemplo. */
  isSample: boolean;
  /** Texto do link. */
  children: ReactNode;
};

/**
 * Link para um perfil externo, usado no cabeçalho das seções de estatísticas.
 *
 * Abre em nova aba. Quando os dados são de exemplo, mostra um selo de aviso antes do link.
 *
 * @example
 * ```tsx
 * <ProfileLink href={stats.profileUrl} isSample={stats.isSample}>
 *   @{stats.username}
 * </ProfileLink>
 * ```
 */
export function ProfileLink({ href, isSample, children }: ProfileLinkProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {isSample && (
        <span className="rounded-full border border-dashed border-line-strong px-2.5 py-[3px] font-mono text-[11px] text-muted">
          <T k="sample" />
        </span>
      )}
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="btn btn-ghost inline-flex min-h-11 items-center gap-1.5 rounded-[10px] border border-line-strong px-[18px] text-sm text-ink"
      >
        {children}
        <ArrowUpRightIcon />
      </a>
    </div>
  );
}
