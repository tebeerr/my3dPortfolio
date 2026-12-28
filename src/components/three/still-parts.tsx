// Shared by the still versions of the scenes. Nothing here may import three.

/** Radius of the wireframe below, in the same units as the 3D hero globe. */
export const WIREFRAME_RADIUS = 1.6;

// The hero globe's icosahedron (radius 1.6, detail 1) as its camera sees it.
const WIREFRAME_BACK =
  "M0.17 -1.23L0.77 -1.36M-0.38 -0.82L0.17 -1.23M-0.69 -1.26L-0.38 -0.82M0 -1.65L0.17 -1.23M0.17 -1.23L-0.69 -1.26M-0.69 -1.26L0 -1.65M-1.03 -0.52L-0.38 -0.82M-1.48 -0.04L-1.03 -0.52M-1.4 -0.81L-1.48 -0.04M-0.69 -1.26L-1.03 -0.52M-1.03 -0.52L-1.4 -0.81M-1.4 -0.81L-0.69 -1.26M0.77 -1.36L1.42 -0.81M-1.36 0.78L-1.48 -0.04M-0.43 -0.14L-0.38 -0.82M-0.37 0.55L-0.43 -0.14M-1.01 0.32L-0.37 0.55M-1.48 -0.04L-1.01 0.32M-1.03 -0.52L-0.43 -0.14M-0.43 -0.14L-1.01 0.32M-1.01 0.32L-1.03 -0.52M0.91 -0.79L0.77 -1.36M0.81 -0.12L0.91 -0.79M0.24 -0.53L0.81 -0.12M-0.38 -0.82L0.24 -0.53M0.17 -1.23L0.91 -0.79M0.91 -0.79L0.24 -0.53M0.24 -0.53L0.17 -1.23M1.37 0.79L0.73 1.22M0.73 1.22L0.8 1.47M0 1.54L-0.81 1.42M0.73 1.22L0 1.54M-0.65 1.07L-0.81 1.42M-0.37 0.55L-0.65 1.07M0.16 0.98L-0.37 0.55M0.73 1.22L0.16 0.98M0 1.54L-0.65 1.07M-0.65 1.07L0.16 0.98M0.16 0.98L0 1.54M0.24 0.24L-0.37 0.55M0.81 -0.12L0.24 0.24M0.89 0.58L0.81 -0.12M0.73 1.22L0.89 0.58M0.16 0.98L0.24 0.24M0.24 0.24L0.89 0.58M0.89 0.58L0.16 0.98M1.37 -0.06L0.81 -0.12M1.66 0.04L1.37 -0.06M0.89 0.58L1.37 -0.06M1.37 -0.06L1.37 0.79M1.37 0.79L0.89 0.58M-0.65 1.07L-1.36 0.78M-1.36 0.78L-1.01 0.32M-1.01 0.32L-0.65 1.07M0.24 0.24L-0.43 -0.14M-0.43 -0.14L0.24 -0.53M0.24 -0.53L0.24 0.24M1.37 -0.06L0.91 -0.79M0.91 -0.79L1.42 -0.81M1.42 -0.81L1.37 -0.06";
const WIREFRAME_FRONT =
  "M-1.28 -0.84L-0.86 -1.43M-1.28 0.19L-1.28 -0.84M-0.43 -0.43L-1.28 0.19M0.62 -0.91L-0.43 -0.43M-0.24 -1.46L0.62 -0.91M-0.86 -1.43L-0.24 -1.46M-1.28 -0.84L-0.43 -0.43M-0.43 -0.43L-0.24 -1.46M-0.24 -1.46L-1.28 -0.84M0.85 -1.4L0.62 -0.91M0.77 -1.36L0.85 -1.4M0 -1.65L0.77 -1.36M-0.86 -1.43L0 -1.65M-0.24 -1.46L0.85 -1.4M0.85 -1.4L0 -1.65M0 -1.65L-0.24 -1.46M-0.86 -1.43L-0.69 -1.26M-0.86 -1.43L-1.4 -0.81M-1.67 0.07L-1.48 -0.04M-1.28 0.19L-1.67 0.07M-1.4 -0.81L-1.67 0.07M-1.67 0.07L-1.28 -0.84M-1.28 -0.84L-1.4 -0.81M1.46 -0.46L0.62 -0.91M1.66 0.04L1.46 -0.46M1.42 -0.81L1.66 0.04M0.85 -1.4L1.46 -0.46M1.46 -0.46L1.42 -0.81M1.42 -0.81L0.85 -1.4M-0.41 0.9L-1.28 0.19M0.59 1.25L-0.41 0.9M0.75 0.25L0.59 1.25M0.62 -0.91L0.75 0.25M-0.43 -0.43L-0.41 0.9M-0.41 0.9L0.75 0.25M0.75 0.25L-0.43 -0.43M-0.81 1.42L-1.36 0.78M-1.23 1.06L-0.81 1.42M-1.28 0.19L-1.23 1.06M-1.67 0.07L-1.36 0.78M-1.36 0.78L-1.23 1.06M-1.23 1.06L-1.67 0.07M1.66 0.04L1.37 0.79M1.42 0.72L1.66 0.04M0.59 1.25L1.42 0.72M0.8 1.47L0.59 1.25M1.37 0.79L1.42 0.72M1.42 0.72L0.8 1.47M0.8 1.47L1.37 0.79M-0.22 1.62L0.59 1.25M-0.81 1.42L-0.22 1.62M0.8 1.47L-0.22 1.62M-0.22 1.62L0 1.54M0 1.54L0.8 1.47M1.42 0.72L1.46 -0.46M1.46 -0.46L0.75 0.25M0.75 0.25L1.42 0.72M-0.22 1.62L-0.41 0.9M-0.41 0.9L-1.23 1.06M-1.23 1.06L-0.22 1.62";

export function Wireframe({ side }: { side: "back" | "front" }) {
  return (
    <path
      d={side === "back" ? WIREFRAME_BACK : WIREFRAME_FRONT}
      fill="none"
      vectorEffect="non-scaling-stroke"
    />
  );
}

/** Repeatable pseudo-random number in [0, 1). */
function noise(seed: number): number {
  const n = Math.sin(seed * 12.9898) * 43758.5453;
  return n - Math.floor(n);
}

/** Dots scattered over a width x height area centred on the origin. */
export function StarField({
  count,
  width,
  height,
  size,
  seed = 1,
  ...style
}: {
  count: number;
  width: number;
  height: number;
  size: number;
  seed?: number;
  stroke: string;
  opacity: number;
}) {
  const dots = Array.from({ length: count }, (_, i) => {
    const x = (noise(seed + i * 2) - 0.5) * width;
    const y = (noise(seed + i * 2 + 1) - 0.5) * height;
    return `M${x.toFixed(2)} ${y.toFixed(2)}h.001`;
  });

  return (
    <path
      d={dots.join("")}
      fill="none"
      strokeWidth={size}
      strokeLinecap="round"
      {...style}
    />
  );
}
