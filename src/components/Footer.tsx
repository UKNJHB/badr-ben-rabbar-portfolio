import { Mail, ShieldCheck } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/BrandIcons";
import { socials } from "@/lib/data";
import type { Dictionary, Locale } from "@/lib/site";

const quickLinks = [
  { id: "about", key: "about" },
  { id: "journey", key: "journey" },
  { id: "expertise", key: "expertise" },
  { id: "projects", key: "projects" },
  { id: "services", key: "services" },
  { id: "contact", key: "contact" },
] as const;

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.footer;
  const socialLinks = [
    { href: socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: socials.github, label: "GitHub", Icon: GithubIcon },
    { href: socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: `#contact`, label: "Email", Icon: Mail },
  ];

  return (
    <footer className="relative z-[1] mt-24 border-t border-[var(--border-card)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)]">
              <ShieldCheck className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden />
            </span>
            <span className="font-heading text-base font-bold">
              Badr <span className="text-gradient">Ben Rabbar</span>
            </span>
          </div>
          <p className="text-secondary max-w-xs text-sm leading-relaxed">{f.tagline}</p>
        </div>

        <nav aria-label={f.navigate}>
          <h2 className="font-heading mb-4 text-sm font-semibold tracking-widest uppercase text-secondary">
            {f.navigate}
          </h2>
          <ul className="grid grid-cols-2 gap-2">
            {quickLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`/${locale}#${l.id}`}
                  className="text-sm text-secondary transition-colors hover:text-[var(--accent-primary)]"
                >
                  {dict.nav[l.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-heading mb-4 text-sm font-semibold tracking-widest uppercase text-secondary">
            {f.connect}
          </h2>
          <div className="flex gap-3">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="glass glow-track grid h-10 w-10 place-items-center rounded-full transition-transform hover:-translate-y-0.5"
              >
                <Icon className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border-card)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-secondary sm:flex-row sm:px-6">
          <p>{f.rights}</p>
          <p>{f.madeBy}</p>
        </div>
      </div>
    </footer>
  );
}
