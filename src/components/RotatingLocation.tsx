"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Locale } from "@/lib/site";

const INTERVAL_MS = 3500;

const LOCATION_COPY: Record<
  Locale,
  { prefix: string; cities: readonly string[]; title: string }
> = {
  en: {
    prefix: "Morocco",
    cities: ["Laâyoune", "Agadir", "Marrakech", "Casablanca", "Rabat", "Tangier"],
    title: "Open to opportunities across Morocco",
  },
  fr: {
    prefix: "Maroc",
    cities: ["Laâyoune", "Agadir", "Marrakech", "Casablanca", "Rabat", "Tanger"],
    title: "Ouvert aux opportunités à travers le Maroc",
  },
  ar: {
    prefix: "المغرب",
    cities: ["العيون", "أكادير", "مراكش", "الدار البيضاء", "الرباط", "طنجة"],
    title: "منفتح على الفرص في جميع أنحاء المغرب",
  },
};

// Shared module-level clock so header and hero labels always transition together.
let currentTick = 0;
let intervalId: number | null = null;
const listeners = new Set<() => void>();

function subscribeTick(listener: () => void) {
  listeners.add(listener);
  if (intervalId === null && typeof window !== "undefined") {
    intervalId = window.setInterval(() => {
      currentTick += 1;
      listeners.forEach((fn) => fn());
    }, INTERVAL_MS);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  };
}

function getTickSnapshot() {
  return currentTick;
}

function getTickServerSnapshot() {
  return 0;
}

export default function RotatingLocation({
  locale,
  className = "",
  cityClassName = "",
}: {
  locale: Locale;
  className?: string;
  cityClassName?: string;
}) {
  const tick = useSyncExternalStore(
    subscribeTick,
    getTickSnapshot,
    getTickServerSnapshot,
  );
  const reducedMotion = useReducedMotion();
  const { prefix, cities, title } = LOCATION_COPY[locale];
  const city = cities[tick % cities.length];

  return (
    <span
      title={title}
      aria-label={`${prefix} · ${city} — ${title}`}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap ${className}`}
    >
      <span className="shrink-0">{prefix}</span>
      <span aria-hidden="true" className="shrink-0">
        ·
      </span>
      <span className="relative inline-flex h-[1.35em] items-center overflow-hidden align-middle">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={city}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.32, ease: [0.16, 1, 0.3, 1] }
            }
            className={`inline-block ${cityClassName}`}
          >
            {city}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
