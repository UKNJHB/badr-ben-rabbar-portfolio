"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import ProjectVisual from "@/components/ProjectVisual";
import { SectionHeading, revealProps } from "@/components/ui";
import { ZelligeSectionBackdrop } from "@/components/ZelligeBackground";
import { projects, type ProjectStatusKey } from "@/lib/data";
import type { Dictionary, Locale } from "@/lib/site";

type ProjectsDict = Dictionary["projects"];

function ProjectStatusBadge({
  statusKey,
  label,
}: {
  statusKey: ProjectStatusKey;
  label: string;
}) {
  const styles: Record<ProjectStatusKey, string> = {
    completed:
      "border-emerald-600/30 bg-emerald-600/10 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300",
    in_progress:
      "border-[var(--accent-gold)]/45 bg-[var(--accent-gold-soft)] text-[var(--text-primary)] dark:text-[var(--accent-gold)]",
    concept:
      "border-sky-600/30 bg-sky-600/10 text-sky-800 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300",
  };
  const dots: Record<ProjectStatusKey, string> = {
    completed: "bg-emerald-600 dark:bg-emerald-400",
    in_progress: "bg-[var(--accent-gold)]",
    concept: "bg-sky-600 dark:bg-sky-400",
  };
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2 py-0.5 text-[10px] font-semibold tracking-wide whitespace-nowrap ${styles[statusKey]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dots[statusKey]}`} aria-hidden="true" />
      {label}
    </span>
  );
}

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
            const spanWide =
              primaryProjects.length % 2 === 1 && idx === primaryProjects.length - 1;
            const liveLabel =
              "liveLabel" in copy && typeof copy.liveLabel === "string"
                ? copy.liveLabel
                : dict.labels.viewLive;

            return (
              <motion.article
                key={meta.slug}
                {...revealProps}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.2) }}
                className={`arch-card arch-card-hover group flex h-full flex-col overflow-hidden rounded-2xl ${spanWide ? "md:col-span-2" : ""}`}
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
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[var(--text-muted)]">
                    <span className="min-w-0">{copy.category}</span>
                    <ProjectStatusBadge
                      statusKey={meta.statusKey}
                      label={dict.statusBadges[meta.statusKey]}
                    />
                  </div>

                  <h3 className="font-display mt-2 text-lg font-bold text-[var(--text-primary)]">
                    <Link href={caseHref} className="transition-colors hover:text-[var(--accent-gold)]">
                      {copy.title}
                    </Link>
                  </h3>

                  {"subtitle" in copy && typeof copy.subtitle === "string" && (
                    <p className="mt-1 text-xs font-medium text-[var(--accent-gold)]">
                      {copy.subtitle}
                    </p>
                  )}

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {copy.shortDesc}
                  </p>

                  <p className="mt-3.5 border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-muted)]">
                    {copy.technologies.join(" · ")}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-4">
                    <Link
                      href={caseHref}
                      className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold)]"
                    >
                      {dict.labels.viewDetails}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover/link:-translate-x-0.5" aria-hidden="true" />
                    </Link>
                    {meta.liveUrl && (
                      <a
                        href={meta.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-gold)] transition-colors hover:underline"
                      >
                        {liveLabel}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover/link:-translate-x-0.5" aria-hidden="true" />
                      </a>
                    )}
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
              {additionalProjects.map((meta, idx) => {
                const copy = dict.list[meta.slug];
                const caseHref = `/${locale}/projects/${meta.slug}`;
                return (
                  <motion.article
                    key={meta.slug}
                    {...revealProps}
                    transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.2) }}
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
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-[var(--text-muted)]">
                        <span className="min-w-0">{copy.category}</span>
                        <ProjectStatusBadge
                          statusKey={meta.statusKey}
                          label={dict.statusBadges[meta.statusKey]}
                        />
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
                          className="group/link inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold)]"
                        >
                          {dict.labels.viewDetails}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover/link:-translate-x-0.5" aria-hidden="true" />
                        </Link>
                        {meta.liveUrl && (
                          <a
                            href={meta.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-gold)] transition-colors hover:underline"
                          >
                            {dict.labels.viewLive}
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover/link:-translate-x-0.5" aria-hidden="true" />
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
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
