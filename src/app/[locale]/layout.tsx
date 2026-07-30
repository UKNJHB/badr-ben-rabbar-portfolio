import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LangSetter from "@/components/LangSetter";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);

  return (
    <LangSetter locale={locale as Locale}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--bg-primary)]"
      >
        {dict.nav.skip}
      </a>
      <Navbar locale={locale as Locale} nav={dict.nav} />
      <main id="main" className="relative z-[1]">
        {children}
      </main>
      <Footer locale={locale as Locale} dict={dict} />
    </LangSetter>
  );
}
