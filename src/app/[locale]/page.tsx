import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales, ogLocale, siteUrl, type Locale } from "@/lib/site";
import { PROFILE_IMAGE_PATH, socials } from "@/lib/data";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Journey from "@/components/sections/Journey";
import Domains from "@/components/sections/Domains";
import Projects from "@/components/sections/Projects";
import Experiences from "@/components/sections/Experiences";
import McsCommunity from "@/components/sections/McsCommunity";
import Credentials from "@/components/sections/Credentials";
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

  return {
    title: { absolute: dict.meta.homeTitle },
    description: dict.meta.homeDesc,
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        en: `${siteUrl}/en`,
        fr: `${siteUrl}/fr`,
        ar: `${siteUrl}/ar`,
        "x-default": `${siteUrl}/en`,
      },
    },
    openGraph: {
      type: "website",
      url: `${siteUrl}/${locale}`,
      title: dict.meta.homeTitle,
      description: dict.meta.homeDesc,
      siteName: "Badre Ben Rabbar",
      locale: ogLocale[locale],
      images: [
        {
          url: `${siteUrl}${PROFILE_IMAGE_PATH}`,
          alt: dict.meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.homeTitle,
      description: dict.meta.homeDesc,
      images: [`${siteUrl}${PROFILE_IMAGE_PATH}`],
    },
  };
}

function jsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Badre Ben Rabbar",
    jobTitle: "Digital Infrastructure Student",
    url: `${siteUrl}/${locale}`,
    image: `${siteUrl}${PROFILE_IMAGE_PATH}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Laâyoune",
      addressCountry: "MA",
    },
    sameAs: [socials.linkedin, socials.github, socials.instagram],
    knowsAbout: [
      "Digital Infrastructure",
      "IT Infrastructure",
      "Systems & Network Administration",
      "Linux Administration",
      "Windows Server",
      "Active Directory",
      "Network Infrastructure",
      "Network Security",
      "Infrastructure Security",
      "Cybersecurity",
    ],
  };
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
      <Domains dict={dict.domains} />
      <Projects dict={dict.projects} locale={locale} />
      <Experiences dict={dict.experiences} />
      <McsCommunity dict={dict.mcs} />
      <Credentials dict={dict.credentials} />
      <Contact locale={locale} dict={dict.contact} availability={dict.hero.availability} />
    </>
  );
}
