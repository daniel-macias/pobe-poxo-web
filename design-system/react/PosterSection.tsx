"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";

type Corners = Partial<Record<"tl" | "tr" | "bl" | "br", ReactNode>>;

export type PosterSectionProps = {
  children: ReactNode;
  /** Decorative layer (circles, arcs) positioned against the full-bleed section. */
  backdrop?: ReactNode;
  /** Metadata pinned to the corners of the content area on wide screens; stacked on mobile. */
  corners?: Corners;
  as?: ElementType;
  id?: string;
  className?: string;
  style?: CSSProperties;
  [key: `aria-${string}`]: string | undefined;
};

/** Full-bleed section that composes like a poster: backdrop, corner metadata, content. */
export function PosterSection({ children, backdrop, corners = {}, as: Tag = "section", className = "", style, ...rest }: PosterSectionProps) {
  const row = (a: ReactNode, b: ReactNode, pos: string) =>
    (a || b) && <div className={`g-poster__meta g-poster__meta--${pos}`}><div>{a}</div><div>{b}</div></div>;
  return (
    <Tag className={`g-poster ${className}`} style={style} {...rest}>
      {backdrop && <div className="g-poster__backdrop" aria-hidden="true">{backdrop}</div>}
      <div className="g-poster__inner">
        {row(corners.tl, corners.tr, "top")}
        {children}
        {row(corners.bl, corners.br, "bottom")}
      </div>
    </Tag>
  );
}
