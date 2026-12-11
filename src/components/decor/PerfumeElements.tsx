import { motion } from 'motion/react';

interface PerfumeFlaconProps {
  className?: string;
}

/**
 * Translucent faceted crystal perfume bottle illustration with luminous pastel glass reflections.
 */
export function PerfumeFlaconIllustration({ className = '' }: PerfumeFlaconProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg
        viewBox="0 0 180 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_18px_28px_rgba(200,13,98,0.18)]"
      >
        <defs>
          <linearGradient id="glassBody" x1="35" y1="80" x2="145" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#F5BCCB" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#C3ABD8" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="perfumeLiquid" x1="45" y1="115" x2="135" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5BCCB" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#C80D62" stopOpacity="0.48" />
          </linearGradient>
          <linearGradient id="lilacNeck" x1="72" y1="54" x2="108" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E7DCF3" />
            <stop offset="50%" stopColor="#C3ABD8" />
            <stop offset="100%" stopColor="#9474B3" />
          </linearGradient>
          <linearGradient id="crystalCap" x1="65" y1="12" x2="115" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#FCEBF0" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#C3ABD8" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        {/* Mist particles */}
        <circle cx="52" cy="46" r="2.4" fill="#F5BCCB" opacity="0.85" />
        <circle cx="132" cy="38" r="2.8" fill="#C3ABD8" opacity="0.8" />
        <circle cx="144" cy="64" r="2" fill="#C80D62" opacity="0.55" />

        {/* Crystal faceted stopper */}
        <path
          d="M68 18 L112 18 L120 34 L106 54 L74 54 L60 34 Z"
          fill="url(#crystalCap)"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <path d="M68 18 L82 34 L74 54 M112 18 L98 34 L106 54 M82 34 L98 34" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1" />

        {/* Faceted neck collar */}
        <rect x="74" y="54" width="32" height="10" rx="3" fill="url(#lilacNeck)" />
        <rect x="70" y="64" width="40" height="14" rx="4" fill="url(#lilacNeck)" />

        {/* Glass bottle */}
        <rect
          x="32"
          y="78"
          width="116"
          height="142"
          rx="28"
          fill="url(#glassBody)"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <rect x="42" y="102" width="96" height="104" rx="20" fill="url(#perfumeLiquid)" />

        {/* Specular vertical glass highlights */}
        <path
          d="M44 96 C44 88 50 86 56 86 L56 202 C50 202 44 198 44 190 Z"
          fill="#FFFFFF"
          fillOpacity="0.55"
        />
        <path d="M126 94 L132 94 L132 196 L126 196 Z" fill="#FFFFFF" fillOpacity="0.32" />

        {/* Crisp glass label plate */}
        <rect
          x="56"
          y="124"
          width="68"
          height="54"
          rx="10"
          fill="#FFFFFF"
          fillOpacity="0.94"
          stroke="#F5BCCB"
          strokeWidth="1.4"
        />
        <line x1="68" y1="145" x2="112" y2="145" stroke="#C80D62" strokeWidth="1.3" strokeOpacity="0.65" />
        <circle cx="90" cy="135" r="3" fill="#C80D62" />
        <line x1="74" y1="158" x2="106" y2="158" stroke="#683B5C" strokeWidth="1" strokeOpacity="0.45" />
        <line x1="80" y1="165" x2="100" y2="165" stroke="#C3ABD8" strokeWidth="1.4" />
      </svg>
    </motion.div>
  );
}

export interface BubbleConfig {
  size: number;
  left: string;
  top: string;
  delay: number;
  duration: number;
  driftY?: number;
}

const DEFAULT_BUBBLES: BubbleConfig[] = [
  { size: 54, left: '6%', top: '18%', delay: 0, duration: 7.5, driftY: -22 },
  { size: 28, left: '14%', top: '62%', delay: 1.2, duration: 6.2, driftY: -18 },
  { size: 42, left: '84%', top: '16%', delay: 0.6, duration: 8.1, driftY: -24 },
  { size: 22, left: '90%', top: '52%', delay: 2.1, duration: 5.8, driftY: -16 },
  { size: 34, left: '76%', top: '76%', delay: 1.5, duration: 7.0, driftY: -20 },
  { size: 18, left: '26%', top: '12%', delay: 0.9, duration: 6.5, driftY: -15 },
];

const LUSH_BUBBLES: BubbleConfig[] = [
  { size: 58, left: '4%', top: '14%', delay: 0, duration: 7.4, driftY: -26 },
  { size: 24, left: '11%', top: '44%', delay: 1.1, duration: 6.0, driftY: -20 },
  { size: 40, left: '18%', top: '78%', delay: 0.5, duration: 8.2, driftY: -24 },
  { size: 16, left: '29%', top: '22%', delay: 1.8, duration: 5.5, driftY: -18 },
  { size: 32, left: '44%', top: '10%', delay: 2.2, duration: 7.6, driftY: -22 },
  { size: 20, left: '54%', top: '82%', delay: 0.8, duration: 6.4, driftY: -20 },
  { size: 48, left: '74%', top: '16%', delay: 0.4, duration: 8.0, driftY: -28 },
  { size: 26, left: '83%', top: '48%', delay: 1.4, duration: 6.8, driftY: -22 },
  { size: 62, left: '91%', top: '28%', delay: 2.0, duration: 9.0, driftY: -30 },
  { size: 30, left: '88%', top: '76%', delay: 0.7, duration: 7.2, driftY: -24 },
  { size: 18, left: '66%', top: '64%', delay: 2.6, duration: 5.9, driftY: -18 },
];

export function PerfumeBubbleField({
  bubbles,
  density = 'standard',
  variant = 'onDark',
}: {
  bubbles?: BubbleConfig[];
  density?: 'standard' | 'lush';
  variant?: 'onDark' | 'onLight';
}) {
  const items = bubbles ?? (density === 'lush' ? LUSH_BUBBLES : DEFAULT_BUBBLES);

  const bubbleClasses =
    variant === 'onLight'
      ? 'border border-[#c3abd8]/80 bg-[radial-gradient(circle_at_30%_28%,rgba(255,255,255,0.96),rgba(245,188,203,0.48)_55%,rgba(195,171,216,0.42)_100%)] shadow-[0_10px_24px_rgba(61,16,71,0.12),inset_0_2px_6px_rgba(255,255,255,0.95)] backdrop-blur-[2px]'
      : 'border border-white/90 bg-[radial-gradient(circle_at_30%_28%,rgba(255,255,255,0.95),rgba(245,188,203,0.38)_55%,rgba(195,171,216,0.28)_100%)] shadow-[0_8px_24px_rgba(200,13,98,0.18),inset_0_2px_6px_rgba(255,255,255,0.95)] backdrop-blur-[2px]';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((b, idx) => (
        <motion.div
          key={idx}
          style={{
            width: b.size,
            height: b.size,
            left: b.left,
            top: b.top,
          }}
          className={`absolute rounded-full ${bubbleClasses}`}
          animate={{
            y: [0, b.driftY ?? -18, 0],
            x: [0, idx % 2 === 0 ? 10 : -10, 0],
            scale: [1, 1.07, 1],
            opacity: variant === 'onLight' ? [0.72, 0.96, 0.72] : [0.68, 0.95, 0.68],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <span
            className="absolute rounded-full bg-white/95"
            style={{
              width: Math.max(4, b.size * 0.24),
              height: Math.max(4, b.size * 0.14),
              top: '18%',
              left: '22%',
              transform: 'rotate(-28deg)',
            }}
          />
          {b.size >= 28 && (
            <span
              className="absolute rounded-full bg-white/70"
              style={{
                width: Math.max(3, b.size * 0.1),
                height: Math.max(3, b.size * 0.1),
                bottom: '22%',
                right: '24%',
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
