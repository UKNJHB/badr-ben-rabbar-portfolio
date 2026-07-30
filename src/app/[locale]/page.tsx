import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales, ogLocale, siteUrl, type Locale } from "@/lib/site";
import { socials } from "@/lib/data";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Journey from "@/components/sections/Journey";
import Expertise from "@/components/sections/Expertise";
import TechStack from "@/components/sections/TechStack";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const other: Locale = locale === "en" ? "fr" : "en";

  return {
    title: dict.meta.homeTitle,
    description: dict.meta.homeDesc,
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        en: `${siteUrl}/en`,
        fr: `${siteUrl}/fr`,
        "x-default": `${siteUrl}/en`,
      },
    },
    openGraph: {
      type: "website",
      url: `${siteUrl}/${locale}`,
      title: dict.meta.homeTitle,
      description: dict.meta.homeDesc,
      siteName: "Badr Ben Rabbar",
      locale: ogLocale[locale],
      alternateLocale: [ogLocale[other]],
      images: [
        {
          url: `${siteUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: dict.meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.homeTitle,
      description: dict.meta.homeDesc,
      images: [`${siteUrl}/og-image.jpg`],
    },
  };
}

function jsonLd(locale: Locale) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Badr Ben Rabbar",
    jobTitle: "Digital Infrastructure Specialist",
    url: `${siteUrl}/${locale}`,
    image: `${siteUrl}/images/profile.jpg`,
    sameAs: [socials.linkedin, socials.github, socials.instagram],
    knowsAbout: [
      "Cybersecurity",
      "Artificial Intelligence",
      "Digital Infrastructure",
      "Networking",
    ],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Badr Ben Rabbar — Cybersecurity & Digital Infrastructure",
    url: siteUrl,
    inLanguage: ["en", "fr"],
    author: { "@id": `${siteUrl}/#person` },
  };
  return [person, website];
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(locale)) }}
      />
      <Hero locale={locale} dict={dict.hero} />
      <About dict={dict.about} />
      <Journey dict={dict.journey} />
      <Expertise dict={dict.expertise} />
      <TechStack dict={dict.stack} />
      <Projects dict={dict.projects} locale={locale} />
      <Services dict={dict.services} locale={locale} />
      <Certifications dict={dict.certifications} />
      <Contact dict={dict.contact} />
    </>
  );
}
