import type { CSSProperties } from "react";

const pieces = [
  { text: "undefined", angle: 200, delay: 0 },
  { text: "/old-link", angle: 330, delay: 1.6 },
  { text: "null", angle: 90, delay: 3.2 },
  { text: "{ }", angle: 250, delay: 4.8 },
  { text: "NaN", angle: 20, delay: 6.4 },
  { text: "<div>", angle: 140, delay: 8 },
  { text: "index.html", angle: 290, delay: 9.6 },
  { text: ";", angle: 60, delay: 11.2 },
];

export function Debris() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 font-mono text-[13px] font-normal tracking-normal text-muted">
      {pieces.map(({ text, angle, delay }) => (
        <span
          key={text}
          className="debris"
          style={{ "--debris-start": `${angle}deg`, animationDelay: `${-delay}s` } as CSSProperties}
        >
          {text}
        </span>
      ))}
    </span>
  );
}
