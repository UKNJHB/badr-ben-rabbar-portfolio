import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import ProjectVisual from "@/components/ProjectVisual";
import { ZelligeDivider } from "@/components/Zellige";
import {
  isProjectSlug,
  linkedinPostUrl,
  projectSlugs,
  projects,
} from "@/lib/data";
import { getDictionary, isLocale, locales, ogLocale, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return locales.flatMap((locale) => projectSlugs.map((slug) => ({ locale, slug })));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectSlug(slug)) return {};
  const dict = getDictionary(locale);
  const copy = dict.projects.list[slug];
  const url = `${siteUrl}/${locale}/projects/${slug}`;
  const description = copy.shortDesc.slice(0, 158);

  return {
    title: { absolute: dict.meta.titleTemplate.replace("%s", copy.title) },
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${siteUrl}/en/projects/${slug}`,
        fr: `${siteUrl}/fr/projects/${slug}`,
        ar: `${siteUrl}/ar/projects/${slug}`,
        "x-default": `${siteUrl}/en/projects/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      url,
      title: copy.title,
      description,
      siteName: "Badre Ben Rabbar",
      locale: ogLocale[locale],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectSlug(slug)) notFound();
  const dict = getDictionary(locale);
  const meta = projects.find((p) => p.slug === slug)!;
  const copy = dict.projects.list[slug];
  const labels = dict.projects.labels;

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];
  const nextCopy = dict.projects.list[next.slug];

  return (
    <article className="bg-[var(--bg-primary)] pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          href={`/${locale}#projects`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-gold)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          {labels.backToProjects}
        </Link>

        <header className="mt-8">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            <span>{copy.category}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span className="text-[var(--accent-gold)]">{copy.status}</span>
          </p>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {copy.shortDesc}
          </p>

          {(meta.github || meta.liveUrl || meta.linkedinUrn || meta.linkedinUrl) && (
            <div className="mt-7 flex flex-wrap gap-3">
              {meta.liveUrl && (
                <a
                  href={meta.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  {labels.viewLive}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {meta.linkedinUrl && (
                <a
                  href={meta.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  {labels.viewLinkedinPage}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {meta.github && (
                <a
                  href={meta.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={meta.liveUrl ? "btn-secondary" : "btn-primary"}
                >
                  <GithubIcon className="h-4 w-4" />
                  {labels.viewGithub}
                </a>
              )}
              {meta.linkedinUrn && (
                <a
                  href={linkedinPostUrl(meta.linkedinUrn)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  {labels.viewPost}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </header>

        <div className="arch-card mt-10 overflow-hidden rounded-2xl">
          <ProjectVisual
            slug={meta.slug}
            image={meta.image}
            imageFit={meta.imageFit}
            imageBg={meta.imageBg}
            imageAlt={copy.imageAlt}
            imageIsEvidence={meta.imageIsEvidence}
            placeholderNote={labels.placeholderNote}
            evidenceNote={labels.evidenceNote}
          />
        </div>

        {meta.gallery && meta.gallery.length > 0 && (
          <div className="mt-6 grid gap-6">
            {meta.gallery.map((src) => (
              <figure key={src} className="arch-card overflow-hidden rounded-2xl bg-[var(--bg-secondary)]">
                <img
                  src={src}
                  alt={"galleryAlt" in copy ? copy.galleryAlt : copy.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="max-h-[480px] w-full bg-[var(--bg-secondary)] object-contain"
                />
                <figcaption className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-[11px] font-medium text-[var(--text-muted)]">
                  {"galleryAlt" in copy ? copy.galleryAlt : labels.evidenceNote}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {"metrics" in copy && copy.metrics.length > 0 && (
          <section className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {copy.metrics.map((metric) => (
              <div
                key={metric.label}
                className="arch-card rounded-2xl p-5 text-center"
              >
                <p className="font-display text-2xl font-bold text-[var(--accent-gold)] sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                  {metric.label}
                </p>
              </div>
            ))}
          </section>
        )}

        <ZelligeDivider className="my-10" />

        <div className="space-y-10">
          <section>
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {labels.problem}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {copy.problem}
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {labels.objectives}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {copy.objectives.map((obj) => (
                <li
                  key={obj}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                    aria-hidden="true"
                  />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {"keyFeatures" in copy && copy.keyFeatures.length > 0 && (
            <section>
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {labels.keyFeatures}
              </h2>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {copy.keyFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {"results" in copy && copy.results.length > 0 && (
            <section>
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {labels.results}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {copy.results.map((res) => (
                  <li
                    key={res}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {res}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {labels.contribution}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {copy.contribution}
            </p>
          </section>

          <section className="grid gap-6 border-t border-b border-[var(--border-subtle)] py-6 sm:grid-cols-2">
            <div>
              <h2 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                {labels.technologies}
              </h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {copy.technologies.join(" · ")}
              </p>
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                {labels.status}
              </h2>
              <p className="mt-2 text-sm font-medium text-[var(--accent-gold)]">
                {copy.status}
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
            <h2 className="font-display text-sm font-semibold text-[var(--text-primary)]">
              {labels.context}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {copy.contextNote}
            </p>
          </section>
        </div>

        <ZelligeDivider className="my-12" />

        <Link
          href={`/${locale}/projects/${next.slug}`}
          className="arch-card arch-card-hover flex items-center justify-between gap-4 rounded-2xl p-6"
        >
          <div className="min-w-0">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              {labels.nextProject}
            </p>
            <p className="font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
              {nextCopy.title}
            </p>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-[var(--accent-gold)] rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
