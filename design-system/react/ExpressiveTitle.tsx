"use client";

import { useRef, type CSSProperties, type ElementType } from "react";
import { useReveal } from "./useReveal";

export type TitleLine = {
  text: string;
  /** solid ink, outlined, accent colour, or outlined that fills in on entrance. */
  tone?: "solid" | "outline" | "accent" | "morph";
  /** Rotate letters slightly and break the baseline. Use sparingly. */
  jitter?: boolean;
  /** Horizontal offset, e.g. "1.5em", for staggered poster lines. */
  shift?: string;
  /** Relative size of this line (1 = title size). */
  scale?: number;
  /** Letter spacing override, e.g. "0.04em". */
  tracking?: string;
  upper?: boolean;
};

export type ExpressiveTitleProps = {
  lines: TitleLine[];
  as?: ElementType;
  id?: string;
  /** "load": CSS entrance on page load (above the fold). "view": on scroll into view. */
  animate?: "load" | "view" | false;
  /** Maximum letter rotation in degrees for jittered lines. */
  amount?: number;
  seed?: number;
  /** On hover, outlined lines fill in and solid lines take the accent colour. */
  swapOnHover?: boolean;
  /** Text for screen readers when the lines split a single word, e.g. "Copyfarleft". */
  label?: string;
  className?: string;
};

// Integer hash so server and client render identical values.
function hash(n: number) {
  n = Math.imul(n ^ (n >>> 15), 0x2c1b3c6d);
  n = Math.imul(n ^ (n >>> 12), 0x297a2d39);
  return ((n ^ (n >>> 15)) >>> 0) / 4294967295;
}

/**
 * Oversized display heading built from lines with individual tone, offset and scale.
 * Screen readers get the plain sentence; the decorated letters are hidden from them.
 */
export function ExpressiveTitle({ lines, as: Tag = "h2", id, animate = "view", amount = 5, seed = 7, swapOnHover, label, className = "" }: ExpressiveTitleProps) {
  const ref = useRef<HTMLElement>(null);
  const reveal = useReveal(ref, animate === "view", 0.4);
  let ci = 0;

  return (
    <Tag ref={ref} id={id} className={`g-title${swapOnHover ? " g-swap" : ""} ${className}`} data-animate={animate || undefined} {...reveal}>
      <span className="g-sr">{label ?? lines.map(line => line.text).join(" ")}</span>
      <span aria-hidden="true" className="g-title__art">
        {lines.map((line, li) => {
          const lineStyle = { "--li": li, "--shift": line.shift, "--scale": line.scale, "--tracking": line.tracking } as CSSProperties;
          const cls = `g-line g-line--${line.tone ?? "solid"}${line.upper ? " g-line--upper" : ""}`;
          if (!line.jitter) return <span key={li} className={`${cls} g-anim`} style={lineStyle}>{line.text}</span>;
          return (
            <span key={li} className={cls} style={lineStyle}>
              {line.text.split(" ").map((word, wi) => (
                <span key={wi} className="g-word">
                  {wi > 0 && " "}
                  {[...word].map((char, k) => {
                    const i = ci++;
                    const r = ((hash(seed * 997 + i) - 0.5) * 2 * amount).toFixed(1);
                    const y = ((hash(seed * 131 + i * 7) - 0.5) * 0.14).toFixed(3);
                    return <span key={k} className="g-char g-anim" style={{ "--r": `${r}deg`, "--y": `${y}em`, "--ci": i } as CSSProperties}>{char}</span>;
                  })}
                </span>
              ))}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
