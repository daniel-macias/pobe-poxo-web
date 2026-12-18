import type { CSSProperties } from "react";

const noise = (frequency: number) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${frequency}' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.6 -0.55'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
  )}")`;

/**
 * A very light, static print-grain overlay. Fixed, non-interactive, no blend modes.
 * Strength comes from --g-grain-opacity unless `opacity` is passed.
 */
export function PrintGrain({ opacity, frequency = 0.85 }: { opacity?: number; frequency?: number }) {
  return <div aria-hidden="true" className="g-grain" style={{ opacity, backgroundImage: noise(frequency) } as CSSProperties} />;
}
