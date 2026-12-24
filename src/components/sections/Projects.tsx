"use client";

import Image from "next/image";
import { useLanguage } from "@/content/LanguageProvider";
import { projects } from "@/data/projects";
import type { Project } from "@/types/project";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { ArrowUpRightIcon } from "@/components/ui/icons";

type ProjectProps = {
  project: Project;
};

function ProjectLinks({ project }: ProjectProps) {
  const { l } = useLanguage();
  if (project.links.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-5 text-sm font-medium">
      {project.links.map((link) => (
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

function Bullets({ project }: ProjectProps) {
  const { l } = useLanguage();
  return (
    <ul className="m-0 flex list-disc flex-col gap-2 pl-[18px] text-sm leading-[1.6] text-body marker:text-faint">
      {project.bullets.map((b) => (
        <li key={b.en}>{l(b)}</li>
      ))}
    </ul>
  );
}

function FeaturedCard({ project }: ProjectProps) {
  const { l } = useLanguage();
  const cover = project.cover;
  return (
    <article className="lift flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative h-[180px] overflow-hidden border-b border-line">
        {cover?.type === "image" && (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 760px) 100vw, 580px"
            className="shot object-cover object-[center_40%]"
          />
        )}
        {cover?.type === "logo" && (
          <div className="shot flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_50%_100%,rgba(16,120,80,0.28),transparent_70%)]">
            <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} className="h-auto max-h-[92px] w-auto max-w-[62%]" />
          </div>
        )}
      </div>
      <div className="flex grow flex-col gap-4 p-6">
        <span className="inline-flex items-center gap-2 self-start rounded-[5px] border border-line-strong px-2 py-0.5 font-mono text-[11px] text-text">
          {project.live && <span className="animate-pulse-live size-1.5 rounded-full bg-live" />}
          {l(project.badge)}
        </span>
        <h3 className="m-0 text-[19px] font-semibold tracking-[-0.01em] text-ink">{l(project.name)}</h3>
        <p className="m-0 text-[15px] leading-[1.65] text-body">{l(project.description)}</p>
        <Bullets project={project} />
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <Tag key={s} variant="box">
              {s}
            </Tag>
          ))}
        </div>
        <div className="mt-auto pt-3">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function ProjectRow({ project }: ProjectProps) {
  const { l } = useLanguage();
  return (
    <Reveal as="li" className="grid gap-x-10 gap-y-3 border-t border-line py-7 md:grid-cols-[368px_1fr]">
      <div className="flex flex-col gap-2.5">
        <h3 className="m-0 text-[17px] font-semibold text-ink">{l(project.name)}</h3>
        <span className="font-mono text-[11px] text-muted">{l(project.role)}</span>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <Tag key={s} variant="box">
              {s}
            </Tag>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="m-0 text-[15px] text-body">{l(project.description)}</p>
        <Bullets project={project} />
        <ProjectLinks project={project} />
      </div>
    </Reveal>
  );
}

export function Projects() {
  const { t } = useLanguage();
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="projects">
      <SectionHeader mono title={t.projT} subtitle={t.projS} />
      <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-4">
        {featured.map((project) => (
          <FeaturedCard key={project.id} project={project} />
        ))}
      </Reveal>
      <ul className="m-0 -mt-2 list-none p-0">
        {rest.map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </ul>
    </Section>
  );
}
