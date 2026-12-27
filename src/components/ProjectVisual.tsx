import type { ProjectSlug } from "@/lib/data";

/**
 * Clean conceptual/schematic SVG placeholders for projects that do not yet have
 * original uploaded screenshots. Clearly separated from authentic evidence photographs.
 */
export default function ProjectVisual({
  slug,
  image,
  imageAlt,
  imageIsEvidence,
  imageFit = "cover",
  imageBg = "default",
  placeholderNote,
  evidenceNote,
  compact = false,
}: {
  slug: ProjectSlug;
  image?: string;
  imageAlt: string;
  imageIsEvidence: boolean;
  imageFit?: "cover" | "contain";
  imageBg?: "default" | "dark" | "light" | "indigo" | "charcoal";
  placeholderNote: string;
  evidenceNote: string;
  compact?: boolean;
}) {
  if (image) {
    const bgClass =
      imageBg === "dark"
        ? "bg-[#121B22]"
        : imageBg === "charcoal"
        ? "bg-[#1D1D20]"
        : imageBg === "light"
        ? "bg-[#F1F2F4]"
        : imageBg === "indigo"
        ? "bg-[#48539D]"
        : "bg-[var(--bg-secondary)]";
    const isWorkflowCanvas = imageBg === "charcoal";
    return (
      <figure className={`relative overflow-hidden ${bgClass}`}>
        <div
          className={
            compact
              ? isWorkflowCanvas
                ? "w-full overflow-hidden py-3 sm:py-4"
                : "h-[210px] w-full overflow-hidden sm:h-[225px]"
              : isWorkflowCanvas
              ? "w-full overflow-hidden"
              : "aspect-[16/9] max-h-[420px] w-full overflow-hidden"
          }
        >
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className={`w-full transition-transform duration-500 ease-out ${
              isWorkflowCanvas
                ? "h-auto max-h-[520px] object-contain"
                : imageIsEvidence
                ? "h-full object-contain bg-[#0B132B] p-2 group-hover:scale-[1.03]"
                : imageFit === "contain"
                ? "h-full object-contain p-2 group-hover:scale-[1.03]"
                : "h-full object-cover object-center group-hover:scale-[1.03]"
            }`}
          />
        </div>
        {imageIsEvidence && (
          <figcaption className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-[11px] font-medium text-[var(--text-muted)]">
            {evidenceNote}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between bg-[var(--bg-secondary)]">
      <div
        className={`relative grid flex-1 place-items-center overflow-hidden p-6 ${
          compact ? "h-[210px] sm:h-[225px]" : "min-h-[220px]"
        }`}
      >
        <div className="zellige-tech-grid pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
        <div className="relative z-10 w-full max-w-[260px]">
          {slug === "python-learning-lab" && (
            <svg viewBox="0 0 260 120" className="h-auto w-full text-[var(--text-primary)]" fill="none" aria-label={imageAlt}>
              <rect x="35" y="20" width="190" height="76" rx="6" stroke="currentColor" strokeWidth="1.4" />
              <line x1="35" y1="40" x2="225" y2="40" stroke="var(--border-strong)" strokeWidth="1" />
              <circle cx="49" cy="30" r="2.8" fill="var(--accent-gold)" />
              <circle cx="59" cy="30" r="2.8" fill="var(--border-strong)" />
              <text x="130" y="65" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="var(--font-plex-mono)">
                PYTHON SCRIPTS
              </text>
              <text x="130" y="82" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-plex-mono)">
                GITHUB REPOSITORY
              </text>
            </svg>
          )}
        </div>
      </div>
      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-[11px] font-medium text-[var(--text-muted)]">
        {placeholderNote}
      </div>
    </div>
  );
}
