"use client";

import emailjs from "@emailjs/browser";
import { useState, type FormEvent } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Eye, Loader2, Mail, MapPin, Send } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/BrandIcons";
import { GlowTrack, SectionHeading, reveal } from "@/components/ui";
import { socials } from "@/lib/data";
import type { Dictionary } from "@/lib/site";

const ContactScene = dynamic(() => import("@/components/three/ContactScene"), {
  ssr: false,
  loading: () => <div className="hud-pulse mx-auto h-32 w-32 rounded-full border border-[var(--border-card)]" />,
});

type ContactDict = Dictionary["contact"];

const EMAILJS_SERVICE_ID = "service_portfolio";
const EMAILJS_TEMPLATE_ID = "template_365aoq5";
const EMAILJS_PUBLIC_KEY = "SPNCy3vKQzGtaW4WI";

/** Join fragments at call time so scrapers never see a raw address in the DOM/source bundle early. */
const buildEmail = () => ["badre.benrabbar", "email.com"].join("@");
const buildPhoneHref = () => ["tel:", "+212", "0630120747"].join("");
const PHONE_DISPLAY = "+212 0630120747";

function RevealLink({
  label,
  revealLabel,
  revealedAria,
  build,
  display,
}: {
  label: string;
  revealLabel: string;
  revealedAria: string;
  build: () => { href: string; display: string };
  display?: string;
}) {
  const [revealed, setRevealed] = useState<null | { href: string; display: string }>(null);
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[var(--border-card)]/60 py-2.5 text-sm last:border-0">
      <span className="text-secondary shrink-0">{label}</span>
      {revealed ? (
        <a href={revealed.href} aria-label={revealedAria} className="truncate font-semibold text-[var(--accent-primary)] hover:underline">
          {revealed.display}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(build())}
          className="chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
        >
          <Eye className="h-3 w-3" aria-hidden />
          {revealLabel}
        </button>
      )}
    </div>
  );
}

/** Icon renderer per dictionary icon key (lucide + brand SVGs). */
function CardIcon({ name, className }: { name: string; className: string }) {
  if (name === "linkedin") return <LinkedinIcon className={className} />;
  if (name === "github") return <GithubIcon className={className} />;
  return <Mail className={className} aria-hidden />;
}

export default function Contact({ dict }: { dict: ContactDict }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status !== "idle") return;

    const form = e.currentTarget;
    setStatus("sending");

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, EMAILJS_PUBLIC_KEY);
      setStatus("sent");
      form.reset();

      window.setTimeout(() => {
        setStatus("idle");
      }, 5000);
    } catch (err) {
      console.error(err);
      alert("Failed to send message.");
      setStatus("idle");
    }
  };

  const infoLinks = [
    { label: dict.labels.linkedin, href: socials.linkedin, display: socials.linkedinDisplay, Icon: LinkedinIcon },
    { label: dict.labels.github, href: socials.github, display: socials.githubDisplay, Icon: GithubIcon },
    { label: dict.labels.instagram, href: socials.instagram, display: socials.instagramDisplay, Icon: InstagramIcon },
  ];

  const cardHrefs = [
    () => `mailto:${buildEmail()}`,
    () => socials.linkedin,
    () => socials.github,
  ];

  return (
    <section id="contact" aria-label={dict.title} className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6">
      <SectionHeading title={dict.title} subtitle={dict.subtitle} />

      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        {/* ----------------------- Left: 3D + quick info ----------------------- */}
        <motion.div {...reveal} className="space-y-6">
          <div className="relative h-64 sm:h-72">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,var(--glow-soft),transparent_60%)] blur-2xl" aria-hidden />
            <ContactScene />
          </div>

          <p className="text-secondary leading-relaxed">{dict.description}</p>

          <GlowTrack className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-card)]/60 py-2.5 text-sm">
              <span className="text-secondary flex shrink-0 items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {dict.labels.location}
              </span>
              <span className="font-semibold">{dict.location}</span>
            </div>
            <RevealLink
              label={dict.labels.email}
              revealLabel={dict.reveal.email}
              revealedAria={dict.reveal.revealedAria}
              build={() => ({ href: `mailto:${buildEmail()}`, display: buildEmail() })}
            />
            <RevealLink
              label={dict.labels.phone}
              revealLabel={dict.reveal.phone}
              revealedAria={dict.reveal.revealedAria}
              build={() => ({ href: buildPhoneHref(), display: PHONE_DISPLAY })}
            />
            {infoLinks.map(({ label, href, display, Icon }) => (
              <div key={label} className="flex items-center justify-between gap-3 border-b border-[var(--border-card)]/60 py-2.5 text-sm last:border-0">
                <span className="text-secondary flex shrink-0 items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </span>
                <a href={href} target="_blank" rel="noopener noreferrer" className="truncate font-semibold text-[var(--accent-primary)] hover:underline">
                  {display}
                </a>
              </div>
            ))}
          </GlowTrack>

          <p className="glass flex items-start gap-3 rounded-2xl p-4 text-sm leading-relaxed" role="note">
            <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            {dict.availability}
          </p>
        </motion.div>

        {/* ----------------------- Right: cards + form ----------------------- */}
        <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.12 }} className="space-y-6">
          <div className="grid grid-cols-3 gap-3">
            {dict.cards.map((c, i) => (
              <a
                key={c.title}
                href={i === 0 ? "#contact-form" : cardHrefs[i]()}
                onClick={
                  i === 0
                    ? (e) => {
                        e.preventDefault();
                        window.location.href = cardHrefs[0]();
                      }
                    : undefined
                }
                target={i > 0 ? "_blank" : undefined}
                rel={i > 0 ? "noopener noreferrer" : undefined}
                className="glass glass-hover glow-track group rounded-2xl p-4 text-center"
              >
                <span className="mx-auto mb-2.5 grid h-11 w-11 place-items-center rounded-xl border border-[var(--border-card)] bg-[var(--chip-bg)] transition-transform duration-300 group-hover:scale-110">
                  <CardIcon name={c.icon} className="h-5 w-5 text-[var(--accent-primary)]" />
                </span>
                <p className="font-heading text-sm font-bold">{c.title}</p>
                <p className="text-secondary mt-0.5 text-[11px] leading-snug">{c.sub}</p>
              </a>
            ))}
          </div>

          <GlowTrack className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <form id="contact-form" onSubmit={onSubmit} className="relative space-y-5" aria-label={dict.title}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-name" className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-secondary">
                    {dict.form.name}
                  </label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={dict.form.namePlaceholder}
                    className="w-full rounded-xl border border-[var(--border-card)] bg-[var(--chip-bg)] px-4 py-3 text-sm outline-none transition-all placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-primary)] focus:shadow-[0_0_16px_var(--glow-soft)]"
                  />
                </div>
                <div>
                  <label htmlFor="cf-email" className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-secondary">
                    {dict.form.email}
                  </label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={dict.form.emailPlaceholder}
                    className="w-full rounded-xl border border-[var(--border-card)] bg-[var(--chip-bg)] px-4 py-3 text-sm outline-none transition-all placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-primary)] focus:shadow-[0_0_16px_var(--glow-soft)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cf-subject" className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-secondary">
                  {dict.form.subject}
                </label>
                <input
                  id="cf-subject"
                  name="subject"
                  type="text"
                  defaultValue={dict.form.subjectDefault}
                  className="w-full rounded-xl border border-[var(--border-card)] bg-[var(--chip-bg)] px-4 py-3 text-sm outline-none transition-all focus:border-[var(--accent-primary)] focus:shadow-[0_0_16px_var(--glow-soft)]"
                />
              </div>

              <div>
                <label htmlFor="cf-message" className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-secondary">
                  {dict.form.message}
                </label>
                <textarea
                  id="cf-message"
                  name="message"
                  required
                  rows={5}
                  placeholder={dict.form.messagePlaceholder}
                  className="w-full resize-none rounded-xl border border-[var(--border-card)] bg-[var(--chip-bg)] px-4 py-3 text-sm outline-none transition-all placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-primary)] focus:shadow-[0_0_16px_var(--glow-soft)]"
                />
              </div>

              <button
                type="submit"
                disabled={status !== "idle"}
                className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold disabled:opacity-80 sm:w-auto"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    {dict.form.sending}
                  </>
                ) : status === "sent" ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" aria-hidden />
                    {dict.form.success}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden />
                    {dict.form.send}
                  </>
                )}
              </button>
            </form>

            {/* success ripple burst */}
            <AnimatePresence>
              {status === "sent" && (
                <motion.div key="burst" className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
                  {Array.from({ length: 14 }).map((_, i) => {
                    const angle = (i / 14) * Math.PI * 2;
                    return (
                      <motion.span
                        key={i}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                        animate={{
                          x: Math.cos(angle) * 150,
                          y: Math.sin(angle) * 110,
                          opacity: 0,
                          scale: 0.3,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.1, ease: "easeOut" }}
                        className="absolute h-2 w-2 rounded-full"
                        style={{ background: i % 2 ? "var(--accent-primary)" : "var(--accent-secondary)" }}
                      />
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </GlowTrack>
        </motion.div>
      </div>
    </section>
  );
}
