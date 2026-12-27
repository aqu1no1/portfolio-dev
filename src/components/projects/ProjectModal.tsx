"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/content/LanguageProvider";
import type { Project } from "@/types/project";
import { Dialog } from "@/components/ui/Dialog";
import { Gallery } from "@/components/ui/Gallery";
import { ProjectCover } from "./ProjectCover";
import { ProjectLinks } from "./ProjectLinks";
import { StackTags } from "./StackTags";
import { ArrowUpRightIcon } from "@/components/ui/icons";

/** Props do componente ProjectModal. */
type ProjectModalProps = {
  /** Projeto exibido. */
  project: Project;
  /** Controla se o modal está aberto. */
  isOpen: boolean;
  /** Chamado ao fechar pelo botão, pelo fundo ou pela tecla Esc. */
  onClose: () => void;
};

/**
 * Modal com os detalhes de um projeto: imagens, papel, descrição, destaques, tecnologias e links.
 *
 * Com `photos`, mostra uma galeria; sem elas, usa a capa. Projetos sem nenhuma das duas ficam em uma coluna só.
 * Use `key={project.id}` para a galeria recomeçar na primeira imagem ao trocar de projeto.
 *
 * @example
 * ```tsx
 * <ProjectModal key={project.id} project={project} isOpen={isOpen} onClose={() => setIsOpen(false)} />
 * ```
 */
export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const { t, l } = useLanguage();
  const [index, setIndex] = useState(0);
  const hasMedia = Boolean(project.photos ?? project.cover);

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      label={l(project.name)}
      maxWidth={hasMedia ? "max-w-[980px]" : "max-w-[640px]"}
      header={<span className="font-mono text-xs text-muted">{l(project.badge)}</span>}
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))]">
        {project.photos ? (
          <Gallery
            items={project.photos}
            index={index}
            onSelect={setIndex}
            renderMain={(photo) => (
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 100vw, 480px" className="object-contain" />
            )}
            renderThumb={(photo) => <Image src={photo.src} alt="" fill sizes="120px" className="object-cover" />}
            thumbLabel={(photo) => `${t.showPhoto}: ${photo.alt}`}
          />
        ) : (
          project.cover && (
            <div className="p-5">
              <div className="relative h-full min-h-[240px] overflow-hidden rounded-[14px] border border-line">
                <ProjectCover cover={project.cover} />
              </div>
            </div>
          )
        )}
        <div className="flex flex-col gap-4 p-7">
          <span className="text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-ink">{l(project.name)}</span>
          <span className="font-mono text-xs text-muted">{l(project.role)}</span>
          <p className="m-0 text-body">{l(project.description)}</p>
          <ul className="m-0 flex list-disc flex-col gap-2 pl-[18px] text-sm leading-[1.6] text-body marker:text-faint">
            {project.bullets.map((bullet) => (
              <li key={bullet.en}>{l(bullet)}</li>
            ))}
          </ul>
          <StackTags stack={project.stack} />
          <div className="mt-auto pt-2">
            <ProjectLinks links={project.links} />
          </div>
        </div>
      </div>
      {project.document && (
        <div className="flex flex-col gap-3 border-t border-line p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-muted">{l(project.document.title)}</span>
            <a
              href={project.document.src}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent"
            >
              {t.readPdf}
              <ArrowUpRightIcon />
            </a>
          </div>
          <iframe
            src={`${project.document.src}#view=FitH`}
            title={l(project.document.title)}
            className="hidden h-[75dvh] w-full rounded-[14px] border border-line bg-bg md:block"
          />
        </div>
      )}
    </Dialog>
  );
}
