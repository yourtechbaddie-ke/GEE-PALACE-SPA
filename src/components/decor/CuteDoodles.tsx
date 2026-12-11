import { motion } from 'motion/react';

/**
 * Cute hand-drawn daisy / cherry blossom flowers, swirling doodles,
 * wavy underlines, and feminine scrapbook stickers in Azalea, Powder Pink,
 * Soft Lilac, and Snow White.
 */

export function CuteDaisyFlower({
  className = 'w-12 h-12',
  petalColor = '#F5BCCB',
  centerColor = '#FFFFFF',
  strokeColor = '#C80D62',
}: {
  className?: string;
  petalColor?: string;
  centerColor?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <ellipse
          key={angle}
          cx="40"
          cy="18"
          rx="8.5"
          ry="14"
          fill={petalColor}
          stroke={strokeColor}
          strokeWidth="1.3"
          transform={`rotate(${angle} 40 40)`}
        />
      ))}
      <circle cx="40" cy="40" r="10.5" fill={centerColor} stroke={strokeColor} strokeWidth="1.4" />
      <circle cx="37" cy="38" r="1.4" fill={strokeColor} />
      <circle cx="43" cy="38" r="1.4" fill={strokeColor} />
      <path d="M36.5 42.5 C38.5 44.5 41.5 44.5 43.5 42.5" stroke={strokeColor} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function LilacBlossomCluster({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Delicate stem */}
      <path d="M22 92 C40 72 60 52 84 26" stroke="#8A5E7E" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M44 68 C32 62 28 50 38 46 C46 50 48 60 44 68 Z" fill="#E7DCF3" stroke="#8A5E7E" strokeWidth="1.2" />
      {/* Top Soft Lilac flower */}
      <g transform="translate(56, 12)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M22 22 C15 10 17 2 22 2 C27 2 29 10 22 22 Z"
            fill="#C3ABD8"
            stroke="#683B5C"
            strokeWidth="1.1"
            transform={`rotate(${deg} 22 22)`}
          />
        ))}
        <circle cx="22" cy="22" r="4.5" fill="#FFFFFF" stroke="#C80D62" strokeWidth="1.1" />
      </g>
      {/* Lower Powder Pink flower */}
      <g transform="translate(18, 22)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M18 18 C12 8 14 2 18 2 C22 2 24 8 18 18 Z"
            fill="#F5BCCB"
            stroke="#C80D62"
            strokeWidth="1.1"
            transform={`rotate(${deg} 18 18)`}
          />
        ))}
        <circle cx="18" cy="18" r="3.8" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export function SwirlSparkleDoodle({ className = 'w-28 h-12', color = '#C80D62' }: { className?: string; color?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M8 38 C24 14 42 46 58 28 C70 14 82 28 74 36 C67 43 58 34 66 24 C78 10 104 22 126 16"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <path d="M126 8 L128 14 L134 16 L128 18 L126 24 L124 18 L118 16 L124 14 Z" fill="#C3ABD8" stroke={color} strokeWidth="1" />
      <circle cx="16" cy="16" r="2.5" fill="#F5BCCB" />
    </svg>
  );
}

export function WavyUnderlineDoodle({ className = 'w-40 h-4', color = '#C80D62' }: { className?: string; color?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M3 10 C18 3 32 14 48 8 C64 2 78 14 94 8 C110 2 124 14 140 8 C154 3 166 11 177 7"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CuteHeartButterflyDoodle({ className = 'w-14 h-12' }: { className?: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 84 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      animate={{ y: [0, -5, 0], rotate: [-2, 3, -2] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Left wing */}
      <path
        d="M40 34 C24 10 6 16 10 34 C12 44 26 44 40 38 Z"
        fill="#F5BCCB"
        stroke="#C80D62"
        strokeWidth="1.4"
      />
      <path
        d="M40 38 C28 42 18 52 24 58 C30 64 38 54 40 42 Z"
        fill="#C3ABD8"
        stroke="#C80D62"
        strokeWidth="1.4"
      />
      {/* Right wing */}
      <path
        d="M44 34 C60 10 78 16 74 34 C72 44 58 44 44 38 Z"
        fill="#F5BCCB"
        stroke="#C80D62"
        strokeWidth="1.4"
      />
      <path
        d="M44 38 C56 42 66 52 60 58 C54 64 46 54 44 42 Z"
        fill="#C3ABD8"
        stroke="#C80D62"
        strokeWidth="1.4"
      />
      {/* Body & antennae */}
      <rect x="40" y="24" width="4" height="24" rx="2" fill="#34102D" />
      <path d="M41 24 C38 16 34 14 31 15" stroke="#C80D62" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M43 24 C46 16 50 14 53 15" stroke="#C80D62" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="30" cy="15" r="1.8" fill="#FFFFFF" stroke="#C80D62" strokeWidth="1" />
      <circle cx="54" cy="15" r="1.8" fill="#FFFFFF" stroke="#C80D62" strokeWidth="1" />
    </motion.svg>
  );
}

export function FloralCornerGarland({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      <path d="M12 108 C24 66 64 26 108 14" stroke="#C3ABD8" strokeWidth="1.8" strokeDasharray="3 4" />
      <CuteDaisyCornerFlower x={26} y={70} petal="#F5BCCB" />
      <CuteDaisyCornerFlower x={52} y={42} petal="#FFFFFF" />
      <CuteDaisyCornerFlower x={82} y={20} petal="#C3ABD8" />
    </svg>
  );
}

function CuteDaisyCornerFlower({ x, y, petal }: { x: number; y: number; petal: string }) {
  return (
    <g transform={`translate(${x - 14}, ${y - 14})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse
          key={a}
          cx="14"
          cy="6"
          rx="3.4"
          ry="5.5"
          fill={petal}
          stroke="#C80D62"
          strokeWidth="1"
          transform={`rotate(${a} 14 14)`}
        />
      ))}
      <circle cx="14" cy="14" r="3.5" fill="#FFFFFF" stroke="#C80D62" strokeWidth="1" />
    </g>
  );
}
