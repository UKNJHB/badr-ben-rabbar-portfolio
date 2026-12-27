"use client";

import { useEffect, useState, type PointerEvent as ReactPointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowDownRight, Download, Compass, ArrowRight } from "lucide-react";
import { ZelligeStarMark } from "@/components/Zellige";
import { HeroZelligeBackground } from "@/components/ZelligeBackground";
import { PROFILE_IMAGE_PATH } from "@/lib/data";
import { resumeHref, type Dictionary, type Locale } from "@/lib/site";

type HeroDict = Dictionary["hero"];

const PORTRAIT_ORBS = [
  { label: "AI", className: "-top-4 start-4 sm:-top-5 sm:-start-6", delay: 0, drift: -5 },
  { label: "Cybersecurity", className: "top-6 -end-1 sm:top-8 sm:-end-10", delay: 0.06, drift: 6 },
  { label: "Automation", className: "top-1/2 -start-1 -translate-y-1/2 sm:-start-14", delay: 0.12, drift: -6 },
  { label: "Networks", className: "top-[58%] -end-1 sm:-end-12", delay: 0.18, drift: 5 },
  { label: "Linux", className: "-bottom-3 start-6 sm:-bottom-5 sm:-start-4", delay: 0.24, drift: -4 },
  { label: "Cloud", className: "-bottom-3 end-6 sm:-bottom-5 sm:-end-4", delay: 0.3, drift: 4 },
] as const;

export default function Hero({ locale, dict }: { locale: Locale; dict: HeroDict }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [showOrbs, setShowOrbs] = useState(false);
  const reducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 160, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 160, damping: 20 });

  const handlePortraitMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 9);
    rawRotateX.set(-py * 9);
  };

  const handlePortraitLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  useEffect(() => {
    if (reducedMotion || dict.phrases.length <= 1) return;
    const id = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % dict.phrases.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [dict.phrases.length, reducedMotion]);

  return (
    <section
      id="home"
      aria-label={dict.name}
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36"
    >
      {/* Layered animated Moroccan Zellige composition */}
      <HeroZelligeBackground />

      <div className="relative z-[1] mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Primary typographic anchor */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0"
          >
            <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[var(--text-secondary)]">
              <ZelligeStarMark className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
              <span className="font-medium text-[var(--accent-gold)]">{dict.location}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[var(--text-primary)]">{dict.name}</span>
            </div>

            <a
              href="#contact"
              className="internship-badge-glow mb-5 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-md border border-[var(--accent-gold)]/45 bg-[var(--accent-gold-soft)]/55 px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
              />
              <span>{dict.internshipBadge}</span>
              <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
              <span className="font-semibold text-[var(--accent-gold)]">
                {dict.internshipDate}
              </span>
            </a>

            <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.85rem)] leading-[1.08] font-bold tracking-tight text-[var(--text-primary)]">
              {dict.headline}
            </h1>

            <p className="font-display mt-4 text-lg font-semibold text-[var(--accent-gold)] sm:text-xl">
              {dict.subtitle}
            </p>

            {/* Accessible animated rotating phrases */}
            <div
              className="mt-4 min-h-7 overflow-hidden sm:h-7"
              aria-live="polite"
              aria-atomic="true"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={phraseIndex}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-base font-medium text-[var(--text-primary)] sm:text-lg"
                >
                  {dict.phrases[phraseIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="mt-6 max-w-xl space-y-3 text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {Array.isArray(dict.description) ? (
                dict.description.map((p, idx) => <p key={idx}>{p}</p>)
              ) : (
                <p>{dict.description}</p>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-3">
              <a href="#projects" className="btn-primary btn-explore-glow group">
                {dict.ctaProjects}
                <ArrowDownRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
              </a>
              <a href="#journey" className="btn-secondary group">
                <Compass className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:rotate-12" aria-hidden="true" />
                {dict.ctaJourney}
              </a>
              <a
                href={resumeHref(locale)}
                download="Badre Ben Rabbar CV.pdf"
                hrefLang={locale}
                lang={locale}
                className="btn-secondary group"
              >
                <Download className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
                {dict.ctaCv}
              </a>
              <a href="#contact" className="btn-gold-ghost group">
                {dict.ctaContact}
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent-gold)] transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
              </a>
            </div>

            {dict.availability && (
              <div className="mt-6 flex items-start gap-2.5 text-xs text-[var(--text-secondary)] sm:text-sm">
                <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0">
                  {!reducedMotion && (
                    <motion.span
                      animate={{ scale: [1, 1.6, 1], opacity: [0.8, 0.2, 0.8] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-gold)] opacity-75"
                    />
                  )}
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-gold)]" />
                </span>
                <span className="min-w-0 font-medium tracking-tight">
                  {dict.availability}
                </span>
              </div>
            )}
          </motion.div>

          {/* Official uploaded portrait framed with dynamic gentle float, subtle 3D tilt & soft ambient glow behind */}
          <motion.div
            initial={{ opacity: 1, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setShowOrbs(true);
            }}
            onPointerMove={handlePortraitMove}
            onPointerLeave={() => {
              handlePortraitLeave();
              setShowOrbs(false);
            }}
            onClick={() => setShowOrbs((v) => !v)}
            style={{ perspective: 1000 }}
            className="relative mx-auto w-full min-w-0 max-w-[400px] cursor-pointer lg:max-w-[420px]"
          >
            {/* Soft animated golden halo anchored directly behind the portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 z-0 flex items-center justify-center sm:-inset-16"
            >
              <div
                className="zellige-anim-glow h-full w-full rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(209, 174, 104, 0.38) 0%, rgba(198, 161, 91, 0.16) 45%, transparent 72%)",
                }}
              />
            </div>
            <div
              aria-hidden="true"
              className="zellige-anim-breath pointer-events-none absolute -inset-6 -bottom-10 z-0 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle at 65% 60%, var(--zellige-glow-b) 0%, transparent 68%)",
              }}
            />

            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 6.5, repeat: Infinity, ease: "easeInOut" }
              }
              style={
                reducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
              className="relative z-[1] p-3 sm:p-4"
            >
              {/* Architectural hairline frame with subtle gold corner markers */}
              <span
                className="pointer-events-none absolute top-0 start-0 h-10 w-10 border-t-2 border-s-2 border-[var(--accent-gold)]"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute end-0 bottom-0 h-10 w-10 border-e-2 border-b-2 border-[var(--accent-gold)]"
                aria-hidden="true"
              />
              <div className="arch-card overflow-hidden rounded-2xl">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[var(--bg-secondary)]">
                  <img
                    src={PROFILE_IMAGE_PATH}
                    alt={dict.photoAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Golden glowing specialty star orbs emerging smoothly on hover/tap */}
              <AnimatePresence>
                {showOrbs &&
                  PORTRAIT_ORBS.map((orb) => (
                    <motion.span
                      key={orb.label}
                      aria-hidden="true"
                      initial={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.45, y: 6 }
                      }
                      animate={
                        reducedMotion
                          ? { opacity: 1 }
                          : {
                              opacity: 1,
                              scale: 1,
                              y: [0, orb.drift, 0],
                            }
                      }
                      exit={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.55, y: 4 }
                      }
                      transition={{
                        opacity: { duration: 0.22, delay: orb.delay },
                        scale: { duration: 0.28, delay: orb.delay, ease: [0.16, 1, 0.3, 1] },
                        y: reducedMotion
                          ? undefined
                          : {
                              duration: 3.4,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: orb.delay,
                            },
                      }}
                      className={`pointer-events-none absolute z-20 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-gold)]/70 bg-[var(--bg-card)]/95 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-[var(--text-primary)] shadow-[0_6px_20px_-6px_rgba(209,174,104,0.55)] backdrop-blur-sm ${orb.className}`}
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className="h-3 w-3 shrink-0 text-[var(--accent-gold)] drop-shadow-[0_0_5px_rgba(209,174,104,0.85)]"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <rect x="3.5" y="3.5" width="9" height="9" />
                        <rect x="3.5" y="3.5" width="9" height="9" transform="rotate(45 8 8)" />
                      </svg>
                      <span>{orb.label}</span>
                    </motion.span>
                  ))}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-width quiet highlights strip below the hero split */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-3">
          {dict.highlights.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="font-display text-2xl font-bold text-[var(--text-primary)] tabular-nums sm:text-[1.75rem]">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-[13px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
