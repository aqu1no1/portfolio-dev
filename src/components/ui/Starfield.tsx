type Star = { x: number; y: number; size: number; opacity: number; twinkle: boolean; delay: number };

function makeStars(count: number, seed: number): Star[] {
  let s = seed;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, () => {
    const r = rnd();
    return {
      x: rnd() * 100,
      y: rnd() * 100,
      size: r > 0.93 ? 2 : r > 0.6 ? 1.5 : 1,
      opacity: 0.25 + rnd() * 0.5,
      twinkle: rnd() > 0.8,
      delay: rnd() * 4,
    };
  });
}

const stars = makeStars(170, 42);

type StarfieldProps = {
  className?: string;
};

export function Starfield({ className = "" }: StarfieldProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden ${className}`}>
      {stars.map((star, i) => (
        <span
          key={i}
          className={`absolute rounded-full bg-white ${star.twinkle ? "animate-twinkle" : ""}`}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
