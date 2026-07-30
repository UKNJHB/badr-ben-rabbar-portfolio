"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Moon, ShieldCheck, Sun, X } from "lucide-react";
import { locales, type Dictionary, type Locale } from "@/lib/site";

type Nav = Dictionary["nav"];

const anchors = [
  { id: "about", key: "about" },
  { id: "journey", key: "journey" },
  { id: "expertise", key: "expertise" },
  { id: "stack", key: "stack" },
  { id: "projects", key: "projects" },
  { id: "services", key: "services" },
  { id: "certifications", key: "certifications" },
  { id: "contact", key: "contact" },
] as const;

function ThemeToggle({ ariaLabel }: { ariaLabel: string }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "light" || current === "dark") setTheme(current);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("badr-theme", next);
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={ariaLabel}
      className="glass glow-track relative grid h-9 w-9 place-items-center rounded-full"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="block"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden />
          ) : (
            <Moon className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function LocalePill({ locale, ariaLabel }: { locale: Locale; ariaLabel: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const hrefFor = (target: Locale) => {
    const rest = pathname.replace(/^\/(en|fr)(?=\/|$)/, "");
    return `/${target}${rest === "/" ? "" : rest}`;
  };
  return (
    <div aria-label={ariaLabel} className="glass flex items-center rounded-full p-0.5 text-xs font-semibold">
      {locales.map((l) => (
        <Link
          key={l}
          href={hrefFor(l)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          className={`rounded-full px-2.5 py-1.5 uppercase tracking-wide transition-colors ${
            l === locale ? "text-gradient" : "text-secondary hover:text-[var(--text-primary)]"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}

export default function Navbar({ locale, nav }: { locale: Locale; nav: Nav }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkHref = (id: string) => `/${locale}#${id}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-x-0 border-t-0" : "bg-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={`/${locale}`} className="group flex items-center gap-2.5">
          <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)]">
            <ShieldCheck className="h-5 w-5 text-[var(--accent-primary)] transition-transform duration-300 group-hover:scale-110" aria-hidden />
          </span>
          <span className="font-heading text-sm font-bold tracking-wide sm:text-base">
            Badr <span className="text-gradient">Ben Rabbar</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {anchors.map((a) => (
            <li key={a.id}>
              <a
                href={linkHref(a.id)}
                className="rounded-full px-3 py-2 text-[13px] font-medium text-secondary transition-colors hover:text-[var(--accent-primary)]"
              >
                {nav[a.key]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LocalePill locale={locale} ariaLabel={nav.ariaLang} />
          <ThemeToggle ariaLabel={nav.ariaTheme} />
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="glass glow-track grid h-9 w-9 place-items-center rounded-full lg:hidden"
          >
            {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="glass mx-4 mb-4 rounded-2xl p-4 lg:hidden"
          >
            <ul className="grid gap-1">
              {anchors.map((a, i) => (
                <motion.li key={a.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <a
                    href={linkHref(a.id)}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-secondary transition-colors hover:bg-[var(--chip-bg)] hover:text-[var(--accent-primary)]"
                  >
                    {nav[a.key]}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
