"use client";

export type ZelligeSectionVariant =
  | "hero"
  | "about"
  | "domains"
  | "projects"
  | "experiences"
  | "mcs"
  | "credentials"
  | "contact";

/**
 * Mathematically symmetric 8-fold & 16-fold Moroccan Zellige architectural rosette.
 * Rendered as crisp inline SVG strokes with zero raster blur at any scale.
 */
function ZelligeRosette({
  className = "",
  variant = "royal",
}: {
  className?: string;
  variant?: "royal" | "subtle" | "gold";
}) {
  const outerStroke =
    variant === "gold"
      ? "rgba(209, 174, 104, 0.34)"
      : "var(--zellige-rosette-primary)";
  const accentStroke =
    variant === "gold"
      ? "rgba(209, 174, 104, 0.52)"
      : "var(--zellige-rosette-gold)";
  const innerOpacity = variant === "subtle" ? 0.55 : 0.85;

  const rays16 = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const rays8 = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="200"
        cy="200"
        r="192"
        stroke={outerStroke}
        strokeWidth="0.9"
        strokeDasharray="3 7"
      />
      <circle cx="200" cy="200" r="180" stroke={outerStroke} strokeWidth="0.8" />
      <circle
        cx="200"
        cy="200"
        r="142"
        stroke={accentStroke}
        strokeWidth="0.7"
        opacity={innerOpacity * 0.7}
      />

      <g opacity={innerOpacity}>
        {rays16.map((angle) => (
          <path
            key={`p-${angle}`}
            d="M200 22 L214 66 L200 94 L186 66 Z"
            stroke={outerStroke}
            strokeWidth="0.95"
            transform={`rotate(${angle} 200 200)`}
          />
        ))}
      </g>

      <g opacity={innerOpacity}>
        {rays8.map((angle) => (
          <g key={`k-${angle}`} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 58 L228 96 L200 132 L172 96 Z"
              stroke={accentStroke}
              strokeWidth="1.05"
            />
            <line
              x1="200"
              y1="22"
              x2="200"
              y2="58"
              stroke={accentStroke}
              strokeWidth="0.8"
            />
            <circle cx="200" cy="96" r="2.2" fill={accentStroke} opacity="0.75" />
          </g>
        ))}
      </g>

      <rect
        x="148"
        y="148"
        width="104"
        height="104"
        stroke={outerStroke}
        strokeWidth="1.1"
      />
      <rect
        x="148"
        y="148"
        width="104"
        height="104"
        transform="rotate(45 200 200)"
        stroke={accentStroke}
        strokeWidth="1.1"
      />

      <rect
        x="170"
        y="170"
        width="60"
        height="60"
        stroke={accentStroke}
        strokeWidth="0.9"
        opacity={innerOpacity}
      />
      <rect
        x="170"
        y="170"
        width="60"
        height="60"
        transform="rotate(45 200 200)"
        stroke={outerStroke}
        strokeWidth="0.9"
        opacity={innerOpacity}
      />
      <circle cx="200" cy="200" r="20" stroke={accentStroke} strokeWidth="0.9" />
      <circle cx="200" cy="200" r="5" fill={accentStroke} opacity="0.6" />
    </svg>
  );
}

/**
 * Architectural Hero Zellige Backdrop:
 * - Grounded, still 12-fold mosaic tile & diagonal corner cascade (zero restless drift)
 * - Ultra-slow celestial rotation on the delicate astrolabe rosette behind the upper corner
 */
export function HeroZelligeBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Anchored 12-fold faceted Zellige background tile (still, monumental, calm) */}
      <div className="zellige-mask-hero absolute inset-0 opacity-[0.11] dark:opacity-[0.15]">
        <div className="zellige-royal absolute inset-0" />
      </div>

      {/* Anchored diagonal Moroccan Zellige corner cascade */}
      <div className="pointer-events-none absolute end-0 bottom-0 h-[280px] w-[280px] sm:h-[410px] sm:w-[410px] lg:h-[520px] lg:w-[520px] rtl:-scale-x-100">
        <div className="zellige-corner-cascade h-full w-full opacity-[0.26] dark:opacity-[0.34]" />
      </div>

      {/* Single architectural rosette rotating at a calm celestial pace (180s) */}
      <div className="absolute -top-32 -end-32 hidden h-[360px] w-[360px] opacity-65 sm:block lg:h-[460px] lg:w-[460px]">
        <ZelligeRosette
          variant="royal"
          className="zellige-anim-spin-slow h-full w-full"
        />
      </div>

      {/* Clean bottom edge fade into the next section */}
      <div
        className="absolute inset-x-0 bottom-0 h-20"
        style={{
          background:
            "linear-gradient(to top, var(--bg-primary) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}

/**
 * Calm, anchored per-section Moroccan Zellige architectural treatments.
 * Each section carries its own quiet geometric texture with zero distracting motion.
 */
export function ZelligeSectionBackdrop({
  variant,
}: {
  variant: Exclude<ZelligeSectionVariant, "hero">;
}) {
  if (variant === "about") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="zellige-mask-fade absolute inset-0 opacity-80">
          <div className="zellige-minimal absolute inset-0" />
        </div>
      </div>
    );
  }

  if (variant === "domains") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="zellige-mask-fade absolute inset-0">
          <div className="zellige-tech-grid absolute inset-0" />
        </div>
        <div
          className="zellige-anim-breath absolute -top-24 start-[10%] hidden h-[360px] w-[360px] rounded-full blur-3xl md:block"
          style={{
            background:
              "radial-gradient(circle, var(--zellige-glow-c) 0%, transparent 72%)",
          }}
        />
      </div>
    );
  }

  if (variant === "projects") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="zellige-mask-edges absolute inset-0 opacity-80">
          <div className="zellige-tech-grid absolute inset-0" />
        </div>
        <div
          className="absolute top-1/3 -end-28 h-[380px] w-[380px] rounded-full blur-3xl opacity-70"
          style={{
            background:
              "radial-gradient(circle, var(--zellige-glow-b) 0%, transparent 70%)",
          }}
        />
      </div>
    );
  }

  if (variant === "experiences") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="zellige-mask-edges absolute inset-0 opacity-[0.09] dark:opacity-[0.13]">
          <div className="zellige-royal absolute inset-0" />
        </div>
        <div className="absolute -end-36 bottom-10 hidden h-[320px] w-[320px] opacity-40 lg:block">
          <ZelligeRosette
            variant="subtle"
            className="zellige-anim-spin-reverse h-full w-full"
          />
        </div>
      </div>
    );
  }

  if (variant === "mcs") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="zellige-anim-breath absolute -top-28 -end-20 h-[440px] w-[440px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(209, 174, 104, 0.18) 0%, transparent 68%)",
          }}
        />
        <div className="zellige-mask-fade absolute inset-0">
          <div className="zellige-mcs absolute inset-0" />
        </div>
        <div className="absolute -bottom-36 -end-24 hidden h-[400px] w-[400px] opacity-50 sm:block">
          <ZelligeRosette
            variant="gold"
            className="zellige-anim-spin-slow h-full w-full"
          />
        </div>
      </div>
    );
  }

  if (variant === "credentials") {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="zellige-mask-edges absolute inset-0 opacity-65">
          <div className="zellige-minimal absolute inset-0" />
        </div>
      </div>
    );
  }

  /* contact */
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute -bottom-36 inset-x-0 flex justify-center">
        <div
          className="zellige-anim-breath h-[440px] w-[620px] rounded-full blur-3xl sm:w-[760px]"
          style={{
            background:
              "radial-gradient(circle, var(--zellige-glow-a) 0%, transparent 68%)",
          }}
        />
      </div>
      <div className="zellige-mask-fade absolute inset-0 opacity-60">
        <div className="zellige-filigree absolute inset-0" />
      </div>
      <div className="absolute -bottom-36 -start-36 hidden h-[340px] w-[340px] opacity-35 lg:block">
        <ZelligeRosette
          variant="subtle"
          className="zellige-anim-spin-slow h-full w-full"
        />
      </div>
    </div>
  );
}
