"use client";

import { motion } from "framer-motion";
import { ZelligeStarMark } from "@/components/Zellige";

export const revealProps = {
  initial: { opacity: 1, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
};

/** Clean architectural section heading with subtle Moroccan eight-pointed star accent. */
export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "left",
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <motion.div
      {...revealProps}
      className={centered ? "mx-auto mb-12 max-w-2xl text-center" : "mb-12 max-w-2xl"}
    >
      {kicker && (
        <div
          className={`mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--accent-gold)] ${
            centered ? "justify-center" : ""
          }`}
        >
          <ZelligeStarMark className="h-3.5 w-3.5 shrink-0" />
          <span>{kicker}</span>
        </div>
      )}
      <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-bold tracking-tight text-[var(--text-primary)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
