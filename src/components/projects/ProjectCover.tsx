import Image from "next/image";
import type { ProjectCover as Cover } from "@/types/project";

/** Props do componente ProjectCover. */
type ProjectCoverProps = {
  /** Capa definida em `src/data/projects.ts`. */
  cover: Cover;
};

/**
 * Capa de um projeto, preenchendo o elemento pai.
 *
 * Fotos cobrem a área toda; logos ficam centralizados sobre um fundo com brilho. O pai precisa ter
 * `position: relative` e altura definida.
 *
 * @example
 * ```tsx
 * <div className="relative h-[180px]">
 *   <ProjectCover cover={project.cover} />
 * </div>
 * ```
 */
export function ProjectCover({ cover }: ProjectCoverProps) {
  if (cover.type === "image") {
    return (
      <Image
        src={cover.src}
        alt={cover.alt}
        fill
        sizes="(max-width: 760px) 100vw, 580px"
        className="shot object-cover object-[center_40%]"
      />
    );
  }
  return (
    <div className="shot absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_50%_100%,rgba(88,166,255,0.2),transparent_70%)]">
      <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} className="h-auto max-h-[92px] w-auto max-w-[62%] rounded-2xl" />
    </div>
  );
}
