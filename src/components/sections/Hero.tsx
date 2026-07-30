"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download, FolderKanban, Terminal } from "lucide-react";
import { Stat } from "@/components/ui";
import { resumeHref, type Dictionary, type Locale } from "@/lib/site";

const ShieldScene = dynamic(() => import("@/components/three/ShieldScene"), {
  ssr: false,
  loading: () => <div className="hud-pulse mx-auto h-40 w-40 rounded-full border border-[var(--border-card)]" />,
});

type HeroDict = Dictionary["hero"];

const tagPositions = [
  "top-[6%] left-[8%]",
  "top-[14%] right-[4%]",
  "top-[48%] -left-[2%]",
  "bottom-[16%] right-[8%]",
  "bottom-[4%] left-[24%]",
];

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let word = 0;
    let char = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = words[word];
      if (!deleting) {
        char++;
        setText(current.slice(0, char));
        if (char === current.length) {
          deleting = true;
          timer = setTimeout(tick, 1600);
          return;
        }
        timer = setTimeout(tick, 75);
      } else {
        char--;
        setText(current.slice(0, char));
        if (char === 0) {
          deleting = false;
          word = (word + 1) % words.length;
          timer = setTimeout(tick, 300);
          return;
        }
        timer = setTimeout(tick, 38);
      }
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [words]);
  return text;
}

export default function Hero({ locale, dict }: { locale: Locale; dict: HeroDict }) {
  const typed = useTypewriter(dict.words);
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const fallbackProgress = useMotionValue(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: mounted ? sectionRef : undefined,
    offset: ["start start", "end start"],
  });
  const activeProgress = mounted ? scrollYProgress : fallbackProgress;
  // Hero shield smoothly shrinks/dims into the background as About approaches
  const shieldScale = useTransform(activeProgress, [0, 1], [1, 0.55]);
  const shieldOpacity = useTransform(activeProgress, [0, 0.85], [1, 0.12]);
  const contentY = useTransform(activeProgress, [0, 1], [0, 60]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section
      ref={sectionRef}
      aria-label={dict.name}
      className="relative mx-auto flex min-h-screen max-w-7xl items-center px-4 pt-24 pb-16 sm:px-6 lg:pt-16"
    >
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ------- Left / main content ------- */}
        <motion.div variants={container} initial="hidden" animate="show" style={{ y: contentY }}>
          <motion.div variants={item}>
            <span
              role="status"
              aria-label={dict.badgeAria}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-primary)]/40 bg-[var(--bg-card)] px-4 py-1.5 text-sm font-medium backdrop-blur-md"
            >
              <Terminal className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden />
              <span className="text-gradient font-semibold">{typed}</span>
              <span className="caret-blink text-[var(--accent-primary)]" aria-hidden>|</span>
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-heading mt-6 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-[3.6rem]"
          >
            {dict.headingPre}{" "}
            <span className="text-gradient">{dict.headingGradient}</span>{" "}
            {dict.headingPost}
          </motion.h1>

          <motion.p variants={item} className="mt-6 text-lg sm:text-xl">
            <strong className="font-heading font-bold text-[var(--accent-primary)]">{dict.name}</strong>
          </motion.p>
          <motion.p variants={item} className="text-secondary mt-1 text-sm font-medium tracking-wide sm:text-base">
            {dict.role}
          </motion.p>

          <motion.p variants={item} className="text-secondary mt-6 max-w-xl leading-relaxed">
            {dict.desc1}
          </motion.p>
          <motion.p variants={item} className="text-secondary mt-3 max-w-xl leading-relaxed">
            {dict.desc2}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary sm:min-w-[190px]">
              <FolderKanban className="h-4 w-4" aria-hidden />
              {dict.ctaProjects}
            </a>
            <a
              href={resumeHref(locale)}
              download
              hrefLang={locale}
              lang={locale}
              className="btn-outline sm:min-w-[190px]"
            >
              <Download className="h-4 w-4" aria-hidden />
              {dict.ctaResume}
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)]"
            >
              {dict.ctaContact}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-12 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4"
            aria-label="Statistics"
          >
            {dict.stats.map((s) => (
              <Stat key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
            <Stat value={0} label={dict.statInfinite} infinite />
          </motion.div>
        </motion.div>

        {/* ------- Right / 3D shield ------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.25 }}
          style={{ scale: shieldScale, opacity: shieldOpacity }}
          className="group relative mx-auto aspect-square w-full max-w-[540px]"
        >
          <div className="absolute inset-0 -z-0 rounded-full bg-[radial-gradient(circle_at_center,var(--glow-soft),transparent_62%)] blur-2xl" aria-hidden />
          <ShieldScene />
          {/* floating glass tags on hover */}
          {dict.tags.map((tag, i) => (
            <span
              key={tag}
              className={`glass animate-float absolute rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-primary)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${tagPositions[i % tagPositions.length]}`}
              style={{ animationDelay: `${i * 0.7}s` }}
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
