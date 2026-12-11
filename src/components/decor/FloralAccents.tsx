import type { CSSProperties } from 'react';
import { FALLING_FLOWER_ASSETS } from '@/src/config/assets';

export function BotanicalBlossom({
  className = 'w-16 h-16',
  petalColor = '#F5BCCB',
  strokeColor = '#C80D62',
}: {
  className?: string;
  petalColor?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M50 50 C36 30 38 12 50 12 C62 12 64 30 50 50 Z"
          fill={petalColor}
          fillOpacity="0.9"
          stroke={strokeColor}
          strokeWidth="1.2"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="8" fill="#FFFFFF" stroke="#C3ABD8" strokeWidth="1.6" />
      <circle cx="47" cy="48" r="1.5" fill="#C80D62" />
      <circle cx="53" cy="49" r="1.5" fill="#C80D62" />
      <circle cx="50" cy="53" r="1.5" fill="#C80D62" />
    </svg>
  );
}

type UploadedFlowerKey = keyof typeof FALLING_FLOWER_ASSETS;

interface FlowerInstanceSpec {
  id: number;
  flowerKey: UploadedFlowerKey;
  left: string;
  size: number;
  durationSec: number;
  phaseRatio: number; // 0..1 pre-staggered across entire page height from t=0
  swayX: number;
  swayDurationSec: number;
  driftX: number;
  startRot: number;
  endRot: number;
  peakOpacity: number;
}

const UPLOADED_FLOWERS: FlowerInstanceSpec[] = [
  {
    id: 1,
    flowerKey: 'blushHibiscusDew',
    left: '4%',
    size: 64,
    durationSec: 42,
    phaseRatio: 0.04,
    swayX: 24,
    swayDurationSec: 7.4,
    driftX: 34,
    startRot: -14,
    endRot: 55,
    peakOpacity: 0.94,
  },
  {
    id: 2,
    flowerKey: 'translucentPinkBlossom',
    left: '14%',
    size: 54,
    durationSec: 38,
    phaseRatio: 0.42,
    swayX: -22,
    swayDurationSec: 6.8,
    driftX: -28,
    startRot: 12,
    endRot: -48,
    peakOpacity: 0.94,
  },
  {
    id: 3,
    flowerKey: 'crimsonHibiscusBloom',
    left: '26%',
    size: 56,
    durationSec: 46,
    phaseRatio: 0.74,
    swayX: 20,
    swayDurationSec: 8.1,
    driftX: 24,
    startRot: -8,
    endRot: 62,
    peakOpacity: 0.92,
  },
  {
    id: 4,
    flowerKey: 'crimsonHibiscusTall',
    left: '38%',
    size: 58,
    durationSec: 44,
    phaseRatio: 0.22,
    swayX: -26,
    swayDurationSec: 7.6,
    driftX: -32,
    startRot: 10,
    endRot: -54,
    peakOpacity: 0.94,
  },
  {
    id: 5,
    flowerKey: 'translucentPinkBlossom',
    left: '50%',
    size: 52,
    durationSec: 40,
    phaseRatio: 0.58,
    swayX: 22,
    swayDurationSec: 6.5,
    driftX: 30,
    startRot: -16,
    endRot: 48,
    peakOpacity: 0.92,
  },
  {
    id: 6,
    flowerKey: 'blushHibiscusDew',
    left: '62%',
    size: 62,
    durationSec: 48,
    phaseRatio: 0.86,
    swayX: -24,
    swayDurationSec: 8.4,
    driftX: -26,
    startRot: 14,
    endRot: -42,
    peakOpacity: 0.94,
  },
  {
    id: 7,
    flowerKey: 'crimsonHibiscusBloom',
    left: '74%',
    size: 54,
    durationSec: 43,
    phaseRatio: 0.14,
    swayX: 18,
    swayDurationSec: 7.2,
    driftX: 22,
    startRot: -12,
    endRot: 58,
    peakOpacity: 0.92,
  },
  {
    id: 8,
    flowerKey: 'crimsonHibiscusTall',
    left: '84%',
    size: 60,
    durationSec: 45,
    phaseRatio: 0.49,
    swayX: -20,
    swayDurationSec: 7.9,
    driftX: -28,
    startRot: 8,
    endRot: -52,
    peakOpacity: 0.94,
  },
  {
    id: 9,
    flowerKey: 'translucentPinkBlossom',
    left: '91%',
    size: 54,
    durationSec: 39,
    phaseRatio: 0.79,
    swayX: -18,
    swayDurationSec: 6.9,
    driftX: -24,
    startRot: -10,
    endRot: 46,
    peakOpacity: 0.92,
  },
  {
    id: 10,
    flowerKey: 'blushHibiscusDew',
    left: '8%',
    size: 58,
    durationSec: 47,
    phaseRatio: 0.64,
    swayX: 20,
    swayDurationSec: 8.0,
    driftX: 26,
    startRot: 6,
    endRot: -44,
    peakOpacity: 0.92,
  },
  {
    id: 11,
    flowerKey: 'translucentPinkBlossom',
    left: '31%',
    size: 50,
    durationSec: 41,
    phaseRatio: 0.34,
    swayX: -18,
    swayDurationSec: 7.0,
    driftX: -22,
    startRot: -14,
    endRot: 52,
    peakOpacity: 0.92,
  },
  {
    id: 12,
    flowerKey: 'crimsonHibiscusBloom',
    left: '56%',
    size: 54,
    durationSec: 44,
    phaseRatio: 0.92,
    swayX: 22,
    swayDurationSec: 7.5,
    driftX: 28,
    startRot: 12,
    endRot: -50,
    peakOpacity: 0.92,
  },
  {
    id: 13,
    flowerKey: 'crimsonHibiscusTall',
    left: '70%',
    size: 58,
    durationSec: 46,
    phaseRatio: 0.3,
    swayX: -20,
    swayDurationSec: 8.2,
    driftX: -24,
    startRot: -6,
    endRot: 44,
    peakOpacity: 0.92,
  },
  {
    id: 14,
    flowerKey: 'blushHibiscusDew',
    left: '88%',
    size: 56,
    durationSec: 41,
    phaseRatio: 0.08,
    swayX: -16,
    swayDurationSec: 7.3,
    driftX: -20,
    startRot: 10,
    endRot: -40,
    peakOpacity: 0.94,
  },
];

/**
 * Smooth autonomous full-page cascade of crisp cutout flowers (zero radial cloud halo).
 */
export function FallingBlossomsOverlay({ containerHeight = 3600 }: { containerHeight?: number }) {
  const fallDistance = Math.max(2600, containerHeight + 240);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[22]"
    >
      {UPLOADED_FLOWERS.map((flower) => {
        const delaySec = -(flower.phaseRatio * flower.durationSec);
        const outerStyle = {
          left: flower.left,
          top: 0,
          width: flower.size,
          height: flower.size,
          '--fall-distance': `${fallDistance}px`,
          '--fall-duration': `${flower.durationSec}s`,
          '--fall-delay': `${delaySec.toFixed(2)}s`,
          '--drift-x': `${flower.driftX}px`,
          '--start-rot': `${flower.startRot}deg`,
          '--end-rot': `${flower.endRot}deg`,
          '--peak-opacity': flower.peakOpacity,
        } as CSSProperties;

        const swayStyle = {
          '--sway-x': `${flower.swayX}px`,
          '--sway-duration': `${flower.swayDurationSec}s`,
        } as CSSProperties;

        return (
          <div
            key={flower.id}
            style={outerStyle}
            className="absolute animate-floral-cascade will-change-transform"
          >
            <div style={swayStyle} className="w-full h-full animate-floral-sway">
              <img
                src={FALLING_FLOWER_ASSETS[flower.flowerKey]}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain select-none drop-shadow-[0_6px_12px_rgba(61,16,71,0.22)]"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
