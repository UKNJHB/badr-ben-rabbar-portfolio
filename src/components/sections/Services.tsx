"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, Check, ChevronRight, FolderGit2, X } from "lucide-react";
import { DictIcon, GlowTrack, SectionHeading } from "@/components/ui";
import type { Dictionary, Locale } from "@/lib/site";

type ServicesDict = Dictionary["services"];
type ServiceItem = ServicesDict["items"][number];

const N = 6;
const ARC_STEP = 0.46; // radians between cards
const RADIUS = 560;

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

/* ------------------------------------------------------------------ */
/*  Flowing 3D ribbon background (canvas) — reacts to scroll velocity  */
/* ------------------------------------------------------------------ */
function Ribbon({ progress }: { progress: MotionValue<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prog = useRef(0);
  useMotionValueEvent(progress, "change", (v) => (prog.current = v));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let phase = 0;
    let smoothVel = 0;
    let lastProg = 0;
    let accents = ["#00f0ff", "#4f46e5"];

    const readAccents = () => {
      const cs = getComputedStyle(document.documentElement);
      const a = cs.getPropertyValue("--accent-primary").trim();
      const b = cs.getPropertyValue("--accent-secondary").trim();
      if (a) accents[0] = a;
      if (b) accents[1] = b;
    };
    readAccents();
    const observer = new MutationObserver(readAccents);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      const dv = Math.abs(prog.current - lastProg);
      lastProg = prog.current;
      smoothVel = smoothVel * 0.9 + dv * 0.1;
      // idle slow wave; speeds up while the user is actively scrolling
      phase += 0.006 + Math.min(smoothVel * 2.2, 0.09);

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const layers = [
        { yOff: -46, amp: 34, width: 2.4, alpha: 0.5, speed: 1 },
        { yOff: 0, amp: 48, width: 3.2, alpha: 0.75, speed: 1.35 },
        { yOff: 52, amp: 30, width: 1.8, alpha: 0.4, speed: 0.8 },
      ];

      for (const l of layers) {
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, hexA(accents[0], l.alpha));
        grad.addColorStop(1, hexA(accents[1], l.alpha));
        ctx.beginPath();
        const mid = h * 0.58 + l.yOff;
        for (let x = -20; x <= w + 20; x += 8) {
          const y =
            mid +
            Math.sin(x * 0.0045 + phase * l.speed) * l.amp +
            Math.sin(x * 0.0018 - phase * l.speed * 0.6) * l.amp * 0.5;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = l.width;
        ctx.shadowColor = accents[0];
        ctx.shadowBlur = 14;
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
    };
    raf = requestAnimationFrame(draw);

    function hexA(hex: string, alpha: number) {
      const m = hex.replace("#", "");
      if (m.length !== 6) return hex;
      const r = parseInt(m.slice(0, 2), 16);
      const g = parseInt(m.slice(2, 4), 16);
      const b = parseInt(m.slice(4, 6), 16);
      return `rgba(${r},${g},${b},${alpha})`;
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [progress]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />;
}

/* ------------------------------------------------------------------ */
/*  One card travelling along the arc                                  */
/* ------------------------------------------------------------------ */
function ArcCard({
  index,
  item,
  progress,
  enter,
  prox,
  learnMore,
  onSelect,
}: {
  index: number;
  item: ServiceItem;
  progress: MotionValue<number>;
  enter: MotionValue<number>;
  prox: MotionValue<number>;
  learnMore: string;
  onSelect: (i: number) => void;
}) {
  const d = useTransform(progress, (p) => index - p * (N - 1));
  const x = useTransform(d, (v) => Math.sin(v * ARC_STEP) * RADIUS);
  const y = useTransform([d, enter], ([dv, e]) => {
    const arcY = Math.abs(dv as number) ** 1.6 * 26;
    return arcY + (1 - (e as number)) * 260;
  });
  const z = useTransform(d, (v) => (Math.cos(v * ARC_STEP) - 1) * 340);
  const rotateY = useTransform(d, (v) => (-v * ARC_STEP * 180) / Math.PI);
  const baseScale = useTransform(d, (v) => Math.max(0.66, 1.2 - Math.abs(v) * 0.24));
  const scale = useTransform([baseScale, prox], ([s, p]) => (s as number) * (1 + (p as number) * 0.05));
  const opacity = useTransform([d, enter], ([dv, e]) => {
    const v = dv as number;
    if (Math.abs(v) > 2.7) return 0;
    return (1 - Math.abs(v) * 0.13) * (e as number);
  });
  const blur = useTransform(d, (v) => Math.min(Math.abs(v) * 1.7, 6));
  const filter = useMotionTemplate`blur(${blur}px)`;
  const glowAlpha = useTransform([d, prox], ([dv, p]) => {
    const center = Math.max(0, 1 - Math.abs(dv as number));
    return Math.min(0.85, center * 0.7 + (p as number) * 0.25);
  });
  const boxShadow = useMotionTemplate`0 0 42px rgba(0, 240, 255, ${glowAlpha})`;
  const zIndex = useTransform(d, (v) => 30 - Math.round(Math.abs(v) * 6));
  const pointerEvents = useTransform(d, (v): "auto" | "none" => (Math.abs(v) > 1.1 ? "none" : "auto"));
  const descOpacity = useTransform(d, (v) => Math.max(0, 1 - Math.abs(v) * 2.1));

  return (
    <motion.div
      style={{ x, y, z, rotateY, scale, opacity, filter, zIndex, pointerEvents }}
      className="absolute top-1/2 left-1/2 -mt-[168px] -ml-[150px] h-[336px] w-[300px] will-change-transform"
    >
      <motion.div style={{ boxShadow }} className="glass h-full rounded-3xl border border-[var(--border-card)]">
        <div className="flex h-full flex-col p-6">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[var(--border-card)] bg-[var(--chip-bg)]">
            <DictIcon name={item.icon} className="h-6 w-6 text-[var(--accent-primary)]" />
          </span>
          <h3 className="font-heading mt-4 text-lg font-bold">{item.title}</h3>
          <motion.p style={{ opacity: descOpacity }} className="text-secondary mt-2 text-sm leading-relaxed">
            {item.desc}
          </motion.p>
          <motion.button
            type="button"
            style={{ opacity: descOpacity }}
            onClick={() => onSelect(index)}
            className="mt-auto inline-flex items-center gap-1.5 self-start rounded-full border border-[var(--accent-primary)]/50 px-4 py-2 text-xs font-bold text-[var(--accent-primary)] transition-colors hover:bg-[var(--chip-bg)]"
          >
            {learnMore}
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
export default function Services({ dict, locale }: { dict: ServicesDict; locale: Locale }) {
  const desktop = useIsDesktop();
  const outerRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const fallbackProgress = useMotionValue(0.15);
  const fallbackEnter = useMotionValue(1);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({ target: mounted ? outerRef : undefined, offset: ["start start", "end end"] });
  const { scrollYProgress: enterRaw } = useScroll({ target: mounted ? outerRef : undefined, offset: ["start end", "start 35%"] });
  const activeProgress = mounted ? scrollYProgress : fallbackProgress;
  const activeEnter = mounted ? enterRaw : fallbackEnter;

  // mouse-proximity tracking (spring-smoothed per card)
  const proxTarget = useRef<number[]>(Array(N).fill(0));
  const proxValues = useProximities(N);
  const progRef = useRef(0);
  useMotionValueEvent(activeProgress, "change", (v) => (progRef.current = v));
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      proxValues.forEach((mv, i) => {
        const next = mv.get() + (proxTarget.current[i] - mv.get()) * 0.14;
        mv.set(next);
      });
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [proxValues]);

  useEffect(() => {
    if (!desktop) return;
    const onMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      for (let i = 0; i < N; i++) {
        const dv = i - progRef.current * (N - 1);
        const cardX = cx + Math.sin(dv * ARC_STEP) * RADIUS;
        const cardY = cy + Math.abs(dv) ** 1.6 * 26;
        const dist = Math.hypot(e.clientX - cardX, e.clientY - cardY);
        proxTarget.current[i] = Math.max(0, 1 - dist / 340);
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [desktop]);

  // overlay helpers
  useEffect(() => {
    if (selected === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const item = selected !== null ? dict.items[selected] : null;

  return (
    <section id="services" aria-label={dict.title} className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6">
      <SectionHeading title={dict.title} subtitle={dict.subtitle} />
      <p className="text-secondary mx-auto -mt-8 mb-10 max-w-2xl text-center leading-relaxed">
        {dict.description}
      </p>

      {desktop ? (
        <div ref={outerRef} className="relative h-[300vh]">
          <div ref={containerRef} className="sticky top-0 flex h-screen items-center justify-center overflow-hidden" style={{ perspective: 1200 }}>
            <Ribbon progress={scrollYProgress} />
            <p className="text-secondary absolute top-24 left-1/2 flex -translate-x-1/2 items-center gap-2 text-xs tracking-widest uppercase" aria-hidden>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              {dict.scrollHint}
            </p>
            <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
              {dict.items.map((it, i) => (
                <ArcCard
                  key={it.title}
                  index={i}
                  item={it}
                  progress={activeProgress}
                  enter={activeEnter}
                  prox={proxValues[i]}
                  learnMore={dict.learnMore}
                  onSelect={setSelected}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* accessible flat fallback: swipeable grid, never worse than a card grid */
        <div className="grid gap-5 sm:grid-cols-2">
          {dict.items.map((it, i) => (
            <GlowTrack key={it.title} className="glass glass-hover flex flex-col rounded-3xl p-6">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[var(--border-card)] bg-[var(--chip-bg)]">
                <DictIcon name={it.icon} className="h-6 w-6 text-[var(--accent-primary)]" />
              </span>
              <h3 className="font-heading mt-4 text-lg font-bold">{it.title}</h3>
              <p className="text-secondary mt-2 text-sm leading-relaxed">{it.desc}</p>
              <button
                type="button"
                onClick={() => setSelected(i)}
                className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-semibold text-[var(--accent-primary)]"
              >
                {dict.learnMore}
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            </GlowTrack>
          ))}
        </div>
      )}

      {/* ------------------------- Learn More overlay ------------------------- */}
      <AnimatePresence>
        {item && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-black/65 p-4 backdrop-blur-md"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
          >
            <motion.div
              initial={{ scale: 0.92, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 26 }}
              className="glass my-8 w-full max-w-2xl rounded-3xl p-7 sm:p-9"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[var(--border-card)] bg-[var(--chip-bg)]">
                    <DictIcon name={item.icon} className="h-7 w-7 text-[var(--accent-primary)]" />
                  </span>
                  <h3 className="font-heading text-2xl font-bold">
                    <span className="text-gradient">{item.title}</span>
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label={dict.overlay.close}
                  className="glass grid h-9 w-9 shrink-0 place-items-center rounded-full"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>

              <h4 className="font-heading mt-7 text-sm font-bold tracking-wider uppercase text-[var(--accent-primary)]">
                {dict.overlay.deepDive}
              </h4>
              <p className="text-secondary mt-2 leading-relaxed">{item.desc}</p>

              <h4 className="font-heading mt-6 text-sm font-bold tracking-wider uppercase text-[var(--accent-primary)]">
                {dict.overlay.whatICanDo}
              </h4>
              <ul className="mt-3 space-y-2">
                {item.whatICanDo.map((w) => (
                  <li key={w} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden />
                    {w}
                  </li>
                ))}
              </ul>

              <h4 className="font-heading mt-6 text-sm font-bold tracking-wider uppercase text-[var(--accent-primary)]">
                {dict.overlay.coreTech}
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.coreTech.map((t) => (
                  <li key={t} className="chip rounded-full px-3 py-1 text-xs font-semibold text-[var(--text-primary)]">{t}</li>
                ))}
              </ul>

              <h4 className="font-heading mt-6 text-sm font-bold tracking-wider uppercase text-[var(--accent-primary)]">
                {dict.overlay.related}
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {item.related.map((r) => (
                  <li key={r.slug + r.label}>
                    <Link
                      href={`/${locale}/projects/${r.slug}`}
                      className="btn-outline inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden />
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  setSelected(null);
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                {dict.overlay.inquire}
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/** Fixed-count hook: one damped proximity value per card (count never changes). */
function useProximities(count: number): MotionValue<number>[] {
  const values: MotionValue<number>[] = [];  
  for (let i = 0; i < count; i++) {
    // eslint-disable-next-line react-hooks/rules-of-hooks -- fixed, stable count
    values.push(useMotionValue(0));
  }
  return values;
}
