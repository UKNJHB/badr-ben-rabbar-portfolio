"use client";

import { motion } from "framer-motion";
import { Check, ExternalLink } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from "@/components/BrandIcons";
import { ZelligeStarMark } from "@/components/Zellige";
import { ZelligeSectionBackdrop } from "@/components/ZelligeBackground";
import { revealProps } from "@/components/ui";
import { MCS_LOGO_PATH, socials } from "@/lib/data";
import type { Dictionary } from "@/lib/site";

type McsDict = Dictionary["mcs"];

export default function McsCommunity({ dict }: { dict: McsDict }) {
  return (
    <section
      id="mcs"
      aria-label={dict.title}
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--border-subtle)] bg-[#172C50] py-20 text-[#F1F5F9] sm:py-24 dark:bg-[#0D1627]"
    >
      {/* Distinctive luminous gold Moroccan Zellige mosaic on deep navy canvas */}
      <ZelligeSectionBackdrop variant="mcs" />

      <div className="relative z-[1] mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Official MCS community logo card */}
          <motion.div {...revealProps} className="mx-auto w-full min-w-0 max-w-[340px]">
            <div className="overflow-hidden rounded-2xl border border-[#D1AE68]/30 bg-white p-6 shadow-2xl">
              <img
                src={MCS_LOGO_PATH}
                alt={dict.logoAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="mx-auto aspect-square w-full max-w-[260px] object-contain"
              />
            </div>
            <div className="mt-5 flex items-baseline justify-center gap-3 text-center">
              <span className="font-display text-3xl font-bold text-[#D1AE68] tabular-nums">
                {dict.memberCount}
              </span>
              <span className="text-sm text-[#CBD5E1]">{dict.memberLabel}</span>
            </div>
          </motion.div>

          {/* Community identity & focus pillars */}
          <motion.div {...revealProps} transition={{ duration: 0.5, delay: 0.08 }} className="min-w-0">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#D1AE68]">
              <ZelligeStarMark className="h-3.5 w-3.5 shrink-0" />
              <span>{dict.kicker}</span>
            </div>

            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.65rem)] leading-[1.12] font-bold tracking-tight text-white">
              {dict.title}
            </h2>

            <p className="mt-2.5 text-sm font-medium text-[#D1AE68]">{dict.role}</p>
            <p className="font-display mt-3 text-lg font-semibold text-white/95">
              {dict.tagline}
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#CBD5E1] sm:text-base">
              {dict.description}
            </p>

            <div className="mt-8 border-t border-white/15 pt-6">
              <h3 className="font-display mb-4 text-sm font-semibold text-white">
                {dict.pillarsTitle}
              </h3>
              <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {dict.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-start gap-2.5 text-sm text-[#E2E8F0]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D1AE68]" aria-hidden="true" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={socials.mcsLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D1AE68] px-5 py-2.5 text-sm font-semibold text-[#101B30] transition-colors hover:bg-[#DEC184]"
              >
                <LinkedinIcon className="h-4 w-4" />
                {dict.linkedinLabel}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={socials.mcsInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#D1AE68] hover:text-[#D1AE68]"
              >
                <InstagramIcon className="h-4 w-4" />
                {dict.instagramLabel}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={socials.mcsFacebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#D1AE68] hover:text-[#D1AE68]"
              >
                <FacebookIcon className="h-4 w-4" />
                {dict.facebookLabel}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={socials.mcsWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#D1AE68] hover:text-[#D1AE68]"
              >
                <WhatsappIcon className="h-4 w-4" />
                {dict.whatsappLabel}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-5 text-xs text-[#94A3B8]">{dict.note}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
