/**
 * Moroccan Zellige (Rub el Hizb / eight-pointed Khatam star) geometric emblem
 * with crisp centered BB monogram, replacing the previous shield silhouette.
 * Automatically adapts between Light Mode (#172C50 / #C6A15B) and Dark Mode (#17263E / #D1AE68).
 */
export default function BrandLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer gold border of interlocking 8-pointed Moroccan star */}
      <g className="stroke-[var(--accent-gold)]" strokeWidth="3.2" strokeLinejoin="round">
        <rect x="9.8" y="9.8" width="28.4" height="28.4" rx="2.4" />
        <rect
          x="9.8"
          y="9.8"
          width="28.4"
          height="28.4"
          rx="2.4"
          transform="rotate(45 24 24)"
        />
      </g>

      {/* Solid architectural star body masking interior overlaps */}
      <g className="fill-[var(--navy-solid)]">
        <rect x="9.8" y="9.8" width="28.4" height="28.4" rx="2.4" />
        <rect
          x="9.8"
          y="9.8"
          width="28.4"
          height="28.4"
          rx="2.4"
          transform="rotate(45 24 24)"
        />
      </g>

      {/* Subtle inner octagonal Zellige hairline groove */}
      <polygon
        points="24,9.6 34.2,13.8 38.4,24 34.2,34.2 24,38.4 13.8,34.2 9.6,24 13.8,13.8"
        className="stroke-[var(--accent-gold)]"
        strokeWidth="0.9"
        strokeOpacity="0.45"
        strokeLinejoin="round"
      />

      {/* Crisp geometric BB monogram centered within the Zellige star */}
      <path
        d="M14.4 18.6H19.5C21.2 18.6 22.3 19.6 22.3 21.2C22.3 22.3 21.7 23.1 20.8 23.5C22 23.9 22.7 24.8 22.7 26.3C22.7 28.1 21.4 29.4 19.4 29.4H14.4V18.6ZM16.8 20.6V22.6H19.1C19.8 22.6 20.2 22.2 20.2 21.6C20.2 21 19.8 20.6 19.1 20.6H16.8ZM16.8 24.5V27.3H19.3C20.1 27.3 20.6 26.8 20.6 25.9C20.6 25 20.1 24.5 19.3 24.5H16.8Z"
        fill="#FFFFFF"
      />
      <path
        d="M25.3 18.6H30.4C32.1 18.6 33.2 19.6 33.2 21.2C33.2 22.3 32.6 23.1 31.7 23.5C32.9 23.9 33.6 24.8 33.6 26.3C33.6 28.1 32.3 29.4 30.3 29.4H25.3V18.6ZM27.7 20.6V22.6H30C30.7 22.6 31.1 22.2 31.1 21.6C31.1 21 30.7 20.6 30 20.6H27.7ZM27.7 24.5V27.3H30.2C31 27.3 31.5 26.8 31.5 25.9C31.5 25 31 24.5 30.2 24.5H27.7Z"
        className="fill-[var(--accent-gold)]"
      />

      {/* Minimal cardinal Zellige star keystone dots */}
      <circle cx="24" cy="13.2" r="1.15" className="fill-[var(--accent-gold)]" />
      <circle cx="24" cy="34.8" r="1.15" className="fill-[var(--accent-gold)]" />
    </svg>
  );
}
