/**
 * GEE PALACE SPA — Hair & Beauty Accessory Illustrations
 * Coquette Powder Pink & Soft Lilac satin bows, pearl clips, claw clips, and combs.
 */

export function SatinBow({
  className = 'w-16 h-12',
  color = '#F5BCCB',
  stroke = '#C80D62',
}: {
  className?: string;
  color?: string;
  stroke?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M56 38 C42 52 24 64 14 78 L32 74 L40 82 C46 66 52 52 58 42 Z"
        fill={color}
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M64 38 C78 52 96 64 106 78 L88 74 L80 82 C74 66 68 52 62 42 Z"
        fill={color}
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M56 32 C34 10 8 14 10 34 C12 52 38 46 56 36 Z" fill={color} stroke={stroke} strokeWidth="1.4" />
      <path d="M22 30 C30 24 42 28 50 33" stroke="#FFFFFF" strokeOpacity="0.78" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M64 32 C86 10 112 14 110 34 C108 52 82 46 64 36 Z" fill={color} stroke={stroke} strokeWidth="1.4" />
      <path d="M98 30 C90 24 78 28 70 33" stroke="#FFFFFF" strokeOpacity="0.78" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="52" y="25" width="16" height="16" rx="6" fill={color} stroke={stroke} strokeWidth="1.4" />
      <circle cx="60" cy="33" r="2.2" fill="#FFFFFF" fillOpacity="0.85" />
    </svg>
  );
}

export function PearlHairClip({ className = 'w-20 h-9' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 26 C12 18 22 14 38 14 L112 18 C124 19 130 22 130 26 C130 30 124 33 112 34 L38 38 C22 38 12 34 12 26 Z"
        fill="#C3ABD8"
        stroke="#683B5C"
        strokeWidth="1.3"
      />
      {[26, 44, 62, 80, 98, 114].map((cx, i) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy={26}
            r={i < 2 ? 8 : i < 4 ? 7.2 : 6.2}
            fill="#FFFFFF"
            stroke="#F5BCCB"
            strokeWidth="1.1"
          />
          <circle cx={cx - 2.2} cy={23.5} r={2} fill="#FFFFFF" />
        </g>
      ))}
    </svg>
  );
}

export function ClawClipIllustration({ className = 'w-14 h-12' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M24 20 C36 10 64 10 76 20 L86 44 C88 52 80 56 76 48 L72 68 C70 74 64 74 64 66 L62 46 L54 70 C52 76 46 76 46 68 L44 46 L36 68 C34 74 28 72 28 64 L24 46 L18 52 C14 54 12 46 16 38 Z"
        fill="#C3ABD8"
        stroke="#C80D62"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M34 22 C44 17 56 17 66 22" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HeirloomComb({ className = 'w-20 h-10' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 150 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      <path d="M14 20 C42 8 108 8 136 20 L136 28 L14 28 Z" fill="#F5BCCB" stroke="#C80D62" strokeWidth="1.4" />
      <circle cx="75" cy="17" r="3.2" fill="#FFFFFF" stroke="#C80D62" strokeWidth="1" />
      <circle cx="62" cy="18" r="2" fill="#C3ABD8" stroke="#683B5C" strokeWidth="0.9" />
      <circle cx="88" cy="18" r="2" fill="#C3ABD8" stroke="#683B5C" strokeWidth="0.9" />
      {Array.from({ length: 15 }).map((_, i) => {
        const x = 20 + i * 7.8;
        return <line key={x} x1={x} y1="28" x2={x} y2="54" stroke="#C80D62" strokeWidth="2" strokeLinecap="round" />;
      })}
    </svg>
  );
}
