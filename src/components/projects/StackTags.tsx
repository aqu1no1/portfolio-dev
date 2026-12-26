import { Tag } from "@/components/ui/Tag";

/** Props do componente StackTags. */
type StackTagsProps = {
  /** Tecnologias, na ordem de exibição. */
  stack: string[];
};

/**
 * Lista de tecnologias de um projeto.
 *
 * Usada nos cards, na lista e no modal. Quebra em várias linhas quando não cabe.
 *
 * @example
 * ```tsx
 * <StackTags stack={project.stack} />
 * ```
 */
export function StackTags({ stack }: StackTagsProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {stack.map((name) => (
        <Tag key={name} variant="box">
          {name}
        </Tag>
      ))}
    </div>
  );
}
