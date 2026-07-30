"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  Bot,
  BrainCircuit,
  Building2,
  Bug,
  Calendar,
  Cloud,
  Code,
  Compass,
  Eye,
  FileText,
  Globe,
  GraduationCap,
  LockKeyhole,
  Mail,
  MapPin,
  Monitor,
  Network,
  Rocket,
  Server,
  Shield,
  Star,
  Terminal,
  TrendingUp,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/** Canonical map: dictionary icon key → Lucide icon. No emojis anywhere. */
export const ICON_MAP = {
  shield: Shield,
  brain: BrainCircuit,
  server: Server,
  network: Network,
  bot: Bot,
  rocket: Rocket,
  graduation: GraduationCap,
  book: BookOpen,
  zap: Zap,
  lock: LockKeyhole,
  cloud: Cloud,
  globe: Globe,
  monitor: Monitor,
  code: Code,
  wrench: Wrench,
  chart: BarChart3,
  mail: Mail,
  file: FileText,
  hospital: Building2,
  bug: Bug,
  terminal: Terminal,
  calendar: Calendar,
  mappin: MapPin,
  star: Star,
  trending: TrendingUp,
  compass: Compass,
  eye: Eye,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof ICON_MAP;

export function DictIcon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const Icon = (ICON_MAP as Record<string, LucideIcon>)[name] ?? Star;
  return <Icon className={className} aria-hidden />;
}

/** Section header: gradient kicker line + h2 title + optional subtitle. */
export function SectionHeading({
  title,
  subtitle,
  align = "center",
}: {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mb-14 ${align === "center" ? "text-center" : "text-left"}`}
    >
      <div
        className={`neon-divider mb-5 h-px w-20 ${align === "center" ? "mx-auto" : ""}`}
        aria-hidden
      />
      <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
        <span className="text-gradient">{title}</span>
      </h2>
      {subtitle && (
        <p className="text-secondary mx-auto mt-4 max-w-2xl text-sm leading-relaxed sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

/** Animated count-up stat (value + suffix + label). */
export function Stat({
  value,
  suffix = "",
  label,
  infinite = false,
}: {
  value: number;
  suffix?: string;
  label: string;
  infinite?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || infinite) return;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setDisplay(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, infinite]);

  return (
    <div ref={ref} className="text-center sm:text-left">
      <div className="font-heading text-3xl font-bold sm:text-4xl">
        {infinite ? (
          <span className="text-gradient">∞</span>
        ) : (
          <>
            <span className="text-gradient tabular-nums">{display}</span>
            <span className="text-[var(--accent-primary)]">{suffix}</span>
          </>
        )}
      </div>
      <div className="text-secondary mt-1 text-xs tracking-wide sm:text-sm">{label}</div>
    </div>
  );
}

/** Wrapper that feeds --mx/--my CSS vars for the cursor-tracking glow. */
export function GlowTrack({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={`glow-track ${className}`}
    >
      {children}
    </div>
  );
}

/** Shared reveal preset. */
export const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};
