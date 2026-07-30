"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BadgeCheck, BookOpenCheck, ChevronDown, Layers, Trophy } from "lucide-react";
import { GlowTrack, SectionHeading, Stat } from "@/components/ui";
import type { Dictionary } from "@/lib/site";

type CertDict = Dictionary["certifications"];
type Path = CertDict["paths"][number];

/** Canonical (locale-independent) filter keys, in the same order as dict.filters */
const FILTER_KEYS = ["All", "Cybersecurity", "Networking", "Linux", "AI", "Soft Skills"] as const;

function MetaRow({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[var(--border-card)]/60 py-2 text-sm last:border-0">
      <dt className="text-secondary shrink-0">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}

function FeaturedPath({ path, dict }: { path: Path; dict: CertDict }) {
  const [open, setOpen] = useState(false);
  const [openModule, setOpenModule] = useState<string | null>(null);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass relative overflow-hidden rounded-3xl p-7 sm:p-9"
    >
      {/* 3D floating stacked certificate gallery */}
      <div className="pointer-events-none absolute top-6 right-6 hidden h-24 w-32 lg:block" style={{ perspective: 600 }} aria-hidden>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="animate-float glass absolute top-0 right-0 grid h-16 w-24 place-items-center rounded-lg border border-[var(--accent-primary)]/50"
            style={{
              transform: `rotateX(48deg) rotateY(-22deg) translate(${i * -12}px, ${i * 12}px)`,
              animationDelay: `${i * 0.9}s`,
              opacity: 1 - i * 0.25,
            }}
          >
            <Award className="h-5 w-5 text-[var(--accent-primary)]" />
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl text-white" style={{ background: "var(--gradient-accent)" }}>
          <Trophy className="h-6 w-6" aria-hidden />
        </span>
        <div>
          <p className="text-secondary text-xs font-bold tracking-widest uppercase">
            {dict.pathLabel} {path.num}
          </p>
          <h3 className="font-heading text-xl font-bold sm:text-2xl">
            <span className="text-gradient">{path.title}</span>
          </h3>
          {path.subtitle && <p className="text-secondary text-sm">{path.subtitle}</p>}
        </div>
      </div>

      <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
        <MetaRow label={dict.labels.issuedBy} value={path.issuer} />
        <MetaRow label={dict.labels.completion} value={path.completion} />
        <MetaRow label={dict.labels.category} value={path.category} />
        <MetaRow label={dict.labels.status} value={dict.statusCompleted} />
        <MetaRow label={dict.labels.totalModules} value={path.totalModules} />
        <MetaRow label={dict.labels.credentialCollection} value={path.credentialCollection} />
      </dl>

      {path.desc && <p className="text-secondary mt-5 leading-relaxed">{path.desc}</p>}

      {path.skills.length > 0 && (
        <div className="mt-6">
          <h4 className="font-heading mb-3 text-sm font-bold tracking-wider uppercase text-secondary">
            {dict.labels.skills}
          </h4>
          <ul className="flex flex-wrap gap-2">
            {path.skills.map((s) => (
              <li key={s} className="chip rounded-full px-3 py-1 text-xs">{s}</li>
            ))}
          </ul>
        </div>
      )}

      {/* --------------------------- Modules accordion --------------------------- */}
      {path.modules.length > 0 && (
        <div className="mt-7">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="btn-outline flex w-full items-center justify-between rounded-xl px-5 py-3.5 text-sm font-bold"
          >
            <span className="flex items-center gap-2">
              <BookOpenCheck className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden />
              {dict.labels.modules}
            </span>
            <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <ul className="mt-3 space-y-2">
                  {path.modules.map((m) => {
                    const isOpen = openModule === m.num;
                    return (
                      <li key={m.num} className="glass overflow-hidden rounded-xl">
                        <button
                          type="button"
                          onClick={() => setOpenModule(isOpen ? null : m.num)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center gap-3 px-4 py-3 text-left"
                        >
                          <span className="font-heading text-xs font-bold text-[var(--accent-primary)]">
                            {m.num}
                          </span>
                          <span className="flex-1 text-sm font-semibold">{m.title}</span>
                          <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="border-t border-[var(--border-card)]/60 px-5 py-3.5">
                                <p className="text-secondary text-xs">
                                  {dict.labels.credentialId}: <span className="font-mono font-semibold text-[var(--accent-primary)]">{m.credentialId}</span>
                                  <span className="mx-2">·</span>
                                  {dict.issueDate}
                                </p>
                                <ul className="mt-2.5 space-y-1.5">
                                  {m.bullets.map((b) => (
                                    <li key={b} className="flex items-center gap-2 text-sm text-secondary">
                                      <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden />
                                      {b}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {path.technologies.length > 0 && (
        <div className="mt-6">
          <h4 className="font-heading mb-3 text-sm font-bold tracking-wider uppercase text-secondary">
            {dict.labels.technologies}
          </h4>
          <ul className="flex flex-wrap gap-2">
            {path.technologies.map((t) => (
              <li key={t} className="rounded-full border border-[var(--accent-primary)]/40 px-3 py-1 text-xs font-semibold text-[var(--accent-primary)]">{t}</li>
            ))}
          </ul>
        </div>
      )}

      {path.outcomes.length > 0 && (
        <div className="mt-6">
          <h4 className="font-heading mb-3 text-sm font-bold tracking-wider uppercase text-secondary">
            {dict.labels.outcomes}
          </h4>
          <ul className="grid gap-2 sm:grid-cols-2">
            {path.outcomes.map((o) => (
              <li key={o} className="flex items-center gap-2 text-sm font-medium">
                <BadgeCheck className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden />
                {o}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.article>
  );
}

function SmallPath({ path, dict }: { path: Path; dict: CertDict }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="h-full"
    >
      <GlowTrack className="glass glass-hover flex h-full flex-col rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border-card)] bg-[var(--chip-bg)]">
            <Layers className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden />
          </span>
          <div>
            <p className="text-secondary text-[10px] font-bold tracking-widest uppercase">
              {dict.pathLabel} {path.num}
            </p>
            <h3 className="font-heading text-base leading-snug font-bold">{path.title}</h3>
          </div>
        </div>
        {path.subtitle && path.subtitle !== path.issuer && (
          <p className="text-secondary mt-1.5 text-xs">{path.subtitle}</p>
        )}

        <dl className="mt-4">
          <MetaRow label={dict.labels.issuedBy} value={path.issuer} />
          <MetaRow label={dict.labels.completion} value={path.completion} />
          <MetaRow label={dict.labels.totalModules} value={path.totalModules} />
          <MetaRow label={dict.labels.status} value={dict.statusCompleted} />
        </dl>

        {path.courses.length > 0 && (
          <div className="mt-4">
            <h4 className="font-heading mb-2 text-xs font-bold tracking-wider uppercase text-secondary">
              {dict.labels.courses}
            </h4>
            <ul className="space-y-1.5">
              {path.courses.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm text-secondary">
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        )}

        {path.skills.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-5">
            {path.skills.map((s) => (
              <li key={s} className="chip rounded-full px-2.5 py-1 text-[11px]">{s}</li>
            ))}
          </ul>
        )}
      </GlowTrack>
    </motion.article>
  );
}

export default function Certifications({ dict }: { dict: CertDict }) {
  const [filter, setFilter] = useState<(typeof FILTER_KEYS)[number]>("All");

  const visible = dict.paths.filter(
    (p) => filter === "All" || (p.filterKeys as readonly string[]).includes(filter),
  );

  return (
    <section id="certifications" aria-label={dict.title} className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6">
      <SectionHeading title={dict.title} />

      {/* stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.55 }}
        className="glass mb-12 grid grid-cols-2 gap-6 rounded-3xl p-7 sm:grid-cols-4 sm:p-8"
        aria-label={`${dict.title} — statistics`}
      >
        {dict.stats.map((s) => (
          <div key={s.label} className="flex justify-center">
            <Stat value={s.value} suffix={s.suffix} label={s.label} />
          </div>
        ))}
        <div className="flex justify-center">
          <Stat value={0} label={dict.statInfinite} infinite />
        </div>
      </motion.div>

      {/* filter pills */}
      <div className="scrollbar-none -mx-4 mb-10 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:flex-wrap sm:justify-center" role="tablist" aria-label={dict.title}>
        {dict.filters.map((label, i) => {
          const key = FILTER_KEYS[i];
          const active = key === filter;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(key)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 ${
                active
                  ? "text-white shadow-[0_0_18px_var(--glow-soft)]"
                  : "chip hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              }`}
              style={active ? { background: "var(--gradient-accent)" } : undefined}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* paths */}
      <motion.div layout className="space-y-8">
        <AnimatePresence mode="popLayout">
          {visible.map((path) =>
            path.id === "ccna" ? (
              <FeaturedPath key={path.id} path={path} dict={dict} />
            ) : null,
          )}
        </AnimatePresence>
        <div className="grid gap-6 md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((path) =>
              path.id !== "ccna" ? <SmallPath key={path.id} path={path} dict={dict} /> : null,
            )}
          </AnimatePresence>
        </div>
        {visible.length === 0 && (
          <p className="text-secondary py-10 text-center text-sm">{dict.labels.empty}</p>
        )}
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-heading mx-auto mt-16 max-w-3xl text-center text-lg leading-relaxed italic sm:text-xl"
      >
        “{dict.outro}”
      </motion.p>
    </section>
  );
}
