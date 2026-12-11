/**
 * GEE PALACE SPA — Glossy Azalea Hearts, Snow White Pearls & Lilac Diamonds
 */

export function GlossyHeart({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none drop-shadow-[0_6px_14px_rgba(200,13,98,0.28)] ${className}`}
    >
      <defs>
        <radialGradient id="heartGlossAzalea" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="32%" stopColor="#F5BCCB" />
          <stop offset="78%" stopColor="#C80D62" />
          <stop offset="100%" stopColor="#9E084C" />
        </radialGradient>
      </defs>
      <path
        d="M40 68 C40 68 8 48 8 24 C8 12 18 6 28 6 C34 6 38 10 40 14 C42 10 46 6 52 6 C62 6 72 12 72 24 C72 48 40 68 40 68 Z"
        fill="url(#heartGlossAzalea)"
      />
      <ellipse cx="24" cy="20" rx="6" ry="3.5" transform="rotate(-28 24 20)" fill="#FFFFFF" fillOpacity="0.88" />
    </svg>
  );
}

export function PearlCluster({ className = 'w-12 h-8' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 90 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id="pearlGradLilac" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F8F4FC" />
          <stop offset="100%" stopColor="#C3ABD8" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="30" r="14" fill="url(#pearlGradLilac)" stroke="#EBD0E1" strokeWidth="0.9" />
      <circle cx="48" cy="22" r="16" fill="url(#pearlGradLilac)" stroke="#EBD0E1" strokeWidth="0.9" />
      <circle cx="68" cy="34" r="11" fill="url(#pearlGradLilac)" stroke="#EBD0E1" strokeWidth="0.9" />
      <circle cx="19" cy="24" r="3.5" fill="#FFFFFF" />
      <circle cx="42" cy="15" r="4" fill="#FFFFFF" />
      <circle cx="64" cy="29" r="2.6" fill="#FFFFFF" />
    </svg>
  );
}

export function SparkleDiamond({ className = 'w-6 h-6', color = '#C80D62' }: { className?: string; color?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M20 2 C21.5 13 27 18.5 38 20 C27 21.5 21.5 27 20 38 C18.5 27 13 21.5 2 20 C13 18.5 18.5 13 20 2 Z"
        fill={color}
      />
    </svg>
  );
}
