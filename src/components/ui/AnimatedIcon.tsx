import type { ReactNode } from "react";

export type AnimatedIconName = "studying" | "building" | "reading" | "next" | "terminal" | "ai";

const drawings: Record<AnimatedIconName, ReactNode> = {
  studying: (
    <>
      <g className="icon-cap">
        <path d="M12 4L2 9l10 5 10-5-10-5z" />
        <path d="M6 11.2V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.8" />
      </g>
      <path className="icon-tassel" d="M22 9v6" />
    </>
  ),
  building: (
    <>
      <path className="icon-bracket-left" d="M8 7l-5 5 5 5" />
      <path className="icon-bracket-right" d="M16 7l5 5-5 5" />
      <path className="icon-slash" d="M13.5 5l-3 14" />
    </>
  ),
  reading: (
    <>
      <path d="M12 6C10 4.5 6.5 4 3 4.5v14c3.5-.5 7 0 9 1.5 2-1.5 5.5-2 9-1.5v-14C17.5 4 14 4.5 12 6z" />
      <path d="M12 6v14" />
      <path className="icon-page" d="M12 6c2-1.5 5.5-2 9-1.5v14c-3.5-.5-7 0-9 1.5z" />
    </>
  ),
  next: (
    <g className="icon-arrow">
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </g>
  ),
  terminal: (
    <>
      <path className="icon-prompt" d="M4 7l5 5-5 5" />
      <path className="animate-blink" d="M12 18h8" />
    </>
  ),
  ai: (
    <>
      <path className="icon-spark" d="M10 4l1.8 5.2L17 11l-5.2 1.8L10 18l-1.8-5.2L3 11l5.2-1.8z" />
      <path className="icon-spark icon-spark-late" d="M19 3v4M17 5h4M18.5 16v4M16.5 18h4" />
    </>
  ),
};

export function AnimatedIcon({ name, size = 18 }: { name: AnimatedIconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="animated-icon overflow-visible"
    >
      {drawings[name]}
    </svg>
  );
}
