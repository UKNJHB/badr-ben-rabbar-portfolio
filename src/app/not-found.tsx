import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative z-[1] flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <ShieldAlert className="h-12 w-12 text-[var(--accent-primary)]" aria-hidden />
      <h1 className="font-heading text-4xl font-bold sm:text-6xl">
        4<span className="text-gradient">0</span>4
      </h1>
      <p className="text-secondary max-w-md">
        This route is outside the perimeter. The page you are looking for does
        not exist or has been moved.
      </p>
      <Link href="/en" className="btn-primary rounded-full px-6 py-3 text-sm font-semibold">
        Back to base
      </Link>
    </main>
  );
}
