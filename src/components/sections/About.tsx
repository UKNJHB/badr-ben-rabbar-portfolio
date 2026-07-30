"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, Eye } from "lucide-react";
import { DictIcon, GlowTrack, SectionHeading, reveal } from "@/components/ui";
import type { Dictionary } from "@/lib/site";

type AboutDict = Dictionary["about"];

const tagSpots = [
  "top-2 -left-2",
  "top-6 -right-3",
  "top-1/2 -left-4",
  "bottom-8 -right-2",
  "-bottom-2 left-1/3",
];

function ScannerPhoto({ dict }: { dict: AboutDict }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = wrap.current;
    const target = inner.current;
    if (!el || !target) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    target.style.transform = `perspective(900px) rotateY(${nx * 10}deg) rotateX(${ny * -10}deg)`;
  };
  const onLeave = () => {
    if (inner.current)
      inner.current.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
  };

  return (
    <div
      ref={wrap}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative mx-auto w-full max-w-sm"
    >
      {/* ambient aura */}
      <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle_at_center,var(--glow-soft),transparent_62%)] blur-2xl" aria-hidden />
      {/* rotating HUD ring */}
      <div
        className="animate-spin-slow absolute -inset-5 rounded-full border border-dashed border-[var(--accent-primary)]/40 [--spin-duration:26s]"
        aria-hidden
      />
      <div className="absolute -inset-5 rounded-full" aria-hidden>
        <span className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--accent-primary)] shadow-[0_0_12px_var(--glow-soft)]" />
      </div>

      <div ref={inner} className="relative transition-transform duration-300 ease-out will-change-transform">
        {/* HUD corner frame */}
        <div className="absolute -inset-2.5 z-10" aria-hidden>
          {["top-0 left-0 border-t-2 border-l-2", "top-0 right-0 border-t-2 border-r-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"].map(
            (pos) => (
              <span key={pos} className={`absolute h-8 w-8 border-[var(--accent-primary)] ${pos}`} />
            ),
          )}
        </div>

        <div className="glass relative overflow-hidden rounded-2xl">
          <Image
            src="/images/profile.jpg"
            alt={dict.photoAlt}
            width={640}
            height={800}
            priority
            className="aspect-[4/5] w-full object-cover object-top"
          />
          {/* circuit backdrop shimmer */}
          <div className="absolute inset-0 bg-[linear-gradient(160deg,transparent_55%,var(--glow-softer))] mix-blend-overlay" aria-hidden />
          {/* vertical scanning line */}
          <div
            className="scan-line absolute inset-x-0 h-16 bg-[linear-gradient(180deg,transparent,var(--glow-soft),transparent)]"
            aria-hidden
          />
        </div>

        {/* hover tag words */}
        {dict.photoTags.map((tag, i) => (
          <span
            key={tag}
            className={`glass animate-float absolute z-20 rounded-full px-3 py-1 text-xs font-semibold text-[var(--accent-primary)] opacity-0 transition-all duration-500 group-hover:opacity-100 ${tagSpots[i % tagSpots.length]}`}
            style={{ animationDelay: `${i * 0.6}s` }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function About({ dict }: { dict: AboutDict }) {
  return (
    <section id="about" aria-label={dict.title} className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 sm:py-28">
      {/* ambient mini-shield echo from the hero */}
      <DictIcon
        name="shield"
        className="pointer-events-none absolute -top-4 right-8 h-40 w-40 text-[var(--accent-primary)]/10"
      />
      <SectionHeading title={dict.title} />

      <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <motion.div {...reveal}>
          <ScannerPhoto dict={dict} />
        </motion.div>

        <div className="space-y-9">
          <motion.p {...reveal} className="font-heading text-xl font-semibold sm:text-2xl">
            <span className="text-gradient">{dict.subtitle}</span>
          </motion.p>

          <motion.p {...reveal} transition={{ ...reveal.transition, delay: 0.08 }} className="text-secondary leading-relaxed">
            {dict.bio}
          </motion.p>

          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.14 }} className="grid gap-4 sm:grid-cols-2">
            {[
              { Icon: Compass, title: dict.mission.title, text: dict.mission.text },
              { Icon: Eye, title: dict.vision.title, text: dict.vision.text },
            ].map(({ Icon, title, text }) => (
              <GlowTrack key={title} className="glass glass-hover rounded-2xl p-6">
                <div className="mb-3.5 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border-card)] bg-[var(--chip-bg)]">
                    <Icon className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden />
                  </span>
                  <h3 className="font-heading text-base font-semibold">{title}</h3>
                </div>
                <p className="text-secondary text-sm leading-relaxed">{text}</p>
              </GlowTrack>
            ))}
          </motion.div>

          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.2 }}>
            <h3 className="font-heading mb-4 text-lg font-semibold">{dict.driveTitle}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {dict.drive.map((d, i) => (
                <motion.div
                  key={d.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -5, rotateX: 2, rotateY: -2 }}
                >
                  <GlowTrack className="glass glass-hover h-full rounded-2xl p-6">
                    <span className="mb-3.5 grid h-11 w-11 place-items-center rounded-xl border border-[var(--border-card)] bg-[var(--chip-bg)]">
                      <DictIcon name={d.icon} className="h-5 w-5 text-[var(--accent-primary)]" />
                    </span>
                    <h4 className="font-heading text-sm font-semibold">{d.title}</h4>
                    <p className="text-secondary mt-1.5 text-sm leading-relaxed">{d.text}</p>
                  </GlowTrack>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.24 }}>
            <h3 className="font-heading mb-4 text-lg font-semibold">{dict.valuesTitle}</h3>
            <ul className="flex flex-wrap gap-2.5">
              {dict.values.map((v) => (
                <li
                  key={v}
                  className="chip rounded-full px-4 py-1.5 text-xs font-medium transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  {v}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.blockquote
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.28 }}
            className="relative rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6 pl-8 backdrop-blur-md"
          >
            <span className="absolute inset-y-4 left-4 w-1 rounded-full" style={{ background: "var(--gradient-accent)" }} aria-hidden />
            <p className="font-heading text-base leading-relaxed italic sm:text-lg">“{dict.quote}”</p>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
