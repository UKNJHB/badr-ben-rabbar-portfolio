"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import LinkedInEmbed from "@/components/LinkedInEmbed";
import { DictIcon, SectionHeading } from "@/components/ui";
import { projects, type ProjectMeta } from "@/lib/data";
import type { Dictionary, Locale } from "@/lib/site";

type ProjectsDict = Dictionary["projects"];
type ProjectCopy = ProjectsDict["list"][keyof ProjectsDict["list"]];

function ProjectPanel({
  meta,
  copy,
  dict,
  locale,
  index,
}: {
  meta: ProjectMeta;
  copy: ProjectCopy;
  dict: ProjectsDict;
  locale: Locale;
  index: number;
}) {
  const caseHref = `/${locale}/projects/${meta.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.96, y: 32 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="glass group relative overflow-hidden rounded-3xl"
    >
      <div className={`grid gap-0 ${meta.hero ? "" : "lg:grid-cols-2"}`}>
        {/* ---- textual content ---- */}
        <div className={`p-7 sm:p-10 ${meta.hero ? "" : "order-1"}`}>
          {meta.hero && (
            <span className="chip mb-4 inline-block rounded-full px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-[var(--accent-primary)]">
              {dict.labels.featured}
            </span>
          )}
          <h3 className="font-heading text-2xl font-bold sm:text-3xl">
            <span className="text-gradient">{copy.title}</span>
          </h3>
          {copy.tagline && (
            <p className="font-heading mt-1.5 text-base font-semibold text-[var(--accent-primary)]">
              {copy.tagline}
            </p>
          )}
          {copy.intro && <p className="text-secondary mt-4 leading-relaxed">{copy.intro}</p>}
          <p className="text-secondary mt-3 leading-relaxed">{copy.overview}</p>

          {copy.features.length > 0 && (
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {copy.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-secondary">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          )}

          {copy.featuresSimple.length > 0 && (
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {copy.featuresSimple.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-secondary">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          )}

          {copy.highlights.length > 0 && (
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {copy.highlights.map((hl) => (
                <li key={hl} className="flex items-center gap-2 text-sm text-secondary">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden />
                  {hl}
                </li>
              ))}
            </ul>
          )}

          {copy.tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {copy.tags.map((t) => (
                <li key={t} className="chip rounded-full px-3 py-1 text-xs">{t}</li>
              ))}
            </ul>
          )}

          {copy.badges.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={dict.labels.techBadges}>
              {copy.badges.map((b) => (
                <li key={b} className="chip rounded-full px-3 py-1 text-xs font-semibold text-[var(--text-primary)]">{b}</li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={caseHref} className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold">
              <BookOpen className="h-4 w-4" aria-hidden />
              {dict.viewCaseStudy}
            </Link>
            {meta.github && (
              <a
                href={meta.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <GithubIcon className="h-4 w-4" />
                {dict.labels.viewOnGithub}
              </a>
            )}
          </div>
        </div>

        {/* ---- visual + metrics column ---- */}
        <div className={`relative border-[var(--border-card)] ${meta.hero ? "" : "order-2 border-t lg:border-t-0 lg:border-l"}`}>
          <div className="relative h-full overflow-hidden">
            {/* parallax zoom visual */}
            <div className="relative aspect-[16/9] overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:aspect-auto lg:h-56">
              <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, var(--glow-soft), var(--glow-softer))" }} aria-hidden />
              <div className="absolute inset-0 opacity-40" aria-hidden>
                <div className="h-full w-full bg-[repeating-linear-gradient(90deg,transparent,transparent_38px,var(--grid-line)_39px)]" />
              </div>
              <div className="absolute inset-0 grid place-items-center">
                <DictIcon
                  name={copy.icon}
                  className="h-20 w-20 text-[var(--accent-primary)] drop-shadow-[0_0_24px_var(--glow-soft)]"
                />
              </div>

              {/* View Case Study hover overlay */}
              <Link
                href={caseHref}
                className="absolute inset-0 z-10 grid place-items-center bg-[var(--bg-primary)]/0 opacity-0 backdrop-blur-[2px] transition-all duration-400 group-hover:bg-[var(--bg-primary)]/40 group-hover:opacity-100"
                aria-label={`${dict.labels.caseStudyCta} — ${copy.title}`}
              >
                <span className="btn-primary inline-flex translate-y-3 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform duration-400 group-hover:translate-y-0">
                  {dict.labels.caseStudyCta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            </div>

            <div className="space-y-6 p-7 sm:p-8">
              {copy.metrics.length > 0 && (
                <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  {copy.metrics.map((m) => (
                    <div key={m.label} className="glass rounded-xl p-3.5 text-center">
                      <dt className="order-2 text-secondary mt-1 text-[10px] tracking-wide uppercase">{m.label}</dt>
                      <dd className="font-heading text-xl font-bold text-[var(--accent-primary)]">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {copy.results.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {copy.results.map((r) => (
                    <li key={r} className="chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden />
                      {r}
                    </li>
                  ))}
                </ul>
              )}

              {meta.linkedinUrn && (
                <LinkedInEmbed
                  urn={meta.linkedinUrn}
                  title={copy.title}
                  viewLabel={dict.labels.viewPost}
                  fallbackTitle={dict.labels.linkedinFallbackTitle}
                  fallbackText={dict.labels.linkedinFallbackText}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects({ dict, locale }: { dict: ProjectsDict; locale: Locale }) {
  return (
    <section id="projects" aria-label={dict.title} className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6">
      <SectionHeading title={dict.title} subtitle={dict.subtitle} />

      <div className="space-y-16">
        {projects.map((meta, i) => {
          const copy = dict.list[meta.slug];
          return (
            <div key={meta.slug}>
              {i > 0 && <div className="neon-divider mx-auto mb-16 w-2/3" aria-hidden />}
              <ProjectPanel meta={meta} copy={copy} dict={dict} locale={locale} index={i} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
