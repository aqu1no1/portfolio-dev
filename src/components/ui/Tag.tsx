import type { ReactNode } from "react";

const variants = {
  pill: "rounded-full px-2.5 py-0.5 text-xs",
  box: "rounded-[5px] px-2 py-0.5 text-[11px]",
  chip: "chip-hover rounded-lg px-3 py-1.5 text-[13px]",
};

type TagProps = {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

export function Tag({ children, variant = "pill", className = "" }: TagProps) {
  return (
    <span className={`border border-line-strong font-mono text-body ${variants[variant]} ${className}`}>{children}</span>
  );
}
