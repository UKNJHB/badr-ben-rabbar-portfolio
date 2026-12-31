"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { SectionHeading, revealProps } from "@/components/ui";
import { ZelligeSectionBackdrop } from "@/components/ZelligeBackground";
import {
  experiences,
  linkedinPostUrl,
  type ExperienceCategory,
  type ExperienceMeta,
} from "@/lib/data";
import type { Dictionary } from "@/lib/site";

type ExperiencesDict = Dictionary["experiences"];
type ExperienceItem = ExperiencesDict["items"][keyof ExperiencesDict["items"]];

const FILTER_ORDER: ExperienceCategory[] = [
  "all",
  "hackathons",
  "conferences",
  "leadership",
  "entrepreneurship",
];

function ExperienceModal({
  meta,
  item,
  labels,
  onClose,
}: {
  meta: ExperienceMeta;
  item: ExperienceItem;
  labels: ExperiencesDict["labels"];
  onClose: () => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const speaker = "speaker" in item ? item.speaker : undefined;
  const imageAlt = item.imageAlt || item.title;
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0a1322]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exp-modal-title"
    >
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] p-6">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[var(--accent-gold)]">
              {item.categoryLabel}
            </p>
            <h3
              id="exp-modal-title"
              className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]"
            >
              {item.title}
            </h3>
            <p className="mt-1.5 text-xs text-[var(--text-muted)]">
              {item.date} · {item.location} · {item.role}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={labels.close}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {meta.image && (
          <figure className="relative border-b border-[var(--border-subtle)] bg-[#0B132B] flex items-center justify-center p-3 sm:p-5">
            <img
              src={meta.image}
              alt={imageAlt}
              referrerPolicy="no-referrer"
              className="max-h-[440px] w-full object-contain mx-auto rounded-lg"
            />
            <figcaption className="absolute bottom-2.5 end-2.5 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] text-white/90">
              {labels.photoCaption}
            </figcaption>
          </figure>
        )}

        <div className="space-y-4 p-6 text-sm leading-relaxed text-[var(--text-secondary)]">
          <p>{item.summary}</p>
          <p>{item.details}</p>

          {speaker && (
            <p className="pt-2 text-xs text-[var(--text-primary)]">
              <span className="font-semibold">{labels.speaker}:</span> {speaker}
            </p>
          )}

          {item.organizations && item.organizations.length > 0 && (
            <p className="text-xs text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--text-primary)]">
                {labels.organizations}:
              </span>{" "}
              {item.organizations.join(" · ")}
            </p>
          )}

          {(meta.linkedinUrn || meta.secondaryLinkedinUrn || meta.github) && (
            <div className="flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-5">
              {meta.github && (
                <a
                  href={meta.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <GithubIcon className="h-4 w-4" />
                  {labels.viewGithub || "View Source Code"}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {meta.linkedinUrn && (
                <a
                  href={linkedinPostUrl(meta.linkedinUrn)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={meta.github ? "btn-secondary" : "btn-primary"}
                >
                  <LinkedinIcon className="h-4 w-4" />
                  {labels.viewPost}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {meta.secondaryLinkedinUrn && (
                <a
                  href={linkedinPostUrl(meta.secondaryLinkedinUrn)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  {labels.viewSecondPost}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Experiences({ dict }: { dict: ExperiencesDict }) {
  const [filter, setFilter] = useState<ExperienceCategory>("all");
  const [activeId, setActiveId] = useState<string | null>(null);

  const visible = experiences.filter(
    (exp) => filter === "all" || exp.category === filter,
  );

  const activeMeta = activeId
    ? experiences.find((e) => e.id === activeId) ?? null
    : null;
  const activeItem = activeMeta
    ? dict.items[activeMeta.id as keyof ExperiencesDict["items"]]
    : null;

  return (
    <section
      id="experiences"
      aria-label={dict.title}
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24"
    >
      <ZelligeSectionBackdrop variant="experiences" />
      <div className="relative z-[1] mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          kicker={dict.kicker}
          title={dict.title}
          subtitle={dict.subtitle}
        />

        {/* Category filter bar */}
        <div
          role="tablist"
          aria-label={dict.title}
          className="mb-10 flex flex-wrap gap-2"
        >
          {FILTER_ORDER.map((cat) => {
            const active = filter === cat;
            const count =
              cat === "all"
                ? experiences.length
                : experiences.filter((e) => e.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`inline-flex min-h-[40px] sm:min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[var(--navy-solid)] text-[var(--on-navy)] dark:bg-[var(--accent-gold)] dark:text-[var(--on-gold)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{dict.filters[cat]}</span>
                <span className="font-mono-tech text-[10px] opacity-70 tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Experience grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((meta, idx) => {
            const item = dict.items[meta.id as keyof ExperiencesDict["items"]];
            const imageAlt = item.imageAlt || item.title;
            const speaker = "speaker" in item ? item.speaker : undefined;

            return (
              <motion.article
                key={meta.id}
                {...revealProps}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2) }}
                className="arch-card arch-card-hover group flex h-full flex-col overflow-hidden rounded-2xl"
              >
                {meta.image && (
                  <button
                    type="button"
                    aria-label={`${dict.labels.readMore}: ${item.title}`}
                    onClick={() => setActiveId(meta.id)}
                    className={`relative block w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-start ${
                      meta.imageAspect === "banner"
                        ? "aspect-[16/7]"
                        : meta.imageAspect === "square"
                        ? "aspect-[4/3]"
                        : "aspect-[16/10]"
                    }`}
                  >
                    <img
                      src={meta.image}
                      alt={imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${meta.imagePosition ?? "object-center"} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                    />
                  </button>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="text-xs font-medium text-[var(--text-muted)]">
                    <span className="text-[var(--accent-gold)]">{item.role}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{item.date}</span>
                  </div>

                  <h3 className="font-display mt-2 text-lg leading-snug font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {item.location}
                    {speaker ? ` · ${speaker}` : ""}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>

                  {item.organizations && item.organizations.length > 0 && (
                    <p className="mt-4 text-xs text-[var(--text-muted)]">
                      {item.organizations.join(" · ")}
                    </p>
                  )}

                  <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveId(meta.id)}
                      className="text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold)]"
                    >
                      {dict.labels.readMore}
                    </button>
                    {meta.github && (
                      <a
                        href={meta.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)] hover:underline"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        {dict.labels.viewGithub || "View Source Code"}
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {meta.linkedinUrn && (
                      <a
                        href={linkedinPostUrl(meta.linkedinUrn)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)] hover:underline"
                      >
                        <LinkedinIcon className="h-3.5 w-3.5" />
                        {dict.labels.viewPost}
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeMeta && activeItem && (
          <ExperienceModal
            meta={activeMeta}
            item={activeItem}
            labels={dict.labels}
            onClose={() => setActiveId(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
