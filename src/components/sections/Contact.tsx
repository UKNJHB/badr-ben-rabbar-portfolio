"use client";

import emailjs from "@emailjs/browser";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, CheckCircle2, Copy, Download, ExternalLink, Eye, Loader2, Mail, MapPin, Send, AlertCircle, ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { SectionHeading, revealProps } from "@/components/ui";
import { ZelligeSectionBackdrop } from "@/components/ZelligeBackground";
import { socials } from "@/lib/data";
import { resumeHref, type Dictionary, type Locale } from "@/lib/site";

type ContactDict = Dictionary["contact"];

const EMAILJS_SERVICE_ID = "service_portfolio";
const EMAILJS_TEMPLATE_ID = "template_365aoq5";
const EMAILJS_PUBLIC_KEY = "SPNCy3vKQzGtaW4WI";

/** Official confirmed email address assembled at interaction time. */
const buildEmail = () => ["badre.benrabbar", "gmail.com"].join("@");

export default function Contact({ locale, dict, availability }: { locale: Locale; dict: ContactDict; availability?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [emailRevealed, setEmailRevealed] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [messageError, setMessageError] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(buildEmail());
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      /* clipboard unavailable */
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const messageEl = form.elements.namedItem("message") as HTMLTextAreaElement | null;
    if (messageEl && messageEl.value.trim().length < 10) {
      setMessageError(true);
      messageEl.focus();
      return;
    }
    setMessageError(false);
    setStatus("sending");

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, EMAILJS_PUBLIC_KEY);
      setStatus("sent");
      form.reset();
      window.setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      aria-label={dict.title}
      className="relative scroll-mt-20 overflow-hidden bg-[var(--bg-primary)] py-20 sm:py-24"
    >
      <ZelligeSectionBackdrop variant="contact" />
      <div className="relative z-[1] mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          {/* Left: Verified contact channels */}
          <motion.div {...revealProps} className="min-w-0 space-y-8">
            <SectionHeading
              kicker={dict.kicker}
              title={dict.title}
              subtitle={dict.description}
            />

            <div className="rounded-xl border border-[var(--accent-gold)]/40 bg-[var(--accent-gold-soft)]/35 px-4 py-4 sm:px-5">
              <p className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
                />
                <span>{dict.internship.badge}</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {dict.internship.description}
              </p>
              <a
                href="#contact-form"
                onClick={() => {
                  const nameInput = document.getElementById("cf-name") as HTMLInputElement | null;
                  if (nameInput) window.setTimeout(() => nameInput.focus(), 200);
                }}
                className="group mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)] hover:underline"
              >
                <span>{dict.internship.cta}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="arch-card overflow-hidden rounded-2xl">
              <dl className="divide-y divide-[var(--border-subtle)] text-sm">
                <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-5 sm:py-4">
                  <dt className="flex shrink-0 items-center gap-2 text-[var(--text-secondary)]">
                    <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                    {dict.locationLabel}
                  </dt>
                  <dd className="min-w-0 flex-1 truncate text-end font-medium text-[var(--text-primary)]">{dict.location}</dd>
                </div>

                <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-5 sm:py-4">
                  <dt className="flex shrink-0 items-center gap-2 text-[var(--text-secondary)]">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                    {dict.emailLabel}
                  </dt>
                  <dd className="min-w-0 flex-1 overflow-hidden text-end">
                    {emailRevealed ? (
                      <div className="flex items-center justify-end gap-2">
                        <a
                          href={`mailto:${buildEmail()}`}
                          dir="ltr"
                          className="min-w-0 truncate font-semibold text-[var(--accent-gold)] hover:underline"
                        >
                          {buildEmail()}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label={emailCopied ? dict.copiedEmail : dict.copyEmail}
                          title={emailCopied ? dict.copiedEmail : dict.copyEmail}
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                        >
                          {emailCopied ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setEmailRevealed(true)}
                        className="inline-flex min-h-[36px] max-w-full items-center justify-end gap-1.5 text-end text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold)]"
                      >
                        <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{dict.revealEmail}</span>
                      </button>
                    )}
                    <span className="sr-only" aria-live="polite">
                      {emailCopied ? dict.copiedEmail : ""}
                    </span>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-5 sm:py-4">
                  <dt className="flex shrink-0 items-center gap-2 text-[var(--text-secondary)]">
                    <LinkedinIcon className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                    {dict.linkedinLabel}
                  </dt>
                  <dd className="min-w-0 flex-1 overflow-hidden text-end">
                    <a
                      href={socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      aria-label={`${dict.linkedinLabel} (${dict.opensInNewTab})`}
                      className="inline-flex max-w-full items-center gap-1.5 font-semibold text-[var(--accent-gold)] hover:underline"
                    >
                      <span className="truncate">{socials.linkedinDisplay}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-80" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-5 sm:py-4">
                  <dt className="flex shrink-0 items-center gap-2 text-[var(--text-secondary)]">
                    <GithubIcon className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                    {dict.githubLabel}
                  </dt>
                  <dd className="min-w-0 flex-1 overflow-hidden text-end">
                    <a
                      href={socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      aria-label={`${dict.githubLabel} (${dict.opensInNewTab})`}
                      className="inline-flex max-w-full items-center gap-1.5 font-semibold text-[var(--accent-gold)] hover:underline"
                    >
                      <span className="truncate">{socials.githubDisplay}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-80" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-4">
              <a
                href={resumeHref(locale)}
                download="Badre Ben Rabbar CV.pdf"
                hrefLang={locale}
                lang={locale}
                className="btn-secondary max-w-full"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{dict.cvLabel}</span>
              </a>
              {availability && (
                <div className="flex items-start gap-2.5 pt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
                  <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-gold)] opacity-75 animate-ping motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-gold)]" />
                  </span>
                  <span className="min-w-0 font-medium tracking-tight">
                    {availability}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: Clean accessible contact form */}
          <motion.div {...revealProps} transition={{ duration: 0.5, delay: 0.08 }} className="min-w-0">
            <div className="arch-card rounded-2xl p-5 sm:p-8">
              <form id="contact-form" onSubmit={onSubmit} className="space-y-5" aria-label={dict.title}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cf-name"
                      className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {dict.form.name}
                    </label>
                    <input
                      id="cf-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder={dict.form.namePlaceholder}
                      className="min-h-[44px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cf-email"
                      className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {dict.form.email}
                    </label>
                    <input
                      id="cf-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder={dict.form.emailPlaceholder}
                      className="min-h-[44px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cf-subject"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {dict.form.subject}
                  </label>
                  <input
                    id="cf-subject"
                    name="subject"
                    type="text"
                    placeholder={dict.form.subjectPlaceholder}
                    className="min-h-[44px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cf-message"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {dict.form.message}
                  </label>
                  <textarea
                    id="cf-message"
                    name="message"
                    required
                    rows={5}
                    aria-invalid={messageError ? "true" : undefined}
                    aria-describedby={messageError ? "cf-message-error" : undefined}
                    onChange={() => {
                      if (messageError) setMessageError(false);
                    }}
                    placeholder={dict.form.messagePlaceholder}
                    className={`w-full resize-y rounded-lg border bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] ${
                      messageError
                        ? "border-red-500/70 focus:border-red-600 dark:border-red-400/70 dark:focus:border-red-400"
                        : "border-[var(--border-subtle)] focus:border-[var(--accent-gold)]"
                    }`}
                  />
                  {messageError && (
                    <p
                      id="cf-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-300"
                    >
                      {dict.form.messageHint}
                    </p>
                  )}
                </div>

                {status === "error" && (
                  <p
                    role="alert"
                    className="flex items-start gap-2 rounded-lg border border-red-300/60 bg-red-50/70 px-3.5 py-2.5 text-xs text-red-800 dark:border-red-400/30 dark:bg-red-950/30 dark:text-red-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{dict.form.error}</span>
                  </p>
                )}

                {status === "sent" && (
                  <p
                    role="status"
                    className="flex items-start gap-2 rounded-lg border border-emerald-300/60 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-950/30 dark:text-emerald-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{dict.form.success}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary w-full sm:w-auto disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      {dict.form.sending}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {dict.form.send}
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
