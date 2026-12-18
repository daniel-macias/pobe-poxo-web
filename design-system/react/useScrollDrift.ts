"use client";

import { useEffect, type RefObject } from "react";

/**
 * Writes --g-drift (deg) on `target` as `host` travels through the viewport,
 * from -degrees (entering at the bottom) to +degrees (leaving at the top).
 * Listens only while the host is on screen; does nothing for reduced motion.
 */
export function useScrollDrift(host: RefObject<HTMLElement | null>, target: RefObject<Element | null>, degrees: number) {
  useEffect(() => {
    const el = host.current, out = target.current as HTMLElement | SVGElement | null;
    if (!degrees || !el || !out || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const progress = (innerHeight - box.top) / (innerHeight + box.height);
      const clamped = Math.min(1, Math.max(0, progress));
      out.style.setProperty("--g-drift", `${((clamped * 2 - 1) * degrees).toFixed(2)}deg`);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { update(); addEventListener("scroll", onScroll, { passive: true }); }
      else removeEventListener("scroll", onScroll);
    });
    io.observe(el);
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [host, target, degrees]);
}
