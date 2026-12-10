/* eslint-disable @next/next/no-img-element */

// Simple drawings for picture questions (day shapes, signal flags, safety signs).
// A question can also point at a real photo in /public, e.g. image: "/images/osrv.jpg".

const Sky = ({ children, label }: { children: React.ReactNode; label: string }) => (
  <svg viewBox="0 0 200 200" role="img" aria-label={label} className="h-full w-full">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#dff0ff" />
        <stop offset="1" stopColor="#f6fbff" />
      </linearGradient>
    </defs>
    <rect width="200" height="200" rx="24" fill="url(#sky)" />
    {children}
  </svg>
);

/** Black day shapes hoisted one above the other on a mast and yard. */
function Shapes({ shapes, label }: { shapes: ("ball" | "diamond")[]; label: string }) {
  const gap = 46;
  const top = 100 - ((shapes.length - 1) * gap) / 2;
  return (
    <Sky label={label}>
      <line x1="100" y1="14" x2="100" y2="192" stroke="#8a97a8" strokeWidth="6" strokeLinecap="round" />
      <line x1="62" y1="30" x2="138" y2="30" stroke="#8a97a8" strokeWidth="5" strokeLinecap="round" />
      <line x1="100" y1="30" x2="100" y2="200" stroke="#5d6b7e" strokeWidth="1.5" />
      {shapes.map((s, i) => {
        const y = top + i * gap;
        return s === "ball" ? (
          <circle key={i} cx="100" cy={y} r="17" fill="#111" />
        ) : (
          <path key={i} d={`M100 ${y - 24} L118 ${y} L100 ${y + 24} L82 ${y} Z`} fill="#111" />
        );
      })}
    </Sky>
  );
}

function Flag({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <Sky label={label}>
      <line x1="34" y1="18" x2="34" y2="190" stroke="#8a97a8" strokeWidth="6" strokeLinecap="round" />
      <g transform="translate(37 50)">{children}</g>
    </Sky>
  );
}

const DRAWINGS: Record<string, { el: React.ReactNode; label: string }> = {
  "shape-ram": { el: <Shapes shapes={["ball", "diamond", "ball"]} label="Ball, diamond, ball" />, label: "Ball, diamond, ball" },
  "shape-nuc": { el: <Shapes shapes={["ball", "ball"]} label="Two balls" />, label: "Two balls" },
  "shape-aground": { el: <Shapes shapes={["ball", "ball", "ball"]} label="Three balls" />, label: "Three balls" },
  "flag-a": {
    label: "Signal flag: white and blue swallowtail",
    el: (
      <Flag label="Signal flag: white and blue swallowtail">
        <path d="M0 0 H70 V90 H0 Z" fill="#fff" stroke="#c9d3de" />
        <path d="M70 0 H140 L110 45 L140 90 H70 Z" fill="#1749a8" />
      </Flag>
    ),
  },
  "flag-b": {
    label: "Signal flag: red swallowtail",
    el: (
      <Flag label="Signal flag: red swallowtail">
        <path d="M0 0 H140 L110 45 L140 90 H0 Z" fill="#d7262e" />
      </Flag>
    ),
  },
  "sign-mandatory": {
    label: "Round blue sign with a white lifejacket",
    el: (
      <Sky label="Round blue sign with a white lifejacket">
        <circle cx="100" cy="100" r="78" fill="#1c5fb8" stroke="#fff" strokeWidth="6" />
        {/* lifejacket */}
        <path
          d="M78 52 Q100 70 122 52 L136 66 L132 146 Q100 156 68 146 L64 66 Z"
          fill="#fff"
        />
        <path d="M100 66 V150" stroke="#1c5fb8" strokeWidth="5" />
        <path d="M70 100 H130 M72 124 H128" stroke="#1c5fb8" strokeWidth="5" />
      </Sky>
    ),
  },
};

export function Illustration({ image, className = "" }: { image: string; className?: string }) {
  if (image.startsWith("/")) {
    return <img src={image} alt="" className={`w-full rounded-3xl object-cover ${className}`} />;
  }
  const d = DRAWINGS[image];
  if (!d) return null;
  return <div className={`aspect-square w-full ${className}`}>{d.el}</div>;
}
