"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { isRtl, type Locale } from "@/lib/site";

/** Keeps <html lang> and <html dir> in sync with the active locale route (including Arabic RTL). */
export default function LangSetter({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isRtl(locale) ? "rtl" : "ltr";
  }, [locale]);

  return (
    <MotionConfig reducedMotion="user">
      <div dir={isRtl(locale) ? "rtl" : "ltr"}>{children}</div>
    </MotionConfig>
  );
}
