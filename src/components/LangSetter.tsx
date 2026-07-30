"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/site";

/** Keeps <html lang> in sync with the active locale route. */
export default function LangSetter({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return <>{children}</>;
}
