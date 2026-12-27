"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Network, Server, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import { SectionHeading, revealProps } from "@/components/ui";
import { ZelligeSectionBackdrop } from "@/components/ZelligeBackground";
import type { Dictionary } from "@/lib/site";

type DomainsDict = Dictionary["domains"];

const DOMAIN_ICONS: Record<string, LucideIcon> = {
  systems: Server,
  networking: Network,
  security: ShieldCheck,
  tools: Wrench,
};

export default function Domains({ dict }: { dict: DomainsDict }) {
  const [selected, setSelected] = useState<string>("all");

  const visible =
    selected === "all"
      ? dict.categories
      : dict.categories.filter((cat) => cat.id === selected);

  return (
    <section
      id="domains"
      aria-label={dict.title}
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24"
    >
      <ZelligeSectionBackdrop variant="domains" />
      <div className="relative z-[1] mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            kicker={dict.kicker}
            title={dict.title}
            subtitle={dict.subtitle}
          />

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label={dict.title}
            className="scrollbar-none -mx-4 mb-10 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 lg:mb-12"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selected === "all"}
              onClick={() => setSelected("all")}
              className={`min-h-[40px] sm:min-h-[38px] shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                selected === "all"
                  ? "bg-[var(--navy-solid)] text-[var(--on-navy)] dark:bg-[var(--accent-gold)] dark:text-[var(--on-gold)]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {dict.allFilter}
            </button>
            {dict.categories.map((cat) => {
              const active = selected === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(cat.id)}
                  className={`min-h-[40px] sm:min-h-[38px] shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? "bg-[var(--navy-solid)] text-[var(--on-navy)] dark:bg-[var(--accent-gold)] dark:text-[var(--on-gold)]"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 2x2 grid for the 4 core technical skill categories */}
        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((cat, idx) => {
            const Icon = DOMAIN_ICONS[cat.id] ?? Server;
            return (
              <motion.article
                key={cat.id}
                {...revealProps}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.2) }}
                className="arch-card arch-card-hover flex h-full flex-col rounded-2xl p-6"
              >
                <div className="mb-4 flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--bg-secondary)] text-[var(--accent-gold)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {cat.description}
                    </p>
                  </div>
                </div>

                {/* Clean hairline rows with honest learning-stage labels (zero percentages) */}
                <ul className="mt-2 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                  {cat.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    >
                      <span className="min-w-0 font-medium text-[var(--text-primary)]">
                        {item.name}
                      </span>
                      <span className="shrink-0 text-xs font-medium whitespace-nowrap text-[var(--text-muted)]">
                        {item.stage}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Quiet honest footer preserving AI exploration topics & stage legend */}
        <div className="mt-8 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          {dict.exploringItems && dict.exploringItems.length > 0 && (
            <p className="leading-relaxed">
              <span className="font-semibold text-[var(--text-primary)]">
                {dict.exploringLabel}:
              </span>{" "}
              {dict.exploringItems.join(" · ")}
            </p>
          )}
          {dict.stageLegend && dict.stageLegend.length > 0 && (
            <p className="font-mono-tech shrink-0 text-[11px] opacity-85">
              {dict.stageLegend.join(" · ")}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
