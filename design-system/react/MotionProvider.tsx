"use client";

import { useEffect, type ReactNode } from "react";

/** Enables scroll reveals once hydrated, so content is never hidden without JavaScript. */
export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add("g-motion");
  }, []);
  return <>{children}</>;
}
