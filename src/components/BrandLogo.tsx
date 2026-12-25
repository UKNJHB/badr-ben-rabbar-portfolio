/**
 * Distinctive geometric BB personal monogram inside an architectural shield
 * incorporating Moroccan eight-pointed star (Rub el Hizb) geometry.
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
      {/* Outer architectural shield */}
      <path
        d="M24 2.5L42 9.2V23.2C42 33.9 34.4 41.7 24 45.5C13.6 41.7 6 33.9 6 23.2V9.2L24 2.5Z"
        className="fill-[var(--navy-solid)] stroke-[var(--accent-gold)]"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Subtle Moroccan eight-pointed star frame behind monogram */}
      <g opacity="0.34" className="stroke-[var(--accent-gold)]" strokeWidth="1">
        <rect x="16" y="15.5" width="16" height="16" />
        <rect x="16" y="15.5" width="16" height="16" transform="rotate(45 24 23.5)" />
      </g>

      {/* Geometric BB monogram — crisp architectural lines */}
      <path
        d="M15 16.5H20.4C22.1 16.5 23.2 17.5 23.2 19C23.2 20.1 22.6 20.9 21.7 21.3C22.9 21.7 23.6 22.6 23.6 24C23.6 25.8 22.3 27 20.3 27H15V16.5ZM17.4 18.6V20.5H19.9C20.6 20.5 21 20.1 21 19.55C21 18.95 20.6 18.6 19.9 18.6H17.4ZM17.4 22.4V24.9H20.1C20.9 24.9 21.35 24.45 21.35 23.65C21.35 22.85 20.9 22.4 20.1 22.4H17.4Z"
        fill="#FFFFFF"
      />
      <path
        d="M25.6 16.5H31C32.7 16.5 33.8 17.5 33.8 19C33.8 20.1 33.2 20.9 32.3 21.3C33.5 21.7 34.2 22.6 34.2 24C34.2 25.8 32.9 27 30.9 27H25.6V16.5ZM28 18.6V20.5H30.5C31.2 20.5 31.6 20.1 31.6 19.55C31.6 18.95 31.2 18.6 30.5 18.6H28ZM28 22.4V24.9H30.7C31.5 24.9 31.95 24.45 31.95 23.65C31.95 22.85 31.5 22.4 30.7 22.4H28Z"
        className="fill-[var(--accent-gold)]"
      />

      {/* Base diamond keystone accent */}
      <path d="M24 32.2L26.4 34.6L24 37L21.6 34.6L24 32.2Z" className="fill-[var(--accent-gold)]" />
    </svg>
  );
}
