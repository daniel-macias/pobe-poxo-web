"use client";

import { useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { useReveal } from "./useReveal";

export type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  /** Share of the element that must be visible before it reveals (0–1). */
  amount?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
  [key: `aria-${string}`]: string | undefined;
};

/**
 * A one-time entrance host. Children with the class `g-rise` fade and travel
 * into place when the host scrolls into view; tune each with --g-rise-delay
 * and --g-rise-distance. Content is visible without JavaScript and for
 * visitors who prefer reduced motion. Concentric circles have their own
 * `reveal` prop (rings open outward), so they need no wrapper.
 */
export function Reveal({ children, as: Tag = "div", amount = 0.25, className, style, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reveal = useReveal(ref, true, amount);
  return <Tag ref={ref} className={className} style={style} {...rest} {...reveal}>{children}</Tag>;
}
