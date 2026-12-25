import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[var(--bg-primary)] px-6 text-center">
      <BrandLogo className="h-12 w-12" />
      <h1 className="font-display text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
        404
      </h1>
      <p className="max-w-md text-sm text-[var(--text-secondary)]">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/en" className="btn-primary">
        Back to Home
      </Link>
    </main>
  );
}
