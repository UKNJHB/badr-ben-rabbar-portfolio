"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Responsive site-wide golden ambient halo tracking the desktop cursor instantly.
 * Updates CSS custom properties directly inside a single rAF frame (zero lag, zero re-renders).
 */
export default function GlobalCursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const node = glowRef.current;
    if (!node) return;

    let rafId = 0;
    let nextX = 0;
    let nextY = 0;
    let active = false;

    const flush = () => {
      rafId = 0;
      node.style.setProperty("--cursor-x", `${nextX.toFixed(1)}px`);
      node.style.setProperty("--cursor-y", `${nextY.toFixed(1)}px`);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      nextX = e.clientX;
      nextY = e.clientY;
      if (!active) {
        active = true;
        flush();
        node.style.opacity = "1";
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const onLeave = () => {
      active = false;
      node.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="zellige-cursor-glow pointer-events-none fixed inset-0 z-[2] hidden md:block"
      style={{ opacity: 0 }}
    />
  );
}
