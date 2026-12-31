"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Cloud,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading, revealProps } from "@/components/ui";
import { ZelligeSectionBackdrop } from "@/components/ZelligeBackground";
import type { Dictionary } from "@/lib/site";

type DomainsDict = Dictionary["domains"];

const DOMAIN_ICONS: Record<string, LucideIcon> = {
  systems: Server,
  networking: Network,
  virtualization: Cloud,
  security: ShieldCheck,
  tools: Terminal,
};

function statusStyles(status: string): string {
  if (status === "practiced") {
    return "border-[var(--accent-gold)]/50 bg-[var(--accent-gold-soft)]/55 text-[var(--text-primary)] dark:text-[var(--accent-gold)]";
  }
  return "border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]";
}

function StatusDot({ status }: { status: string }) {
  if (status === "practiced") {
    return (
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="h-1.5 w-1.5 shrink-0 rounded-full border border-[var(--text-muted)]"
    />
  );
}

export default function Domains({ dict }: { dict: DomainsDict }) {
  const [selected, setSelected] = useState<string>("all");

  const visible =
    selected === "all"
      ? dict.categories
      : dict.categories.filter((cat) => cat.id === selected);

  const isFiltered = selected !== "all";
  const hasStudying = dict.categories.some((cat) =>
    cat.items.some((item) => item.status === "studying")
  );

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

          {/* Compact learning status key */}
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs lg:mb-12">
            <span
              className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1 font-medium ${statusStyles("practiced")}`}
            >
              <StatusDot status="practiced" />
              <span>{dict.statusLegend.practiced}</span>
            </span>
            {hasStudying && (
              <span
                className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1 font-medium ${statusStyles("studying")}`}
              >
                <StatusDot status="studying" />
                <span>{dict.statusLegend.studying}</span>
              </span>
            )}
          </div>
        </div>

        {/* Category filter tabs */}
        <div
          role="tablist"
          aria-label={dict.title}
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selected === "all"}
            onClick={() => setSelected("all")}
            className={`min-h-[40px] shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:min-h-[38px] ${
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
                className={`min-h-[40px] shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:min-h-[38px] ${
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

        {/* Balanced 5-category grid: 3 across on row 1, 2 equal cards on row 2 */}
        <div
          className={
            isFiltered
              ? "mx-auto max-w-2xl"
              : "grid gap-6 md:grid-cols-2 lg:grid-cols-6"
          }
        >
          {visible.map((cat, idx) => {
            const Icon = DOMAIN_ICONS[cat.id] ?? Server;
            const spanClass = isFiltered
              ? ""
              : idx < 3
                ? "lg:col-span-2"
                : "lg:col-span-3";
            const tabletSpan =
              !isFiltered && idx === 4 ? "md:col-span-2" : "";

            return (
              <motion.article
                key={cat.id}
                {...revealProps}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.16) }}
                className={`arch-card arch-card-hover flex h-full flex-col rounded-2xl p-5 sm:p-6 ${tabletSpan} ${spanClass}`}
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

                {/* Clean hairline rows with honest status indicators (no percentages) */}
                <ul className="mt-2 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                  {cat.items.map((item) => {
                    const label =
                      item.status === "practiced"
                        ? dict.statusLabels.practiced
                        : dict.statusLabels.studying;

                    return (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-3 py-2.5 text-sm"
                      >
                        <span
                          dir="ltr"
                          className="min-w-0 text-start font-medium text-[var(--text-primary)] [unicode-bidi:isolate]"
                        >
                          {item.name}
                        </span>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${statusStyles(item.status)}`}
                        >
                          <StatusDot status={item.status} />
                          <span>{label}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Quiet 2nd-year OFPPT curriculum strip */}
        <div className="mt-8 flex flex-col gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 px-5 py-4 text-xs sm:flex-row sm:items-start sm:gap-4">
          <div className="flex shrink-0 items-center gap-2 font-semibold text-[var(--text-primary)]">
            <BookOpen
              className="h-4 w-4 text-[var(--accent-gold)]"
              aria-hidden="true"
            />
            <span>{dict.curriculumLabel}</span>
          </div>
          <p className="leading-relaxed text-[var(--text-secondary)]">
            {dict.curriculumModules.join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
