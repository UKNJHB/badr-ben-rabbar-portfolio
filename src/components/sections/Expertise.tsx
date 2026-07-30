"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { DictIcon, GlowTrack, SectionHeading } from "@/components/ui";
import type { Dictionary } from "@/lib/site";

type ExpertiseDict = Dictionary["expertise"];

export default function Expertise({ dict }: { dict: ExpertiseDict }) {
  return (
    <section id="expertise" aria-label={dict.title} className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6">
      <SectionHeading title={dict.title} subtitle={dict.subtitle} />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {dict.items.map((item, i) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: "easeOut", delay: (i % 3) * 0.1 }}
            whileHover={{ y: -8 }}
            className="group h-full"
          >
            <GlowTrack className="glass glass-hover relative flex h-full flex-col rounded-2xl p-6">
              <span className="chip absolute top-4 right-4 rounded-full px-3 py-1 text-[10px] font-bold tracking-wider uppercase">
                {item.badge}
              </span>

              <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl border border-[var(--border-card)] bg-[var(--chip-bg)] transition-transform duration-300 group-hover:scale-[1.15]">
                <DictIcon name={item.icon} className="h-7 w-7 text-[var(--accent-primary)]" />
              </div>

              <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
              <p className="text-secondary mt-2.5 text-sm leading-relaxed">{item.desc}</p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li key={tag} className="chip rounded-full px-2.5 py-1 text-[11px]">
                    {tag}
                  </li>
                ))}
              </ul>

              <a
                href="#services"
                className="mt-auto inline-flex items-center gap-1.5 self-end pt-5 text-sm font-semibold text-[var(--accent-primary)]"
                aria-label={`${dict.learnMore} — ${item.title}`}
              >
                {dict.learnMore}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
              </a>
            </GlowTrack>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
