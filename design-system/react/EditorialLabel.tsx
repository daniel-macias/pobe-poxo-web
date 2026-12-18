import type { ElementType, ReactNode } from "react";

export type EditorialLabelProps = {
  children: ReactNode;
  /** Draws a short accent rule before the label. */
  rule?: boolean;
  tone?: "ink" | "accent" | "muted";
  as?: ElementType;
  className?: string;
  [key: `aria-${string}`]: string | undefined;
};

/**
 * Small uppercase annotation with deliberate tracking, for real metadata:
 * genre, status, platform, a corner caption. Not for decorative numbering.
 */
export function EditorialLabel({ children, rule, tone = "ink", as: Tag = "p", className = "", ...aria }: EditorialLabelProps) {
  return (
    <Tag className={`g-label g-label--${tone}${rule ? " g-label--rule" : ""} ${className}`} {...aria}>
      {children}
    </Tag>
  );
}
