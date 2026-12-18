"use client";

import type { ReactNode } from "react";
import { ConcentricCircles, type ConcentricCirclesProps } from "@design-system/react/ConcentricCircles";
import { EditorialLabel } from "@design-system/react/EditorialLabel";
import { ExpressiveTitle, type TitleLine } from "@design-system/react/ExpressiveTitle";
import { PosterSection } from "@design-system/react/PosterSection";

/**
 * A page opening: kicker, expressive title, optional lede, and a structured
 * ring composition cropped by the header's edge. Each page passes its own
 * ring rhythm, so no two headers share a dial.
 */
export default function PageHeader({ kicker, lines, label, lede, rings }: {
  kicker?: string;
  lines: TitleLine[];
  label?: string;
  lede?: ReactNode;
  rings?: ConcentricCirclesProps;
}) {
  return (
    <PosterSection
      className="pp-header"
      backdrop={rings && <ConcentricCircles variant="rings" reveal {...rings} />}
    >
      {kicker && <EditorialLabel rule tone="muted">{kicker}</EditorialLabel>}
      <ExpressiveTitle as="h1" animate="load" label={label} className="pp-header__title mt-6" lines={lines} />
      {lede && <div className="pp-header__lede">{lede}</div>}
    </PosterSection>
  );
}
