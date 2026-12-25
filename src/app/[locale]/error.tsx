"use client";

import { useEffect } from "react";
import BrandLogo from "@/components/BrandLogo";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-6 text-center">
      <BrandLogo className="h-12 w-12" />
      <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
        Something went wrong
      </h2>
      <p className="max-w-md text-sm text-[var(--text-secondary)]">
        An error occurred while loading this page. Please try reloading or clicking the button below.
      </p>
      <button
        onClick={() => reset()}
        className="btn-primary cursor-pointer"
      >
        Try again
      </button>
    </div>
  );
}
