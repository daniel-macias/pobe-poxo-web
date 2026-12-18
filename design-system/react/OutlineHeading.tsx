"use client";

import type { ElementType } from "react";
import { ExpressiveTitle } from "./ExpressiveTitle";

export type OutlineHeadingProps = {
  text: string;
  as?: ElementType;
  id?: string;
  /** "view": outline fills to solid on entrance. "hover": fills on hover. "none": stays outlined. */
  fill?: "view" | "hover" | "none";
  upper?: boolean;
  className?: string;
};

/** A single oversized outlined word or phrase. */
export function OutlineHeading({ text, as = "h2", id, fill = "view", upper = true, className = "" }: OutlineHeadingProps) {
  return (
    <ExpressiveTitle
      as={as}
      id={id}
      animate={fill === "view" ? "view" : false}
      className={`g-outline-heading${fill === "hover" ? " g-fill-hover" : ""} ${className}`}
      lines={[{ text, tone: fill === "view" ? "morph" : "outline", upper }]}
    />
  );
}
