"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionHeading, revealProps } from "@/components/ui";
import { ZelligeSectionBackdrop } from "@/components/ZelligeBackground";
import type { Dictionary } from "@/lib/site";

type CredDict = Dictionary["credentials"];

export default function Credentials({ dict }: { dict: CredDict }) {
  const [openIds, setOpenIds] = useState<string[]>([]);
  const reducedMotion = Boolean(useReducedMotion());

  const allOpen = openIds.length === dict.collections.length;

  const toggleOne = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleAll = () => {
    setOpenIds(allOpen ? [] : dict.collections.map((c) => c.id));
  };

  return (
    <section
      id="credentials"
      aria-label={dict.title}
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <ZelligeSectionBackdrop variant="credentials" />
      <div className="relative z-[1] mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          kicker={dict.kicker}
          title={dict.title}
          subtitle={dict.subtitle}
        />

        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          {/* Selected Credentials — clean hairline table-like list */}
          <motion.div {...revealProps} className="min-w-0">
            <h3 className="font-display mb-4 text-lg font-bold text-[var(--text-primary)]">
              {dict.selectedTitle}
            </h3>

            <div className="arch-card overflow-hidden rounded-2xl">
              <ul className="divide-y divide-[var(--border-subtle)]">
                {dict.selected.map((cred) => (
                  <li key={`${cred.issuer}-${cred.title}`} className="p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div className="min-w-0">
                        <h4 className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-[15px]">
                          {cred.title}
                        </h4>
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          {cred.issuer}
                        </p>
                      </div>
                      <div className="shrink-0 text-xs sm:text-end">
                        <p className="font-mono-tech text-[var(--text-muted)]">
                          {dict.issuedLabel}: {cred.issued}
                        </p>
                        <p
                          className={`mt-1 font-medium ${
                            cred.expired
                              ? "text-[var(--text-muted)]"
                              : "text-[var(--accent-gold)]"
                          }`}
                        >
                          {cred.validity}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Technical Learning Modules — expandable grouped collections */}
          <motion.div {...revealProps} transition={{ duration: 0.5, delay: 0.08 }} className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 gap-x-4">
              <h3 className="font-display min-w-0 text-lg font-bold text-[var(--text-primary)]">
                {dict.modulesTitle}
              </h3>
              <button
                type="button"
                onClick={toggleAll}
                className="text-xs font-semibold whitespace-nowrap text-[var(--accent-gold)] hover:underline"
              >
                {allOpen ? dict.collapseAllLabel : dict.viewAllLabel}
              </button>
            </div>

            <p className="mb-5 text-xs leading-relaxed text-[var(--text-muted)]">
              {dict.modulesDisclaimer}
            </p>

            <div className="space-y-4">
              {dict.collections.map((col) => {
                const isOpen = openIds.includes(col.id);
                return (
                  <div
                    key={col.id}
                    className="arch-card overflow-hidden rounded-2xl"
                  >
                    <button
                      type="button"
                      onClick={() => toggleOne(col.id)}
                      aria-expanded={isOpen}
                      aria-controls={`cred-panel-${col.id}`}
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 p-5 text-start transition-colors hover:bg-[var(--bg-secondary)]/60"
                    >
                      <div className="min-w-0">
                        <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                          {col.title}
                        </h4>
                        <p className="mt-1 text-xs text-[var(--text-muted)]">
                          {col.subtitle}
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--accent-gold)] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`cred-panel-${col.id}`}
                          initial={reducedMotion ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/40"
                        >
                          <div className="px-5 py-4">
                          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                            {col.items.map((topic, i) => (
                              <li
                                key={topic}
                                className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                              >
                                <span className="font-mono-tech mt-0.5 shrink-0 text-[10px] text-[var(--accent-gold)]">
                                  {String(i + 1).padStart(2, "0")}
                                </span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
