import Link from "next/link";
import { Mail } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import RotatingLocation from "@/components/RotatingLocation";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/BrandIcons";
import { ZelligeDivider } from "@/components/Zellige";
import { socials } from "@/lib/data";
import type { Dictionary, Locale } from "@/lib/site";

const quickLinks = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "domains", key: "domains" },
  { id: "projects", key: "projects" },
  { id: "experiences", key: "experiences" },
  { id: "mcs", key: "mcs" },
  { id: "credentials", key: "credentials" },
  { id: "contact", key: "contact" },
] as const;

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.footer;
  const socialLinks = [
    { href: socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: socials.github, label: "GitHub", Icon: GithubIcon },
    { href: socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: `/${locale}#contact`, label: "Contact", Icon: Mail },
  ];

  return (
    <footer className="relative z-[1] overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      {/* Subtle architectural gold hairline accent along the footer top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent 0%, rgba(198, 161, 91, 0.45) 50%, transparent 100%)",
        }}
      />

      {/* Symmetric static Moroccan Zellige cascades framing left and right corners */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[150px] w-[150px] -scale-x-100 sm:h-[220px] sm:w-[220px] lg:h-[300px] lg:w-[300px]"
        style={{
          maskImage: "radial-gradient(ellipse 92% 92% at 100% 100%, black 30%, rgba(0,0,0,0.45) 68%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 92% 92% at 100% 100%, black 30%, rgba(0,0,0,0.45) 68%, transparent 100%)",
        }}
      >
        <div className="zellige-corner-cascade h-full w-full opacity-[0.14] sm:opacity-[0.2] lg:opacity-[0.26] dark:opacity-[0.18] dark:sm:opacity-[0.25] dark:lg:opacity-[0.32]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[150px] w-[150px] sm:h-[220px] sm:w-[220px] lg:h-[300px] lg:w-[300px]"
        style={{
          maskImage: "radial-gradient(ellipse 92% 92% at 100% 100%, black 30%, rgba(0,0,0,0.45) 68%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 92% 92% at 100% 100%, black 30%, rgba(0,0,0,0.45) 68%, transparent 100%)",
        }}
      >
        <div className="zellige-corner-cascade h-full w-full opacity-[0.14] sm:opacity-[0.2] lg:opacity-[0.26] dark:opacity-[0.18] dark:sm:opacity-[0.25] dark:lg:opacity-[0.32]" />
      </div>

      <div className="relative z-[1] mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <Link href={`/${locale}#home`} className="inline-flex items-center gap-2.5">
              <BrandLogo className="h-9 w-9 shrink-0" />
              <span className="font-display text-base font-bold text-[var(--text-primary)]">
                Badre Ben Rabbar
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              {f.tagline}
            </p>
            {dict.hero?.availability && (
              <div className="flex items-center gap-2 pt-1 text-xs text-[var(--text-secondary)]">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-gold)] opacity-75 animate-ping motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-gold)]" />
                </span>
                <span className="font-medium tracking-tight">
                  {dict.hero.availability}
                </span>
              </div>
            )}
          </div>

          <nav aria-label={f.navigate}>
            <h2 className="font-display mb-4 text-sm font-semibold text-[var(--text-primary)]">
              {f.navigate}
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.id}>
                  <Link
                    href={`/${locale}#${l.id}`}
                    className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
                  >
                    {dict.nav[l.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display mb-4 text-sm font-semibold text-[var(--text-primary)]">
              {f.connect}
            </h2>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <ZelligeDivider className="my-8" />

        <div className="flex flex-col items-center justify-between gap-2 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>{f.rights}</p>
          <p>
            <RotatingLocation
              locale={locale}
              cityClassName="font-medium text-[var(--accent-gold)]"
            />
          </p>
        </div>
      </div>
    </footer>
  );
}
