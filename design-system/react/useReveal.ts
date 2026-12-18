"use client";

import { useEffect, useState, type RefObject } from "react";

/** True once the element has scrolled into view (never resets). */
export function useInViewOnce(ref: RefObject<Element | null>, amount = 0.25, enabled = true) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || inView) return;
    if (!("IntersectionObserver" in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold: amount });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount, enabled, inView]);
  return inView;
}

/**
 * Marks an element for a one-time entrance when it scrolls into view.
 * Elements stay fully visible without JavaScript or with reduced motion:
 * the hidden "before" state only applies once MotionProvider has tagged <html>.
 */
export function useReveal(ref: RefObject<Element | null>, enabled = true, amount = 0.25) {
  const inView = useInViewOnce(ref, amount, enabled);
  if (!enabled) return {};
  return { "data-reveal": "", "data-inview": inView ? "" : undefined };
}
