"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import ProjectVisual from "@/components/ProjectVisual";
import { SectionHeading, revealProps } from "@/components/ui";
import { ZelligeSectionBackdrop } from "@/components/ZelligeBackground";
import { projects } from "@/lib/data";
import type { Dictionary, Locale } from "@/lib/site";

type ProjectsDict = Dictionary["projects"];

export default function Projects({ dict, locale }: { dict: ProjectsDict; locale: Locale }) {
  const primaryProjects = projects.filter((p) => p.primary);
  const additionalProjects = projects.filter((p) => !p.primary);

  return (
    <section
      id="projects"
      aria-label={dict.title}
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <ZelligeSectionBackdrop variant="projects" />
      <div className="relative z-[1] mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          kicker={dict.kicker}
          title={dict.title}
          subtitle={dict.subtitle}
        />

        {/* Core 4 featured projects */}
        <div className="grid gap-6 md:grid-cols-2">
          {primaryProjects.map((meta, idx) => {
            const copy = dict.list[meta.slug];
            const caseHref = `/${locale}/projects/${meta.slug}`;

            return (
              <motion.article
                key={meta.slug}
                {...revealProps}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.2) }}
                className="arch-card arch-card-hover group flex h-full flex-col overflow-hidden rounded-2xl"
              >
                <Link href={caseHref} className="block border-b border-[var(--border-subtle)]">
                  <ProjectVisual
                    slug={meta.slug}
                    image={meta.image}
                    imageFit={meta.imageFit}
                    imageBg={meta.imageBg}
                    imageAlt={copy.imageAlt}
                    imageIsEvidence={meta.imageIsEvidence}
                    placeholderNote={dict.labels.placeholderNote}
                    evidenceNote={dict.labels.evidenceNote}
                    compact
                  />
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="text-[11px] font-medium text-[var(--text-muted)]">
                    <span>{copy.category}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="text-[var(--accent-gold)]">{copy.status}</span>
                  </div>

                  <h3 className="font-display mt-2 text-lg font-bold text-[var(--text-primary)]">
                    <Link href={caseHref} className="transition-colors hover:text-[var(--accent-gold)]">
                      {copy.title}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {copy.shortDesc}
                  </p>

                  <p className="mt-3.5 border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-muted)]">
                    {copy.technologies.join(" · ")}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-4">
                    <Link
                      href={caseHref}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold)]"
                    >
                      {dict.labels.viewDetails}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {meta.linkedinUrl && (
                      <a
                        href={meta.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
                      >
                        <LinkedinIcon className="h-4 w-4" />
                        {dict.labels.viewLinkedinPage}
                      </a>
                    )}
                    {meta.github && (
                      <a
                        href={meta.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
                      >
                        <GithubIcon className="h-4 w-4" />
                        {dict.labels.viewGithub}
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Preserved verifiable additional repositories */}
        {additionalProjects.length > 0 && (
          <div className="mt-14">
            <h3 className="font-display mb-5 text-sm font-semibold text-[var(--text-muted)]">
              {dict.additionalLabel}
            </h3>
            <div className={additionalProjects.length === 1 ? "max-w-2xl" : "grid gap-6 md:grid-cols-2"}>
              {additionalProjects.map((meta) => {
                const copy = dict.list[meta.slug];
                const caseHref = `/${locale}/projects/${meta.slug}`;
                return (
                  <article
                    key={meta.slug}
                    className="arch-card arch-card-hover group flex flex-col overflow-hidden rounded-2xl"
                  >
                    <Link href={caseHref} className="block border-b border-[var(--border-subtle)]">
                      <ProjectVisual
                        slug={meta.slug}
                        image={meta.image}
                        imageFit={meta.imageFit}
                        imageBg={meta.imageBg}
                        imageAlt={copy.imageAlt}
                        imageIsEvidence={meta.imageIsEvidence}
                        placeholderNote={dict.labels.placeholderNote}
                        evidenceNote={dict.labels.evidenceNote}
                        compact
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="text-[11px] font-medium text-[var(--text-muted)]">
                        <span>{copy.category}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="text-[var(--accent-gold)]">{copy.status}</span>
                      </div>
                      <h4 className="font-display mt-2 text-lg font-bold text-[var(--text-primary)]">
                        <Link href={caseHref} className="transition-colors hover:text-[var(--accent-gold)]">
                          {copy.title}
                        </Link>
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {copy.shortDesc}
                      </p>
                      <p className="mt-3.5 border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-muted)]">
                        {copy.technologies.join(" · ")}
                      </p>
                      <div className="mt-auto flex flex-wrap items-center gap-4 pt-4">
                        <Link
                          href={caseHref}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold)]"
                        >
                          {dict.labels.viewDetails}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        {meta.liveUrl && (
                          <a
                            href={meta.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-gold)] transition-colors hover:underline"
                          >
                            {dict.labels.viewLive}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {meta.github && (
                          <a
                            href={meta.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
