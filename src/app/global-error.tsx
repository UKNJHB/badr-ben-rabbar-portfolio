"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#101b30] text-[#f1f5f9] p-6 text-center font-sans">
        <h2 className="text-2xl font-bold mb-3 text-[#d1ae68]">Something went wrong</h2>
        <p className="text-sm text-slate-300 mb-6 max-w-md">
          An unexpected error occurred while loading the application.
        </p>
        <button
          onClick={() => reset()}
          className="px-5 py-2.5 rounded-lg bg-[#c6a15b] text-[#172c50] font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
