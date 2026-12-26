"use client";

import { useState } from "react";
import { useLanguage } from "@/content/LanguageProvider";
import { projects } from "@/data/projects";
import type { Project } from "@/types/project";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { StackTags } from "@/components/projects/StackTags";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ExternalIcon } from "@/components/ui/icons";

const openButton =
  "cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-accent";

const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

/** Props dos itens da seção de projetos. */
type ProjectItemProps = {
  /** Projeto exibido. */
  project: Project;
  /** Abre o modal com os detalhes do projeto. */
  onOpen: (project: Project) => void;
};

function FeaturedCard({ project, onOpen }: ProjectItemProps) {
  const { t, l } = useLanguage();
  return (
    <article className="lift relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative h-[200px] overflow-hidden border-b border-line">
        {project.cover && <ProjectCover cover={project.cover} />}
      </div>
      <div className="flex grow flex-col gap-4 p-6">
        <span className="inline-flex items-center gap-2 self-start rounded-[5px] border border-line-strong px-2 py-0.5 font-mono text-[11px] text-text">
          {project.live && <span className="animate-pulse-live size-1.5 rounded-full bg-live" />}
          {l(project.badge)}
        </span>
        <h3 className="m-0 text-[19px] font-semibold tracking-[-0.01em] text-ink">
          <button type="button" aria-haspopup="dialog" onClick={() => onOpen(project)} className={openButton}>
            {l(project.name)}
          </button>
        </h3>
        <p className="m-0 text-[15px] leading-[1.65] text-body">{l(project.description)}</p>
        <StackTags stack={project.stack} />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          <span aria-hidden="true" className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
            {t.projOpen}
            <ExternalIcon />
          </span>
          <ProjectLinks links={project.links} />
        </div>
      </div>
    </article>
  );
}

function ProjectRow({ project, onOpen }: ProjectItemProps) {
  const { t, l } = useLanguage();
  return (
    <Reveal as="li" className="group relative grid gap-x-10 gap-y-3 border-t border-line py-7 md:grid-cols-[368px_1fr]">
      <div className="flex flex-col gap-2.5">
        <h3 className="m-0 text-[17px] font-semibold text-ink group-hover:text-accent">
          <button type="button" aria-haspopup="dialog" onClick={() => onOpen(project)} className={openButton}>
            {l(project.name)}
          </button>
        </h3>
        <span className="font-mono text-[11px] text-muted">{l(project.role)}</span>
      </div>
      <div className="flex flex-col gap-3">
        <p className="m-0 text-[15px] text-body">{l(project.description)}</p>
        <StackTags stack={project.stack} />
        <span aria-hidden="true" className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
          {t.projOpen}
          <ExternalIcon />
        </span>
      </div>
    </Reveal>
  );
}

/**
 * Seção de projetos da home: cards em destaque e, abaixo, a lista dos demais.
 *
 * O card inteiro abre o modal com os detalhes; os links externos continuam indo direto para o repositório.
 * O último projeto aberto fica guardado para o conteúdo não sumir durante a animação de fechar.
 *
 * @example
 * ```tsx
 * <Projects />
 * ```
 */
export function Projects() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(projects[0]);
  const [isOpen, setIsOpen] = useState(false);

  const open = (project: Project) => {
    setSelected(project);
    setIsOpen(true);
  };

  return (
    <Section id="projects">
      <SectionHeader mono title={t.projT} subtitle={t.projS} />
      <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-4">
        {featured.map((project) => (
          <FeaturedCard key={project.id} project={project} onOpen={open} />
        ))}
      </Reveal>
      <ul className="m-0 -mt-2 list-none p-0">
        {rest.map((project) => (
          <ProjectRow key={project.id} project={project} onOpen={open} />
        ))}
      </ul>
      <ProjectModal key={selected.id} project={selected} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </Section>
  );
}
