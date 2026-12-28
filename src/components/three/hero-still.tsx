import { StarField, Wireframe } from "@/components/three/still-parts";

// Same units, sizes and colors as HeroScene, frozen in one pose.
const RINGS = [
  { rx: 2.0, ry: 0.62, tilt: -16, color: "#64ffda" },
  { rx: 2.4, ry: 1.05, tilt: 32, color: "#a78bfa" },
  { rx: 2.52, ry: 0.5, tilt: -58, color: "#7dffe0" },
];

/** Still version of HeroScene, for browsers that can't run it. */
export function HeroStill() {
  return (
    // Dimmed below lg, where the intro text runs across the globe
    <svg
      viewBox="-2.6 -2.6 5.2 5.2"
      className="h-full w-full overflow-visible opacity-40 lg:opacity-100"
      aria-hidden="true"
    >
      <defs>
        {/* Rim glow, following the falloff of the globe's shader */}
        <radialGradient id="hero-still-rim">
          <stop offset="0" stopColor="#64ffda" stopOpacity="0.05" />
          <stop offset="0.6" stopColor="#64ffda" stopOpacity="0.07" />
          <stop offset="0.8" stopColor="#64ffda" stopOpacity="0.12" />
          <stop offset="0.92" stopColor="#64ffda" stopOpacity="0.26" />
          <stop offset="1" stopColor="#64ffda" stopOpacity="0.55" />
        </radialGradient>
        <pattern
          id="hero-still-scanlines"
          width="1"
          height="0.11"
          patternUnits="userSpaceOnUse"
        >
          <rect width="1" height="0.045" fill="#64ffda" />
        </pattern>
      </defs>

      <StarField count={200} width={8} height={5.2} size={0.014} stroke="#e6f1ff" opacity={0.5} />
      <StarField count={140} width={8} height={5.2} size={0.024} seed={400} stroke="#64ffda" opacity={0.6} />

      <g stroke="#64ffda" strokeOpacity={0.22}>
        <Wireframe side="back" />
      </g>
      <circle r={0.92} fill="#0a1a26" />
      <circle r={1.5} fill="url(#hero-still-scanlines)" opacity={0.07} />
      <circle r={1.5} fill="url(#hero-still-rim)" />
      <g stroke="#64ffda" strokeOpacity={0.3}>
        <Wireframe side="front" />
      </g>

      {RINGS.map(({ rx, ry, tilt, color }) => (
        <g key={color} transform={`rotate(${tilt})`}>
          <ellipse
            rx={rx}
            ry={ry}
            fill="none"
            stroke={color}
            strokeOpacity={0.45}
            vectorEffect="non-scaling-stroke"
          />
          <circle cx={rx} r={0.045} fill={color} />
        </g>
      ))}
    </svg>
  );
}
