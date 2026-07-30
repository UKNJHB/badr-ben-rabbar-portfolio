# Badr Ben Rabbar — Portfolio

Futuristic glassmorphic personal portfolio (Cybersecurity / AI / Digital Infrastructure) built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion + React Three Fiber**.

## Features

- Dark / light theme via a single design-token system (`data-theme` on `<html>`, CSS variables in `src/app/globals.css`), persisted to `localStorage`, defaults to the OS preference, no-flash init script.
- Full EN / FR internationalization — locale-prefixed routes (`/en`, `/fr` + `/en/projects/[slug]`, `/fr/projects/[slug]`), all copy in `src/i18n/en.json` and `src/i18n/fr.json` (1:1 key parity).
- Signature 3D: interactive hero shield & contact lock (React Three Fiber), scroll-progressive journey spine, curved 3D services arc with ribbon background and mouse-proximity scaling.
- Production SEO: `generateMetadata()` per route + locale, Open Graph & Twitter cards, canonical + hreflang (`en`, `fr`, `x-default`) alternates, JSON-LD (Person, WebSite, SoftwareSourceCode), `robots.ts`, `sitemap.ts`, PWA manifest, generated favicon/app-icon set.
- LinkedIn iframe embeds with automatic link-card fallback; obfuscated contact details (reveal-on-click); EN/FR resume PDFs served per locale.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL (e.g. `https://www.yourdomain.com`). Drives sitemap, robots, canonical, hreflang and OG URLs. Defaults to `https://www.badrbenrabbar.dev`. |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console verification token. **After deploying**: Search Console → URL-prefix property → "HTML tag" method → copy only the `content` value (the long token, not the whole meta tag) into this env var. Next.js then emits `<meta name="google-site-verification" content="…">` on the homepage automatically — no code change needed. Redeploy and click "Verify". (Alternatively use the HTML-file method by dropping the provided `googleXXXX.html` file into `public/`.) |

## Resumes

Static files live in `public/resumes/resume-en.pdf` and `public/resumes/resume-fr.pdf`. The "Download Resume" button serves the file matching the active locale (EN fallback). They are intentionally excluded from `sitemap.xml` but allowed in `robots.txt`.

## Commands

```bash
npm run dev        # develop
npm run build      # production build
npm run start      # serve production build
npm run typecheck  # strict TypeScript check
```
