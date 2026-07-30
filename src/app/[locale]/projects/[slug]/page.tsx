import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import LinkedInEmbed from "@/components/LinkedInEmbed";
import {
  isProjectSlug,
  linkedinPostUrl,
  projectSlugs,
  projects,
  type ProjectSlug,
} from "@/lib/data";
import { getDictionary, isLocale, locales, ogLocale, siteUrl, type Locale } from "@/lib/site";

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
  const other: Locale = locale === "en" ? "fr" : "en";
  const url = `${siteUrl}/${locale}/projects/${slug}`;
  const description = copy.overview.slice(0, 158);

  return {
    title: { absolute: dict.meta.titleTemplate.replace("%s", copy.title) },
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${siteUrl}/en/projects/${slug}`,
        fr: `${siteUrl}/fr/projects/${slug}`,
        "x-default": `${siteUrl}/en/projects/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      url,
      title: `${copy.title} — ${copy.tagline || dict.projects.title}`,
      description,
      siteName: "Badr Ben Rabbar",
      locale: ogLocale[locale],
      alternateLocale: [ogLocale[other]],
      images: [
        {
          url: `${siteUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: `${copy.title} — ${dict.meta.ogImageAlt}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description,
      images: [`${siteUrl}/og-image.jpg`],
    },
  };
}

function projectJsonLd(
  locale: Locale,
  slug: ProjectSlug,
  copy: { title: string; overview: string; badges: string[] },
) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: copy.title,
    description: copy.overview,
    url: `${siteUrl}/${locale}/projects/${slug}`,
    image: `${siteUrl}/og-image.jpg`,
    keywords: copy.badges.join(", "),
    inLanguage: locale,
    author: {
      "@type": "Person",
      name: "Badr Ben Rabbar",
      url: `${siteUrl}/${locale}`,
    },
  };
}

export default async function CaseStudyPage({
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

  const blocks: { label: string; text: string }[] = [
    { label: labels.overview, text: copy.overview },
    { label: labels.challenge, text: copy.challenge },
    { label: labels.solution, text: copy.solution },
  ].filter((b) => b.text);

  return (
    <article className="mx-auto max-w-5xl px-4 pt-32 pb-24 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(locale, slug, copy)) }}
      />

      <Link
        href={`/${locale}#projects`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {labels.backToProjects}
      </Link>

      <header className="mt-8">
        {meta.hero && (
          <span className="chip mb-4 inline-block rounded-full px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-[var(--accent-primary)]">
            {labels.featured}
          </span>
        )}
        <h1 className="font-heading text-3xl font-bold sm:text-5xl">
          <span className="text-gradient">{copy.title}</span>
        </h1>
        {copy.tagline && (
          <p className="font-heading mt-3 text-lg font-semibold text-[var(--accent-primary)] sm:text-xl">
            {copy.tagline}
          </p>
        )}
        {copy.intro && <p className="text-secondary mt-4 max-w-3xl leading-relaxed">{copy.intro}</p>}

        <div className="mt-7 flex flex-wrap gap-3">
          {meta.github && (
            <a
              href={meta.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              <GithubIcon className="h-4 w-4" />
              {labels.viewOnGithub}
            </a>
          )}
          {meta.linkedinUrn && (
            <a
              href={linkedinPostUrl(meta.linkedinUrn)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              {labels.viewPost}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          )}
        </div>
      </header>

      <div className="neon-divider my-10" aria-hidden />

      <div className="space-y-10">
        {blocks.map((b) => (
          <section key={b.label}>
            <h2 className="font-heading text-xl font-bold text-[var(--accent-primary)]">{b.label}</h2>
            <p className="text-secondary mt-3 leading-relaxed">{b.text}</p>
          </section>
        ))}

        {copy.metrics.length > 0 && (
          <section aria-label={labels.metrics}>
            <h2 className="font-heading text-xl font-bold text-[var(--accent-primary)]">{labels.metrics}</h2>
            <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {copy.metrics.map((m) => (
                <div key={m.label} className="glass rounded-2xl p-5 text-center">
                  <dd className="font-heading order-1 text-2xl font-bold text-[var(--accent-primary)]">{m.value}</dd>
                  <dt className="text-secondary mt-1 text-xs tracking-wide uppercase">{m.label}</dt>
                </div>
              ))}
            </dl>
          </section>
        )}

        {copy.features.length > 0 && (
          <section>
            <h2 className="font-heading text-xl font-bold text-[var(--accent-primary)]">{labels.keyFeatures}</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {copy.features.map((f) => (
                <li key={f} className="glass flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </section>
        )}

        {copy.featuresSimple.length > 0 && (
          <section>
            <h2 className="font-heading text-xl font-bold text-[var(--accent-primary)]">{labels.keyFeatures}</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {copy.featuresSimple.map((f) => (
                <li key={f} className="glass flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </section>
        )}

        {copy.highlights.length > 0 && (
          <section>
            <h2 className="font-heading text-xl font-bold text-[var(--accent-primary)]">{labels.highlights}</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {copy.highlights.map((hl) => (
                <li key={hl} className="glass flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden />
                  {hl}
                </li>
              ))}
            </ul>
          </section>
        )}

        {copy.results.length > 0 && (
          <section>
            <h2 className="font-heading text-xl font-bold text-[var(--accent-primary)]">{labels.results}</h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {copy.results.map((r) => (
                <li key={r} className="chip inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium">
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden />
                  {r}
                </li>
              ))}
            </ul>
          </section>
        )}

        {copy.badges.length > 0 && (
          <section>
            <h2 className="font-heading text-xl font-bold text-[var(--accent-primary)]">{labels.techBadges}</h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {copy.badges.map((b) => (
                <li key={b} className="rounded-full border border-[var(--accent-primary)]/40 px-4 py-1.5 text-sm font-semibold text-[var(--accent-primary)]">{b}</li>
              ))}
            </ul>
          </section>
        )}

        {copy.tags.length > 0 && (
          <section>
            <h2 className="font-heading text-xl font-bold text-[var(--accent-primary)]">{labels.tags}</h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {copy.tags.map((t) => (
                <li key={t} className="chip rounded-full px-4 py-1.5 text-sm">{t}</li>
              ))}
            </ul>
          </section>
        )}

        {meta.linkedinUrn && (
          <section>
            <h2 className="font-heading mb-4 text-xl font-bold text-[var(--accent-primary)]">LinkedIn</h2>
            <div className="max-w-xl">
              <LinkedInEmbed
                urn={meta.linkedinUrn}
                title={copy.title}
                viewLabel={labels.viewPost}
                fallbackTitle={labels.linkedinFallbackTitle}
                fallbackText={labels.linkedinFallbackText}
              />
            </div>
          </section>
        )}
      </div>

      <div className="neon-divider my-12" aria-hidden />

      <Link
        href={`/${locale}/projects/${next.slug}`}
        className="glass glass-hover group flex items-center justify-between gap-4 rounded-2xl p-6"
      >
        <div>
          <p className="text-secondary text-xs font-bold tracking-widest uppercase">{labels.nextProject}</p>
          <p className="font-heading mt-1 text-lg font-bold">{nextCopy.title}</p>
        </div>
        <ArrowRight className="h-5 w-5 text-[var(--accent-primary)] transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
      </Link>
    </article>
  );
}
