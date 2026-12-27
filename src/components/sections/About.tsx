"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SectionHeading, revealProps } from "@/components/ui";
import { PROFILE_IMAGE_PATH } from "@/lib/data";
import { ZelligeStarMark } from "@/components/Zellige";
import { ZelligeSectionBackdrop } from "@/components/ZelligeBackground";
import type { Dictionary } from "@/lib/site";

type AboutDict = Dictionary["about"];

export default function About({ dict }: { dict: AboutDict }) {
  const [beliefIndex, setBeliefIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const beliefs = dict.beliefs || [];

  useEffect(() => {
    if (beliefs.length === 0 || reducedMotion) return;
    const interval = window.setInterval(() => {
      setBeliefIndex((prev) => (prev + 1) % beliefs.length);
    }, 6000); // Slow, smooth rotation every 6 seconds
    return () => window.clearInterval(interval);
  }, [beliefs.length, reducedMotion]);

  const currentBelief = beliefs[beliefIndex] || beliefs[0];

  return (
    <section
      id="about"
      aria-label={dict.title}
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <ZelligeSectionBackdrop variant="about" />
      <div className="relative z-[1] mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
          {/* Left column: concise portrait identity card + smooth rotating beliefs card */}
          <motion.div {...revealProps} className="min-w-0 space-y-8">
            <SectionHeading kicker={dict.kicker} title={dict.title} subtitle={dict.subtitle} align="left" />

            <div className="arch-card flex items-center gap-4 rounded-2xl p-5">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-secondary)]">
                <img
                  src={PROFILE_IMAGE_PATH}
                  alt={dict.photoAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-[var(--text-primary)]">
                  Badre Ben Rabbar
                </p>
                <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                  {dict.identityRole}
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--accent-gold)]">
                  {dict.identityMeta}
                </p>
              </div>
            </div>

            {/* Smooth Rotating Beliefs Card (5 items, no buttons) */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 relative overflow-hidden shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <ZelligeStarMark className="h-5 w-5 text-[var(--accent-gold)] shrink-0" />
                  <span className="font-mono-tech text-xs font-semibold text-[var(--accent-gold)]">
                    {currentBelief?.number} / 0{beliefs.length}
                  </span>
                </div>
              </div>

              <div className="min-h-[85px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={beliefIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="font-display text-lg leading-snug font-semibold text-[var(--text-primary)]">
                      “{currentBelief?.text}”
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Subtle compositor-only line indicator */}
              <div className="mt-5 h-1 w-full bg-[var(--border-subtle)] rounded-full overflow-hidden">
                <motion.div
                  className="h-full w-full origin-left rtl:origin-right bg-[var(--accent-gold)] rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: beliefs.length > 0 ? (beliefIndex + 1) / beliefs.length : 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.5, ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.div>

          {/* Right column: narrative + structured pillars separated cleanly by hairlines */}
          <motion.div {...revealProps} transition={{ duration: 0.55, delay: 0.08 }} className="min-w-0 space-y-10">
            <div className="space-y-4 text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {dict.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              {dict.pillars.map((pillar, i) => (
                <div
                  key={pillar.title}
                  className="grid gap-2 py-5 sm:grid-cols-[0.38fr_0.62fr] sm:gap-6"
                >
                  <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    <span className="font-mono-tech me-2 text-xs text-[var(--accent-gold)]">
                      0{i + 1}
                    </span>
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
