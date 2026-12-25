/** Subtle Moroccan eight-pointed star (Rub el Hizb) hairline divider. */
export function ZelligeDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-[var(--border-subtle)]" />
      <svg viewBox="0 0 28 28" className="h-5 w-5 shrink-0 text-[var(--accent-gold)]" fill="none">
        <rect x="6.5" y="6.5" width="15" height="15" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
        <rect
          x="6.5"
          y="6.5"
          width="15"
          height="15"
          transform="rotate(45 14 14)"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <circle cx="14" cy="14" r="2" fill="currentColor" opacity="0.85" />
      </svg>
      <div className="h-px flex-1 bg-[var(--border-subtle)]" />
    </div>
  );
}

/** Decorative geometric eight-pointed star emblem for section accents. */
export function ZelligeStarMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <rect x="9" y="9" width="22" height="22" stroke="currentColor" strokeWidth="1.2" />
      <rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="4.5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
