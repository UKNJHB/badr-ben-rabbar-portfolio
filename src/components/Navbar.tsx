"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { localeLabels, locales, type Dictionary, type Locale } from "@/lib/site";

type Nav = Dictionary["nav"];

const anchors = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "domains", key: "domains" },
  { id: "projects", key: "projects" },
  { id: "experiences", key: "experiences" },
  { id: "mcs", key: "mcs" },
  { id: "credentials", key: "credentials" },
  { id: "contact", key: "contact" },
] as const;

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function getThemeServerSnapshot(): "light" | "dark" {
  return "light";
}

function ThemeToggle({ ariaLabel }: { ariaLabel: string }) {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("badre-theme", next);
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={ariaLabel}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}

function LocaleSwitch({ locale, ariaLabel }: { locale: Locale; ariaLabel: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const hrefFor = (target: Locale) => {
    const rest = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, "");
    return `/${target}${rest === "/" ? "" : rest}`;
  };

  return (
    <div
      aria-label={ariaLabel}
      className="flex shrink-0 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-0.5 text-xs font-semibold"
    >
      {locales.map((l) => (
        <Link
          key={l}
          href={hrefFor(l)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          className={`rounded-md px-1.5 py-1 min-[380px]:px-2 whitespace-nowrap transition-colors ${
            l === locale
              ? "bg-[var(--navy-solid)] text-[var(--on-navy)] dark:bg-[var(--accent-gold)] dark:text-[var(--on-gold)]"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          {localeLabels[l]}
        </Link>
      ))}
    </div>
  );
}

function NavbarSpecialtyRotator({ specialties = [] }: { specialties?: string[] }) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!specialties || specialties.length <= 1 || reducedMotion) return;
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % specialties.length);
    }, 3500);
    return () => window.clearInterval(interval);
  }, [specialties, reducedMotion]);

  if (!specialties || specialties.length === 0) return null;
  const current = specialties[index] || specialties[0] || "";

  return (
    <div className="h-4 w-full max-w-[144px] min-[400px]:max-w-[180px] sm:max-w-[240px] overflow-hidden" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
          transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="block font-mono-tech text-[9.5px] min-[400px]:text-[10.5px] sm:text-[11px] font-semibold text-[var(--accent-gold)] tracking-wide truncate"
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export default function Navbar({ locale, nav, specialties }: { locale: Locale; nav: Nav; specialties?: string[] }) {
  const pathname = usePathname() ?? `/${locale}`;
  const isProjectPage = pathname.includes("/projects/");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(isProjectPage ? "projects" : "home");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      if (isProjectPage) {
        setActiveId("projects");
        return;
      }
      const offset = window.scrollY + 140;
      let current = "home";
      for (const a of anchors) {
        const el = document.getElementById(a.id);
        if (el && el.offsetTop <= offset) current = a.id;
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isProjectPage]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const linkHref = (id: string) => `/${locale}#${id}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b border-[var(--border-subtle)] bg-[var(--surface-header)] backdrop-blur-md"
          : "bg-[var(--bg-primary)]/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        <Link
          href={`/${locale}#home`}
          className="group flex min-w-0 items-center gap-2 sm:gap-2.5"
          onClick={() => setOpen(false)}
        >
          <BrandLogo className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105 min-[400px]:h-9 min-[400px]:w-9 sm:h-10 sm:w-10" />
          <div className="flex flex-col min-w-0">
            <span className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap sm:text-base leading-tight">
              Badre<span className="hidden min-[420px]:inline"> Ben Rabbar</span>
            </span>
            {specialties && specialties.length > 0 && (
              <NavbarSpecialtyRotator specialties={specialties} />
            )}
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {anchors.map((a) => {
            const active = activeId === a.id;
            return (
              <Link
                key={a.id}
                href={linkHref(a.id)}
                className={`relative px-3 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {nav[a.key]}
                {active && (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "nav-active-indicator"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-[var(--accent-gold)]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1 min-[380px]:gap-1.5 sm:gap-2">
          <LocaleSwitch locale={locale} ariaLabel={nav.ariaLang} />
          <ThemeToggle ariaLabel={nav.ariaTheme} />
          <button
            type="button"
            aria-label={open ? nav.menuClose : nav.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] xl:hidden"
          >
            {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 pt-2 pb-5 shadow-lg xl:hidden"
          >
            <ul className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
              {anchors.map((a) => (
                <li key={a.id}>
                  <Link
                    href={linkHref(a.id)}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-lg px-4 text-sm font-medium transition-colors ${
                      activeId === a.id
                        ? "bg-[var(--bg-secondary)] font-semibold text-[var(--accent-gold)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {nav[a.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
