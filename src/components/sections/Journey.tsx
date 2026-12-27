"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  BookOpen,
  ChevronDown,
  Compass,
  GraduationCap,
  Server,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui";
import { ZelligeStarMark } from "@/components/Zellige";
import type { Dictionary } from "@/lib/site";

type JourneyDict = Dictionary["journey"];

const ICON_MAP: Record<string, LucideIcon> = {
  graduation: GraduationCap,
  university: BookOpen,
  server: Server,
  compass: Compass,
};

function milestoneTypeKey(id: string, isFuture?: boolean): keyof JourneyDict["types"] {
  if (isFuture) return "goal";
  if (id === "cmc-diploma") return "current";
  return "education";
}

export default function Journey({ dict }: { dict: JourneyDict }) {
  const [openId, setOpenId] = useState<string | null>("cmc-diploma");
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="journey"
      aria-label={dict.title}
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24"
    >
      {/* Calm anchored minimal Moroccan geometric texture */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="zellige-mask-edges absolute inset-0 opacity-65">
          <div className="zellige-minimal absolute inset-0" />
        </div>
        {/* Forward-looking golden ambient wash behind the FUTURE destination */}
        <div
          className="zellige-anim-breath absolute -bottom-28 inset-x-0 mx-auto h-[380px] w-[540px] max-w-full rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--zellige-glow-a) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-[1] mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker={dict.kicker}
          title={dict.title}
          subtitle={dict.subtitle}
        />

        {/* Interactive vertical timeline */}
        <div ref={timelineRef} className="relative mt-12">
          {/* Base rail (start-aligned on mobile, centered on desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 start-6 w-px bg-[var(--border-subtle)] md:start-1/2 md:-translate-x-1/2 rtl:md:translate-x-1/2"
          />

          {/* Scroll-driven animated gold progress rail */}
          <motion.div
            aria-hidden="true"
            style={
              reducedMotion
                ? undefined
                : { scaleY: lineScale, transformOrigin: "top" }
            }
            className="absolute top-2 bottom-2 start-6 w-[2px] rounded-full bg-gradient-to-b from-[var(--navy-solid)] via-[var(--accent-gold)] to-[var(--accent-gold)] md:start-1/2 md:-translate-x-1/2 rtl:md:translate-x-1/2 dark:from-[#5D82BF] dark:via-[var(--accent-gold)] dark:to-[#E8CB86]"
          />

          <ol className="space-y-8 sm:space-y-10">
            {dict.milestones.map((m, idx) => {
              const Icon = ICON_MAP[m.icon] ?? Compass;
              const isExpanded = openId === m.id;
              const isEven = idx % 2 === 0;
              const isFuture = m.isFuture;

              if (isFuture) {
                return (
                  <motion.li
                    key={m.id}
                    initial={{ opacity: 1, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="relative pt-4 md:pt-8"
                  >
                    {/* Refined glowing gold destination node */}
                    <div className="absolute top-4 start-6 z-[2] -translate-x-1/2 md:start-1/2 rtl:translate-x-1/2">
                      <span
                        aria-hidden="true"
                        className={`absolute -inset-2.5 rounded-full bg-[var(--accent-gold)]/25 blur-md ${
                          reducedMotion ? "" : "zellige-anim-glow"
                        }`}
                      />
                      <span className="relative grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--accent-gold)] bg-[var(--bg-primary)] text-[var(--accent-gold)] shadow-lg shadow-[#D1AE68]/25">
                        <ZelligeStarMark className="h-5 w-5" />
                      </span>
                    </div>

                    {/* Centered forward-looking FUTURE card */}
                    <div className="min-w-0 ps-14 sm:ps-16 md:mx-auto md:max-w-2xl md:ps-0 md:pt-16">
                      <div
                        className={`arch-card relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                          isExpanded
                            ? "border-[var(--accent-gold)] shadow-[0_0_32px_-12px_rgba(209,174,104,0.45)]"
                            : "border-[var(--accent-gold)]/45 hover:border-[var(--accent-gold)] hover:shadow-[0_0_26px_-14px_rgba(209,174,104,0.38)]"
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-px"
                          style={{
                            background:
                              "linear-gradient(to right, transparent 0%, var(--accent-gold) 50%, transparent 100%)",
                          }}
                        />

                        <button
                          type="button"
                          onClick={() => toggle(m.id)}
                          aria-expanded={isExpanded}
                          aria-controls={`journey-panel-${m.id}`}
                          className="w-full p-6 text-start transition-colors hover:bg-[var(--accent-gold-soft)]/30 sm:p-7"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[var(--accent-gold)]">
                                <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-gold)]/55 bg-[var(--accent-gold-soft)] px-2 py-0.5 font-mono-tech text-[11px] font-bold tracking-wider text-[var(--accent-gold)]">
                                  {m.period}
                                </span>
                                <span className="font-medium text-[var(--text-secondary)]">
                                  {dict.futureTag}
                                </span>
                              </div>
                              <h3 className="font-display mt-2 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                                {m.title}
                              </h3>
                              {m.institution && m.institution !== dict.futureTag && (
                                <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                                  {m.institution}
                                </p>
                              )}
                            </div>
                            <ChevronDown
                              aria-hidden="true"
                              className={`mt-1 h-5 w-5 shrink-0 text-[var(--accent-gold)] transition-transform duration-200 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </div>

                          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                            {m.summary}
                          </p>

                          <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
                            <span>
                              {isExpanded ? dict.collapseLabel : dict.expandLabel}
                            </span>
                          </p>
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              id={`journey-panel-${m.id}`}
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{
                                duration: reducedMotion ? 0 : 0.28,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60"
                            >
                              <div className="p-6 sm:px-7">
                                <p className="font-display mb-3 text-xs font-semibold tracking-wide text-[var(--accent-gold)]">
                                  {m.detailsTitle}
                                </p>
                                <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                                  {m.details.map((item) => (
                                    <li
                                      key={item}
                                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
                                      />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.li>
                );
              }

              return (
                <motion.li
                  key={m.id}
                  initial={{ opacity: 1, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.04, 0.16),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative grid md:grid-cols-2 md:gap-12"
                >
                  {/* Central timeline milestone icon node */}
                  <div className="absolute top-5 start-6 z-[2] -translate-x-1/2 md:start-1/2 rtl:translate-x-1/2">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-full border transition-all duration-300 ${
                        isExpanded
                          ? "border-[var(--accent-gold)] bg-[var(--navy-solid)] text-[var(--accent-gold)] shadow-[0_0_20px_-4px_rgba(209,174,104,0.55)] dark:bg-[var(--accent-gold)] dark:text-[var(--on-gold)]"
                          : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--accent-gold)]"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Alternating card column on desktop */}
                  <div
                    className={`min-w-0 ps-14 sm:ps-16 md:ps-0 ${
                      isEven ? "md:col-start-1 md:pe-6" : "md:col-start-2 md:ps-6"
                    }`}
                  >
                    <article
                      className={`arch-card overflow-hidden rounded-2xl transition-all duration-300 ${
                        isExpanded
                          ? "border-[var(--accent-gold)] shadow-[0_0_26px_-14px_rgba(209,174,104,0.42)]"
                          : "arch-card-hover"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggle(m.id)}
                        aria-expanded={isExpanded}
                        aria-controls={`journey-panel-${m.id}`}
                        className="w-full p-5 text-start transition-colors hover:bg-[var(--bg-secondary)]/40 sm:p-6"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                              <span
                                dir="ltr"
                                className="font-mono-tech font-semibold text-[var(--accent-gold)] [unicode-bidi:isolate]"
                              >
                                {m.period}
                              </span>
                              {m.id === "cmc-diploma" ? (
                                <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-gold)]/55 bg-[var(--accent-gold-soft)] px-2 py-0.5 font-mono-tech text-[10px] font-bold tracking-wider text-[var(--text-primary)] dark:text-[var(--accent-gold)]">
                                  <span
                                    aria-hidden="true"
                                    className={`h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)] ${
                                      reducedMotion ? "" : "animate-pulse"
                                    }`}
                                  />
                                  {dict.currentBadge}
                                </span>
                              ) : (
                                <>
                                  <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
                                  <span className="font-medium text-[var(--text-muted)]">
                                    {dict.types[milestoneTypeKey(m.id, m.isFuture)]}
                                  </span>
                                </>
                              )}
                            </div>
                            <h3 className="font-display mt-1.5 text-base font-bold leading-snug text-[var(--text-primary)] sm:text-lg">
                              {m.title}
                            </h3>
                            <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                              {m.institution}
                            </p>
                          </div>
                          <ChevronDown
                            aria-hidden="true"
                            className={`mt-1 h-4 w-4 shrink-0 text-[var(--accent-gold)] transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {m.summary}
                        </p>

                        <p className="mt-3 text-xs font-semibold text-[var(--text-muted)]">
                          {isExpanded ? dict.collapseLabel : dict.expandLabel}
                        </p>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            id={`journey-panel-${m.id}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{
                              duration: reducedMotion ? 0 : 0.25,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55"
                          >
                            <div className="p-5 sm:px-6">
                              <p className="font-display mb-2.5 text-xs font-semibold text-[var(--accent-gold)]">
                                {m.detailsTitle}
                              </p>
                              <ul className="space-y-2">
                                {m.details.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
