"use client";

import { useLanguage } from "@/content/LanguageProvider";
import type { ProjectLink } from "@/types/project";
import { ArrowUpRightIcon } from "@/components/ui/icons";

/** Props do componente ProjectLinks. */
type ProjectLinksProps = {
  /** Links externos do projeto. */
  links: ProjectLink[];
};

/**
 * Links externos de um projeto, abertos em nova aba.
 *
 * Não renderiza nada quando a lista está vazia. Fica acima da área clicável do card, então o link abre o
 * repositório em vez do modal.
 *
 * @example
 * ```tsx
 * <ProjectLinks links={project.links} />
 * ```
 */
export function ProjectLinks({ links }: ProjectLinksProps) {
  const { l } = useLanguage();
  if (links.length === 0) return null;
  return (
    <div className="relative z-10 flex flex-wrap gap-5 text-sm font-medium">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1.5 text-ink hover:text-accent"
        >
          {l(link.label)}
          <ArrowUpRightIcon />
        </a>
      ))}
    </div>
  );
}
