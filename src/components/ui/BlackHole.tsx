type BlackHoleProps = {
  width?: number;
  className?: string;
};

export function BlackHole({ width, className = "" }: BlackHoleProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none relative ${className}`} style={{ width, maxWidth: "100%" }}>
      <svg viewBox="0 0 600 340" className="block h-auto w-full overflow-visible">
        <defs>
          <linearGradient id="bh-ring" x1="0.35" x2="0.65" y1="0" y2="1">
            <stop offset="0" stopColor="#cfe0f7" />
            <stop offset="0.4" stopColor="#58a6ff" />
            <stop offset="0.7" stopColor="#4a8fe0" />
            <stop offset="1" stopColor="#27507f" />
          </linearGradient>
          <linearGradient id="bh-back" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#dbeafe" />
            <stop offset="0.3" stopColor="#b9c9de" />
            <stop offset="0.7" stopColor="#a9bad0" />
            <stop offset="1" stopColor="#eff6ff" />
          </linearGradient>
          <linearGradient id="bh-front" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#93c5fd" />
            <stop offset="0.2" stopColor="#58a6ff" />
            <stop offset="0.42" stopColor="#1f4670" />
            <stop offset="0.65" stopColor="#58a6ff" />
            <stop offset="0.85" stopColor="#dbeafe" />
            <stop offset="1" stopColor="#eff6ff" />
          </linearGradient>
          <radialGradient id="bh-fade">
            <stop offset="0.43" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.48" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="0.72" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="bh-glow">
            <stop offset="0.66" stopColor="#58a6ff" stopOpacity="0.85" />
            <stop offset="0.8" stopColor="#58a6ff" stopOpacity="0.25" />
            <stop offset="1" stopColor="#58a6ff" stopOpacity="0" />
          </radialGradient>
          <mask id="bh-top" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="169">
            <ellipse cx="300" cy="168" rx="298" ry="56" fill="url(#bh-fade)" />
          </mask>
          <mask id="bh-bottom" maskUnits="userSpaceOnUse" x="0" y="167.5" width="600" height="172.5">
            <ellipse cx="300" cy="168" rx="298" ry="56" fill="url(#bh-fade)" />
          </mask>
          <filter id="bh-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
        </defs>

        <circle cx="300" cy="168" r="150" fill="none" stroke="url(#bh-ring)" strokeWidth="26" filter="url(#bh-soft)" />
        <rect x="0" y="100" width="600" height="69" fill="url(#bh-back)" mask="url(#bh-top)" />
        <circle cx="300" cy="168" r="142" fill="url(#bh-glow)" className="animate-glow" />
        <circle cx="300" cy="168" r="94" fill="#000" stroke="#eff6ff" strokeWidth="2" />
        <rect x="0" y="167.5" width="600" height="68.5" fill="url(#bh-front)" mask="url(#bh-bottom)" />
      </svg>
    </div>
  );
}
