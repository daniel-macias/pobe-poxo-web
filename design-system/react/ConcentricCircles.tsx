"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useReveal } from "./useReveal";
import { useScrollDrift } from "./useScrollDrift";

export type ConcentricCirclesProps = {
  /** Colours cycled from the outermost ring inwards. Any CSS colour or var(). */
  palette?: string[];
  /** "bands": stacked filled discs (record-sleeve target). "rings": stroked circles. */
  variant?: "bands" | "rings";
  /** Maximum number of rings. */
  count?: number;
  /** Spacing pattern between rings, in units where the outer radius is 100. Cycled. */
  steps?: number[];
  /** Stroke widths for the "rings" variant, same units. Cycled. */
  weights?: number[];
  /** Sweep per ring, 0–1 (1 = full circle). Cycled. Partial arcs make scroll drift visible. */
  arcs?: number[];
  /** Radius of an optional centre disc (a record label), same units. */
  core?: number;
  coreColor?: string;
  /** Diameter, any CSS length. */
  size?: string;
  /** Centre position inside the positioned parent. */
  x?: string;
  y?: string;
  /** Degrees rotated across the element's pass through the viewport. 0 disables. */
  drift?: number;
  /** Rings open out from the centre when scrolled into view. */
  reveal?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Content centred on the circles, e.g. a logo on the record label. */
  children?: ReactNode;
};

const at = <T,>(list: T[], i: number) => list[i % list.length];

export function ConcentricCircles({
  palette = ["var(--g-accent)", "var(--g-paper)"],
  variant = "bands",
  count = 12,
  steps = [8],
  weights = [1.5],
  arcs = [1],
  core = 0,
  coreColor = "var(--g-paper)",
  size = "100%",
  x = "50%",
  y = "50%",
  drift = 0,
  reveal = false,
  className = "",
  style,
  children,
}: ConcentricCirclesProps) {
  const ref = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  useScrollDrift(ref, svgRef, drift);
  const revealProps = useReveal(ref, reveal);

  const rings: { r: number; color: string; w: number; sweep: number; i: number }[] = [];
  for (let r = 100, i = 0; r > core && i < count; i++) {
    rings.push({ r, color: at(palette, i), w: at(weights, i), sweep: at(arcs, i), i });
    r -= at(steps, i);
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`g-circles ${className}`}
      style={{ "--g-size": size, "--g-x": x, "--g-y": y, ...style } as CSSProperties}
      {...revealProps}
    >
      <div className="g-circles__frame">
        <svg ref={svgRef} className="g-circles__svg" viewBox="-100 -100 200 200">
          {rings.map(({ r, color, w, sweep, i }) => {
            const partial = sweep < 1;
            const common = {
              className: "g-circles__ring",
              style: { "--i": i } as CSSProperties,
              transform: partial ? `rotate(${(i * 67) % 360})` : undefined,
            };
            return variant === "bands" && !partial ? (
              <circle key={i} r={r} fill={color} {...common} />
            ) : (
              <circle
                key={i}
                r={r - (variant === "bands" ? at(steps, i) / 2 : w / 2)}
                fill="none"
                stroke={color}
                strokeWidth={variant === "bands" ? at(steps, i) : w}
                pathLength={1}
                strokeDasharray={partial ? `${sweep} ${1 - sweep}` : undefined}
                {...common}
              />
            );
          })}
          {core > 0 && <circle r={core} fill={coreColor} className="g-circles__ring" style={{ "--i": rings.length } as CSSProperties} />}
        </svg>
      </div>
      {children && <div className="g-circles__content">{children}</div>}
    </div>
  );
}
