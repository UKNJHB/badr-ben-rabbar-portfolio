"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import { Calendar, MapPin, Star } from "lucide-react";
import { DictIcon, GlowTrack, SectionHeading } from "@/components/ui";
import type { Dictionary } from "@/lib/site";

type JourneyDict = Dictionary["journey"];
type Node = JourneyDict["nodes"][number];

function TimelineNode({ node, index }: { node: Node; index: number }) {
  const isLeft = node.side === "left";
  const xFrom = isLeft ? -56 : 56;
  const isFuture = node.mode === "future";
  const isHighlight = node.mode === "highlight";

  return (
    <div className="relative grid items-center gap-4 md:grid-cols-2 md:gap-0">
      {/* spine dot */}
      <span
        className={`absolute top-1/2 left-5 z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 md:left-1/2 ${
          node.mode === "now"
            ? "pulse-dot border-[var(--accent-primary)] bg-[var(--accent-primary)]"
            : isFuture
              ? "border-dashed border-[var(--accent-secondary)] bg-[var(--bg-primary)]"
              : "border-[var(--accent-primary)] bg-[var(--bg-primary)]"
        }`}
        aria-hidden
      />

      <motion.article
        initial={{ opacity: 0, x: xFrom }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: "easeOut", delay: 0.05 * index }}
        whileHover={{ y: -6, rotateX: 1.5, rotateY: isLeft ? 1.5 : -1.5 }}
        className={`ml-12 md:ml-0 ${
          isLeft ? "md:col-start-1 md:pr-14" : "md:col-start-2 md:pl-14"
        }`}
      >
        <GlowTrack
          className={`glass glass-hover rounded-2xl p-6 ${
            isHighlight
              ? "border-[var(--accent-primary)] shadow-[0_0_32px_var(--glow-soft)]"
              : ""
          } ${isFuture ? "border-dashed" : ""}`}
        >
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--border-card)] bg-[var(--chip-bg)]">
              <DictIcon name={node.icon} className="h-5 w-5 text-[var(--accent-primary)]" />
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                <Calendar className="h-3 w-3" aria-hidden />
                {node.date}
              </span>
              {node.badge && (
                <span className="pulse-dot rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: "var(--gradient-accent)" }}>
                  {node.badge}
                </span>
              )}
              {isFuture && <Star className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden />}
            </div>
          </div>
          <h3 className="font-heading mt-3.5 text-base leading-snug font-semibold sm:text-lg">
            {node.title}
          </h3>
          {node.school && (
            <p className="text-secondary mt-1.5 flex items-center gap-1.5 text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" aria-hidden />
              {node.school}
            </p>
          )}
          <p className="text-secondary mt-3 text-sm leading-relaxed">{node.desc}</p>
        </GlowTrack>
      </motion.article>
    </div>
  );
}

export default function Journey({ dict }: { dict: JourneyDict }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const fallbackProgress = useMotionValue(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: mounted ? ref : undefined,
    offset: ["start 75%", "end 60%"],
  });
  const activeProgress = mounted ? scrollYProgress : fallbackProgress;
  const spine = useSpring(activeProgress, { stiffness: 60, damping: 20 });

  return (
    <section id="journey" aria-label={dict.title} className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 sm:py-28">
      <SectionHeading title={dict.title} subtitle={dict.subtitle} />

      <div ref={ref} className="relative space-y-14 py-4">
        {/* dormant spine */}
        <div className="absolute inset-y-0 left-5 w-px bg-[var(--border-card)] md:left-1/2" aria-hidden />
        {/* scroll-progressive glowing fill */}
        <motion.div
          className="absolute inset-y-0 left-5 w-px origin-top md:left-1/2"
          style={{
            scaleY: spine,
            background: "var(--gradient-accent)",
            boxShadow: "0 0 16px var(--glow-soft)",
          }}
          aria-hidden
        />

        {dict.nodes.map((node, i) => (
          <TimelineNode key={node.title} node={node} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto mt-20 max-w-2xl"
      >
        <GlowTrack className="glass glass-hover rounded-3xl p-8 text-center">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl" style={{ background: "var(--gradient-accent)" }}>
            <DictIcon name="rocket" className="h-6 w-6 text-white" />
          </div>
          <h3 className="font-heading text-xl font-bold">
            <span className="text-gradient">{dict.whatsNextTitle}</span>
          </h3>
          <ul className="mt-5 flex flex-wrap justify-center gap-2.5">
            {dict.whatsNext.map((item) => (
              <li key={item.text} className="chip inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium">
                <DictIcon name={item.icon} className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                {item.text}
              </li>
            ))}
          </ul>
        </GlowTrack>
      </motion.div>
    </section>
  );
}
