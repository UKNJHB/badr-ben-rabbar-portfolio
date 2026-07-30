"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MousePointerClick, X } from "lucide-react";
import { DictIcon, GlowTrack, SectionHeading } from "@/components/ui";
import type { Dictionary } from "@/lib/site";

type StackDict = Dictionary["stack"];
type StackItem = StackDict["categories"][number]["items"][number];

export default function TechStack({ dict }: { dict: StackDict }) {
  const [selected, setSelected] = useState<StackItem | null>(null);

  return (
    <section id="stack" aria-label={dict.title} className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6">
      <SectionHeading title={dict.title} subtitle={dict.subtitle} />

      <div className="space-y-5">
        {dict.categories.map((cat, ci) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: ci * 0.05 }}
          >
            <GlowTrack className="glass glass-hover rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
                <header className="flex min-w-[240px] items-center gap-3.5 lg:w-64 lg:shrink-0">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--border-card)] bg-[var(--chip-bg)]">
                    <DictIcon name={cat.icon} className="h-6 w-6 text-[var(--accent-primary)]" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold">{cat.title}</h3>
                    <p className="text-secondary mt-0.5 text-xs leading-snug">{cat.tagline}</p>
                  </div>
                </header>

                <ul className="flex flex-wrap gap-2.5">
                  {cat.items.map((item, ii) => (
                    <motion.li
                      key={item.name}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ duration: 0.35, delay: ii * 0.04 }}
                      className="group/badge relative"
                    >
                      <motion.button
                        type="button"
                        whileHover={{ y: -4, rotate: 5 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setSelected(item)}
                        aria-label={`${item.name} — ${item.type}`}
                        className="chip cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-shadow duration-300 group-hover/badge:shadow-[0_0_18px_var(--glow-soft)] group-hover/badge:border-[var(--accent-primary)]"
                      >
                        {item.name}
                      </motion.button>

                      {/* glassmorphic hover tooltip */}
                      <div
                        role="tooltip"
                        className="glass pointer-events-none absolute bottom-full left-1/2 z-30 mb-3 w-52 -translate-x-1/2 rounded-xl p-3.5 opacity-0 shadow-xl transition-all duration-300 group-hover/badge:opacity-100"
                      >
                        <p className="font-heading text-sm font-bold text-[var(--accent-primary)]">{item.name}</p>
                        <p className="text-secondary mt-1 text-[11px]">
                          {dict.tooltipType}: <span className="font-medium text-[var(--text-primary)]">{item.type}</span>
                        </p>
                        <ul className="mt-2 space-y-1">
                          {item.uses.map((u) => (
                            <li key={u} className="flex items-center gap-1.5 text-[11px] text-secondary">
                              <Check className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden />
                              {u}
                            </li>
                          ))}
                        </ul>
                        <p className="mt-2 flex items-center gap-1 text-[10px] text-[var(--accent-secondary)]">
                          <MousePointerClick className="h-3 w-3" aria-hidden />
                          {dict.tooltipHint}
                        </p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </GlowTrack>
          </motion.div>
        ))}
      </div>

      {/* click → detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
          >
            <motion.div
              initial={{ scale: 0.9, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 16, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="glass w-full max-w-md rounded-3xl p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading text-2xl font-bold">
                    <span className="text-gradient">{selected.name}</span>
                  </h3>
                  <p className="text-secondary mt-1 text-sm">{selected.type}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label={dict.close}
                  className="glass grid h-9 w-9 shrink-0 place-items-center rounded-full"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>
              <h4 className="font-heading mt-5 text-sm font-semibold tracking-wider uppercase text-secondary">
                {dict.modalUsedIn}
              </h4>
              <ul className="mt-3 space-y-2">
                {selected.uses.map((u) => (
                  <li key={u} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden />
                    {u}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
