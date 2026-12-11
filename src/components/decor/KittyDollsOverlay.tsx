import type { CSSProperties } from 'react';

type KittyExpression = 'wonder' | 'wink' | 'heartEyes' | 'sleepy' | 'giggle' | 'kissy';
type KittyOutfit =
  | 'knitDaisy'
  | 'balletTutu'
  | 'lavenderOveralls'
  | 'plumKimono'
  | 'kittyHoodie'
  | 'fairyGown';
type KittyMotion =
  | 'balloon'
  | 'hop'
  | 'peekLeft'
  | 'peekRight'
  | 'waltz'
  | 'zigzag'
  | 'pendulum';

interface KittyDollInstance {
  id: number;
  expression: KittyExpression;
  outfit: KittyOutfit;
  motion: KittyMotion;
  size: number;
  left?: string;
  right?: string;
  yRatio: number; // 0.04..0.92 fraction of page height
  durationSec: number;
  delaySec: number;
  driftX?: number;
  hopX?: number;
  hopY?: number;
  waltzX?: number;
  zigX?: number;
  opacityLow: number;
  opacityHigh: number;
  bowShade: 'amethyst' | 'lilac' | 'orchid';
}

const KITTY_INSTANCES: KittyDollInstance[] = [
  {
    id: 1,
    expression: 'wonder',
    outfit: 'knitDaisy',
    motion: 'balloon',
    size: 46,
    left: '4%',
    yRatio: 0.08,
    durationSec: 11,
    delaySec: -1.5,
    driftX: 28,
    opacityLow: 0.36,
    opacityHigh: 0.54,
    bowShade: 'amethyst',
  },
  {
    id: 2,
    expression: 'wink',
    outfit: 'balletTutu',
    motion: 'hop',
    size: 44,
    right: '5%',
    yRatio: 0.14,
    durationSec: 7.4,
    delaySec: -2.2,
    hopX: -24,
    hopY: -86,
    opacityLow: 0.38,
    opacityHigh: 0.56,
    bowShade: 'lilac',
  },
  {
    id: 3,
    expression: 'kissy',
    outfit: 'fairyGown',
    motion: 'peekLeft',
    size: 48,
    left: '0%',
    yRatio: 0.22,
    durationSec: 10.5,
    delaySec: -3.0,
    opacityLow: 0.36,
    opacityHigh: 0.55,
    bowShade: 'orchid',
  },
  {
    id: 4,
    expression: 'heartEyes',
    outfit: 'lavenderOveralls',
    motion: 'waltz',
    size: 42,
    left: '86%',
    yRatio: 0.28,
    durationSec: 14,
    delaySec: -4.8,
    waltzX: -54,
    opacityLow: 0.35,
    opacityHigh: 0.52,
    bowShade: 'amethyst',
  },
  {
    id: 5,
    expression: 'sleepy',
    outfit: 'kittyHoodie',
    motion: 'pendulum',
    size: 44,
    left: '7%',
    yRatio: 0.35,
    durationSec: 6.4,
    delaySec: -1.8,
    opacityLow: 0.36,
    opacityHigh: 0.52,
    bowShade: 'lilac',
  },
  {
    id: 6,
    expression: 'giggle',
    outfit: 'plumKimono',
    motion: 'zigzag',
    size: 45,
    left: '78%',
    yRatio: 0.42,
    durationSec: 12.5,
    delaySec: -5.4,
    zigX: 46,
    opacityLow: 0.36,
    opacityHigh: 0.54,
    bowShade: 'orchid',
  },
  {
    id: 7,
    expression: 'wink',
    outfit: 'knitDaisy',
    motion: 'peekRight',
    size: 48,
    right: '0%',
    yRatio: 0.49,
    durationSec: 11,
    delaySec: -6.1,
    opacityLow: 0.38,
    opacityHigh: 0.56,
    bowShade: 'amethyst',
  },
  {
    id: 8,
    expression: 'wonder',
    outfit: 'fairyGown',
    motion: 'balloon',
    size: 40,
    left: '16%',
    yRatio: 0.55,
    durationSec: 12,
    delaySec: -7.2,
    driftX: -26,
    opacityLow: 0.34,
    opacityHigh: 0.5,
    bowShade: 'lilac',
  },
  {
    id: 9,
    expression: 'heartEyes',
    outfit: 'balletTutu',
    motion: 'hop',
    size: 44,
    left: '3%',
    yRatio: 0.63,
    durationSec: 8.1,
    delaySec: -3.7,
    hopX: 26,
    hopY: -82,
    opacityLow: 0.38,
    opacityHigh: 0.55,
    bowShade: 'orchid',
  },
  {
    id: 10,
    expression: 'sleepy',
    outfit: 'lavenderOveralls',
    motion: 'waltz',
    size: 42,
    right: '7%',
    yRatio: 0.69,
    durationSec: 15,
    delaySec: -8.3,
    waltzX: 48,
    opacityLow: 0.35,
    opacityHigh: 0.52,
    bowShade: 'amethyst',
  },
  {
    id: 11,
    expression: 'kissy',
    outfit: 'plumKimono',
    motion: 'pendulum',
    size: 46,
    right: '4%',
    yRatio: 0.76,
    durationSec: 6.8,
    delaySec: -2.6,
    opacityLow: 0.36,
    opacityHigh: 0.54,
    bowShade: 'lilac',
  },
  {
    id: 12,
    expression: 'giggle',
    outfit: 'kittyHoodie',
    motion: 'peekLeft',
    size: 46,
    left: '0%',
    yRatio: 0.82,
    durationSec: 10.2,
    delaySec: -5.9,
    opacityLow: 0.38,
    opacityHigh: 0.55,
    bowShade: 'orchid',
  },
  {
    id: 13,
    expression: 'wonder',
    outfit: 'balletTutu',
    motion: 'zigzag',
    size: 40,
    left: '24%',
    yRatio: 0.88,
    durationSec: 11.8,
    delaySec: -4.1,
    zigX: -42,
    opacityLow: 0.34,
    opacityHigh: 0.5,
    bowShade: 'amethyst',
  },
  {
    id: 14,
    expression: 'wink',
    outfit: 'fairyGown',
    motion: 'balloon',
    size: 44,
    right: '14%',
    yRatio: 0.92,
    durationSec: 10.6,
    delaySec: -6.7,
    driftX: 28,
    opacityLow: 0.36,
    opacityHigh: 0.53,
    bowShade: 'lilac',
  },
  {
    id: 15,
    expression: 'heartEyes',
    outfit: 'knitDaisy',
    motion: 'pendulum',
    size: 42,
    right: '6%',
    yRatio: 0.05,
    durationSec: 5.9,
    delaySec: -0.9,
    opacityLow: 0.38,
    opacityHigh: 0.55,
    bowShade: 'amethyst',
  },
];

const MOTION_CLASS: Record<KittyMotion, string> = {
  balloon: 'animate-kitty-balloon',
  hop: 'animate-kitty-hop',
  peekLeft: 'animate-kitty-peek-left',
  peekRight: 'animate-kitty-peek-right',
  waltz: 'animate-kitty-waltz',
  zigzag: 'animate-kitty-zigzag',
  pendulum: 'animate-kitty-pendulum',
};

function BowGradientId(shade: KittyDollInstance['bowShade']) {
  if (shade === 'amethyst') return 'url(#kittyBowAmethyst)';
  if (shade === 'lilac') return 'url(#kittyBowLilac)';
  return 'url(#kittyBowOrchid)';
}

function KittyFaceExpression({ expression }: { expression: KittyExpression }) {
  switch (expression) {
    case 'wink':
      return (
        <g>
          {/* Left glossy eye */}
          <ellipse cx="42" cy="54" rx="4.2" ry="5" fill="#2e1065" />
          <circle cx="40.6" cy="52" r="1.5" fill="#ffffff" />
          <circle cx="43.5" cy="55.8" r="0.8" fill="#f3e8ff" />
          {/* Right cheerful wink */}
          <path
            d="M71 54.5 Q76.5 48.5 82 54.5"
            stroke="#2e1065"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M81.5 53 L84.5 51.2" stroke="#2e1065" strokeWidth="1.4" strokeLinecap="round" />
          {/* Cute tiny cat smile */}
          <path
            d="M55.5 64 Q58 66.8 60 64 Q62 66.8 64.5 64"
            stroke="#4c1d95"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );

    case 'heartEyes':
      return (
        <g>
          {/* Left heart eye */}
          <path
            d="M42 58.2 C37.2 54.8 36 50.2 38.8 48.4 C40.5 47.4 41.8 48.8 42 50 C42.2 48.8 43.5 47.4 45.2 48.4 C48 50.2 46.8 54.8 42 58.2 Z"
            fill="#a855f7"
            stroke="#581c87"
            strokeWidth="0.9"
          />
          <circle cx="39.5" cy="50.5" r="1.1" fill="#ffffff" />
          {/* Right heart eye */}
          <path
            d="M78 58.2 C73.2 54.8 72 50.2 74.8 48.4 C76.5 47.4 77.8 48.8 78 50 C78.2 48.8 79.5 47.4 81.2 48.4 C84 50.2 82.8 54.8 78 58.2 Z"
            fill="#a855f7"
            stroke="#581c87"
            strokeWidth="0.9"
          />
          <circle cx="75.5" cy="50.5" r="1.1" fill="#ffffff" />
          {/* Open happy smile */}
          <path
            d="M56 63.6 Q60 68.5 64 63.6 Z"
            fill="#f472b6"
            stroke="#4c1d95"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'sleepy':
      return (
        <g>
          {/* Calm sleepy crescent eyes */}
          <path
            d="M37 53 Q42 57.5 47 53"
            stroke="#3b0764"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M73 53 Q78 57.5 83 53"
            stroke="#3b0764"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M37.5 54 L35.5 56" stroke="#3b0764" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M82.5 54 L84.5 56" stroke="#3b0764" strokeWidth="1.2" strokeLinecap="round" />
          {/* Serene mouth */}
          <path
            d="M57.5 64.5 Q60 66.4 62.5 64.5"
            stroke="#4c1d95"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tiny floating dreamy z */}
          <text
            x="96"
            y="24"
            fill="#9333ea"
            fontSize="11"
            fontWeight="700"
            fontFamily="sans-serif"
            opacity="0.85"
          >
            z
          </text>
          <text
            x="104"
            y="15"
            fill="#a855f7"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="sans-serif"
            opacity="0.7"
          >
            z
          </text>
        </g>
      );

    case 'giggle':
      return (
        <g>
          {/* Joyful upward crescent eyes */}
          <path
            d="M36.5 55.5 Q42 49 47.5 55.5"
            stroke="#2e1065"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M72.5 55.5 Q78 49 83.5 55.5"
            stroke="#2e1065"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Open joyful laugh mouth */}
          <path
            d="M55 63.5 Q60 70.5 65 63.5 Z"
            fill="#ec4899"
            stroke="#4c1d95"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Tiny joy sparkle beside cheek */}
          <path
            d="M14 40 L16 35 L18 40 L23 42 L18 44 L16 49 L14 44 L9 42 Z"
            fill="#c084fc"
            opacity="0.85"
          />
        </g>
      );

    case 'kissy':
      return (
        <g>
          {/* Sweet glossy eyes */}
          <ellipse cx="42" cy="54" rx="3.9" ry="4.5" fill="#2e1065" />
          <circle cx="40.6" cy="52.3" r="1.4" fill="#ffffff" />
          <path d="M38 50.5 L35.5 48.8" stroke="#2e1065" strokeWidth="1.2" strokeLinecap="round" />
          <ellipse cx="78" cy="54" rx="3.9" ry="4.5" fill="#2e1065" />
          <circle cx="76.6" cy="52.3" r="1.4" fill="#ffffff" />
          <path d="M82 50.5 L84.5 48.8" stroke="#2e1065" strokeWidth="1.2" strokeLinecap="round" />
          {/* Cute kissy '3' lips */}
          <path
            d="M57.5 63 C60.5 63 60.8 65.2 58.2 65.6 C61 66 60.8 68.2 57.5 68.2"
            stroke="#a21caf"
            strokeWidth="1.7"
            strokeLinecap="round"
            fill="none"
          />
          {/* Floating kiss heart */}
          <path
            d="M14 58 C10 55 9 51 11.5 49.5 C13 48.7 14 50 14 51 C14 50 15 48.7 16.5 49.5 C19 51 18 55 14 58 Z"
            fill="#c084fc"
            opacity="0.9"
          />
        </g>
      );

    case 'wonder':
    default:
      return (
        <g>
          {/* Classic plush wide glossy eyes (matching uploaded picture) */}
          <ellipse cx="42" cy="54" rx="4.5" ry="5.2" fill="#22083d" />
          <circle cx="40.4" cy="52" r="1.7" fill="#ffffff" />
          <circle cx="43.8" cy="56" r="0.85" fill="#e9d5ff" />
          <path d="M38 50 L35.2 48.2" stroke="#22083d" strokeWidth="1.2" strokeLinecap="round" />

          <ellipse cx="78" cy="54" rx="4.5" ry="5.2" fill="#22083d" />
          <circle cx="76.4" cy="52" r="1.7" fill="#ffffff" />
          <circle cx="79.8" cy="56" r="0.85" fill="#e9d5ff" />
          <path d="M82 50 L84.8 48.2" stroke="#22083d" strokeWidth="1.2" strokeLinecap="round" />

          {/* Tiny sweet surprised 'o' / soft smile */}
          <ellipse cx="60" cy="65.2" rx="2.4" ry="2.2" fill="#f472b6" stroke="#4c1d95" strokeWidth="1" />
        </g>
      );
  }
}

function KittyOutfitLayer({ outfit }: { outfit: KittyOutfit }) {
  switch (outfit) {
    case 'balletTutu':
      return (
        <g>
          {/* Ballet slippers & feet */}
          <ellipse cx="48" cy="126" rx="9.5" ry="7.5" fill="#f5ebff" stroke="#9333ea" strokeWidth="1.4" />
          <ellipse cx="72" cy="126" rx="9.5" ry="7.5" fill="#f5ebff" stroke="#9333ea" strokeWidth="1.4" />
          <path d="M41 124 Q48 128 55 124" stroke="#a855f7" strokeWidth="2.2" fill="none" />
          <path d="M65 124 Q72 128 79 124" stroke="#a855f7" strokeWidth="2.2" fill="none" />
          {/* Leotard bodice */}
          <path
            d="M42 78 C46 76 74 76 78 78 L75 98 L45 98 Z"
            fill="url(#kittyOutfitAmethyst)"
            stroke="#6b21a8"
            strokeWidth="1.3"
          />
          {/* Layered sheer lilac tutu skirt */}
          <path
            d="M44 96 C32 98 28 111 36 114 C42 117 48 113 52 116 C57 118 63 118 68 116 C72 113 78 117 84 114 C92 111 88 98 76 96 Z"
            fill="url(#kittyTutuSheer)"
            stroke="#9333ea"
            strokeWidth="1.3"
          />
          <path
            d="M36 105 Q48 111 60 107 Q72 111 84 105"
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="1.3"
            fill="none"
          />
          {/* Waist ribbon bow */}
          <circle cx="60" cy="96" r="3" fill="#e879f9" stroke="#6b21a8" strokeWidth="1" />
          {/* Graceful ballet arms */}
          <ellipse cx="38" cy="89" rx="7" ry="5.5" transform="rotate(-24 38 89)" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.3" />
          <ellipse cx="82" cy="89" rx="7" ry="5.5" transform="rotate(24 82 89)" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.3" />
        </g>
      );

    case 'lavenderOveralls':
      return (
        <g>
          {/* Feet */}
          <ellipse cx="48" cy="126" rx="9.5" ry="7.5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.4" />
          <ellipse cx="72" cy="126" rx="9.5" ry="7.5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.4" />
          {/* Puffed lilac sleeves tee */}
          <ellipse cx="38" cy="87" rx="8.5" ry="6.5" fill="#f3e8ff" stroke="#9333ea" strokeWidth="1.3" />
          <ellipse cx="82" cy="87" rx="8.5" ry="6.5" fill="#f3e8ff" stroke="#9333ea" strokeWidth="1.3" />
          <path d="M43 78 L77 78 L77 92 L43 92 Z" fill="#f3e8ff" stroke="#9333ea" strokeWidth="1.2" />
          {/* Overalls body */}
          <path
            d="M44 82 L76 82 L80 116 C80 119 76 121 72 121 L63 121 L61 112 L59 112 L57 121 L48 121 C44 121 40 119 40 116 Z"
            fill="url(#kittyOutfitOrchid)"
            stroke="#581c87"
            strokeWidth="1.4"
          />
          {/* Straps & gold buttons */}
          <rect x="47" y="77" width="6" height="14" rx="2" fill="#9333ea" />
          <rect x="67" y="77" width="6" height="14" rx="2" fill="#9333ea" />
          <circle cx="50" cy="89" r="2.2" fill="#fbbf24" />
          <circle cx="70" cy="89" r="2.2" fill="#fbbf24" />
          {/* Cute pocket heart */}
          <rect x="52" y="96" width="16" height="12" rx="3" fill="#c084fc" stroke="#581c87" strokeWidth="1" />
          <path
            d="M60 105 C57 102.8 56.5 100 58.2 99 C59.3 98.4 60 99.4 60 100 C60 99.4 60.7 98.4 61.8 99 C63.5 100 63 102.8 60 105 Z"
            fill="#fdf4ff"
          />
          {/* Paws */}
          <ellipse cx="35" cy="94" rx="6" ry="5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.2" />
          <ellipse cx="85" cy="94" rx="6" ry="5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.2" />
        </g>
      );

    case 'plumKimono':
      return (
        <g>
          {/* Traditional socks/feet */}
          <ellipse cx="49" cy="126" rx="9" ry="7" fill="#faf5ff" stroke="#7e22ce" strokeWidth="1.3" />
          <ellipse cx="71" cy="126" rx="9" ry="7" fill="#faf5ff" stroke="#7e22ce" strokeWidth="1.3" />
          {/* Flowing kimono sleeves & robe */}
          <path
            d="M42 78 L28 96 L39 105 L44 96 L40 120 L80 120 L76 96 L81 105 L92 96 L78 78 Z"
            fill="url(#kittyOutfitPlum)"
            stroke="#4c1d95"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Crossed kimono collar */}
          <path d="M46 77 L60 90 L74 77" stroke="#f3e8ff" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M51 77 L60 86 L69 77" stroke="#d8b4fe" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          {/* Tiny sakura floral accents on kimono */}
          <circle cx="48" cy="110" r="2.2" fill="#f5d0fe" opacity="0.85" />
          <circle cx="71" cy="113" r="2" fill="#f5d0fe" opacity="0.85" />
          <circle cx="35" cy="96" r="1.8" fill="#e9d5ff" opacity="0.8" />
          {/* Lilac Obi Sash & Bow */}
          <rect x="43" y="94" width="34" height="9" rx="2" fill="#d8b4fe" stroke="#6b21a8" strokeWidth="1.2" />
          <ellipse cx="60" cy="98.5" rx="4.5" ry="3.5" fill="#f0abfc" stroke="#6b21a8" strokeWidth="1" />
          {/* Cozy tucked paws */}
          <ellipse cx="47" cy="92" rx="6" ry="5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.2" />
          <ellipse cx="73" cy="92" rx="6" ry="5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.2" />
        </g>
      );

    case 'kittyHoodie':
      return (
        <g>
          {/* Feet */}
          <ellipse cx="48" cy="126" rx="9.5" ry="7.5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.4" />
          <ellipse cx="72" cy="126" rx="9.5" ry="7.5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.4" />
          {/* Oversized pastel hoodie dress */}
          <path
            d="M42 78 C36 82 33 98 36 113 C40 119 80 119 84 113 C87 98 84 82 78 78 Z"
            fill="url(#kittyTutuSheer)"
            stroke="#7e22ce"
            strokeWidth="1.4"
          />
          {/* Fluffy white hood collar & drawstrings */}
          <path d="M43 79 Q60 88 77 79" stroke="#ffffff" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <line x1="53" y1="84" x2="52" y2="95" stroke="#a855f7" strokeWidth="1.5" />
          <line x1="67" y1="84" x2="68" y2="95" stroke="#a855f7" strokeWidth="1.5" />
          <circle cx="52" cy="96" r="2.6" fill="#ffffff" stroke="#a855f7" strokeWidth="1" />
          <circle cx="68" cy="96" r="2.6" fill="#ffffff" stroke="#a855f7" strokeWidth="1" />
          {/* Front muff pocket */}
          <path
            d="M48 100 L72 100 L75 111 Q60 114 45 111 Z"
            fill="#c084fc"
            fillOpacity="0.65"
            stroke="#7e22ce"
            strokeWidth="1.1"
          />
          {/* Tucked paws */}
          <ellipse cx="49" cy="105" rx="6" ry="5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.2" />
          <ellipse cx="71" cy="105" rx="6" ry="5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.2" />
        </g>
      );

    case 'fairyGown':
      return (
        <g>
          {/* Sheer fairy wing tips behind shoulders */}
          <ellipse cx="28" cy="84" rx="13" ry="8" transform="rotate(-28 28 84)" fill="#e9d5ff" fillOpacity="0.55" stroke="#c084fc" strokeWidth="1" />
          <ellipse cx="92" cy="84" rx="13" ry="8" transform="rotate(28 92 84)" fill="#e9d5ff" fillOpacity="0.55" stroke="#c084fc" strokeWidth="1" />
          {/* Feet */}
          <ellipse cx="49" cy="126" rx="9" ry="7" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.3" />
          <ellipse cx="71" cy="126" rx="9" ry="7" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.3" />
          {/* Starry ruffled fairy princess gown */}
          <path
            d="M44 78 L76 78 L86 116 Q73 121 60 116 Q47 121 34 116 Z"
            fill="url(#kittyOutfitAmethyst)"
            stroke="#581c87"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M40 98 Q60 104 80 98" stroke="#f5d0fe" strokeWidth="1.5" fill="none" />
          {/* Gold tiny fairy stars on gown */}
          <circle cx="51" cy="108" r="1.6" fill="#fde047" />
          <circle cx="67" cy="104" r="1.8" fill="#fde047" />
          <circle cx="60" cy="112" r="1.4" fill="#ffffff" />
          {/* Paws */}
          <ellipse cx="38" cy="91" rx="6.2" ry="5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.2" />
          <ellipse cx="83" cy="91" rx="6.2" ry="5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.2" />
          {/* Mini star magic wand held in right paw */}
          <line x1="86" y1="90" x2="100" y2="68" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M101 60 L103 65 L108 66 L104 69.5 L105 74.5 L100.5 72 L96 74.5 L97 69.5 L93 66 L98 65 Z"
            fill="#fde047"
            stroke="#9333ea"
            strokeWidth="1"
          />
        </g>
      );

    case 'knitDaisy':
    default:
      return (
        <g>
          {/* Little plush feet */}
          <ellipse cx="48" cy="126" rx="9.5" ry="7.5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.4" />
          <ellipse cx="72" cy="126" rx="9.5" ry="7.5" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.4" />
          {/* Ribbed purple knitted sweater dress (honoring uploaded photo!) */}
          <path
            d="M42 78 C36 86 35 106 37 116 C40 120 80 120 83 116 C85 106 84 86 78 78 Z"
            fill="url(#kittyOutfitAmethyst)"
            stroke="#581c87"
            strokeWidth="1.4"
          />
          {/* Subtle ribbed knit texture lines */}
          <path
            d="M46 84 L44 116 M53 82 L52 117 M60 82 L60 118 M67 82 L68 117 M74 84 L76 116"
            stroke="#e9d5ff"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          {/* Clasped paws holding purple daisy */}
          <ellipse cx="52" cy="91" rx="7" ry="6" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.3" />
          <ellipse cx="68" cy="91" rx="7" ry="6" fill="url(#kittyPlushGrad)" stroke="#9333ea" strokeWidth="1.3" />
          {/* Stem & 8-petal purple daisy */}
          <line x1="60" y1="84" x2="60" y2="105" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" />
          <g transform="translate(60 79)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-6.5"
                rx="3"
                ry="5"
                fill="#c084fc"
                stroke="#6b21a8"
                strokeWidth="0.7"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="3.6" fill="#fbbf24" stroke="#b45309" strokeWidth="0.6" />
          </g>
        </g>
      );
  }
}

function CutePurpleKittySvg({
  expression,
  outfit,
  bowShade,
}: {
  expression: KittyExpression;
  outfit: KittyOutfit;
  bowShade: KittyDollInstance['bowShade'];
}) {
  const bowFill = BowGradientId(bowShade);

  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full select-none drop-shadow-[0_4px_10px_rgba(126,34,206,0.28)]"
    >
      {/* Outfit, Paws, Feet & Props */}
      <KittyOutfitLayer outfit={outfit} />

      {/* Fluffy Kitty Head Silhouette with Ears */}
      <path
        d="M27 39 C24 23 27 16 33 17 C39 18 44 25 46 28 C54 26 66 26 74 28 C76 25 81 18 87 17 C93 16 96 23 93 39 C99 47 100 59 94 68 C87 78 74 82 60 82 C46 82 33 78 26 68 C20 59 21 47 27 39 Z"
        fill="url(#kittyPlushGrad)"
        stroke="#9333ea"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Soft translucent inner pearl highlight */}
      <ellipse cx="49" cy="40" rx="18" ry="8" fill="#ffffff" fillOpacity="0.45" />

      {/* Rosy Blush Cheeks */}
      <ellipse cx="34" cy="61" rx="6.8" ry="4.4" fill="url(#kittyBlushGrad)" />
      <ellipse cx="86" cy="61" rx="6.8" ry="4.4" fill="url(#kittyBlushGrad)" />

      {/* Whiskers (3 curved whiskers each side) */}
      <g stroke="#581c87" strokeWidth="1.5" strokeLinecap="round" opacity="0.85">
        <path d="M23 50 Q14 48 8 46" />
        <path d="M22 56 Q13 56 7 56" />
        <path d="M23 62 Q14 64 9 67" />

        <path d="M97 50 Q106 48 112 46" />
        <path d="M98 56 Q107 56 113 56" />
        <path d="M97 62 Q106 64 111 67" />
      </g>

      {/* Cute Yellow/Gold Button Nose */}
      <ellipse cx="60" cy="59.5" rx="4.2" ry="2.8" fill="#fbbf24" stroke="#b45309" strokeWidth="0.9" />
      <ellipse cx="58.7" cy="58.6" rx="1.3" ry="0.7" fill="#fef3c7" />

      {/* Expression Eyes & Mouth */}
      <KittyFaceExpression expression={expression} />

      {/* Signature Sculpted Purple Ear Bow (matching uploaded doll's placement) */}
      <g transform="translate(83 25) rotate(24)">
        <path
          d="M-3 0 C-15 -10 -18 10 -3 3 Z"
          fill={bowFill}
          stroke="#581c87"
          strokeWidth="1.3"
        />
        <path
          d="M3 0 C15 -10 18 10 3 3 Z"
          fill={bowFill}
          stroke="#581c87"
          strokeWidth="1.3"
        />
        <ellipse cx="-8" cy="-2" rx="3" ry="1.8" fill="#ffffff" fillOpacity="0.35" />
        <ellipse cx="8" cy="-2" rx="3" ry="1.8" fill="#ffffff" fillOpacity="0.35" />
        <circle cx="0" cy="1.5" r="5" fill={bowFill} stroke="#581c87" strokeWidth="1.3" />
      </g>
    </svg>
  );
}

/**
 * Creative, multi-choreography overlay of tiny, almost-translucent purple kawaii kitty dolls
 * featuring diverse facial expressions and outfits across all secondary pages.
 */
export function KawaiiKittyDollsOverlay({ containerHeight = 3200 }: { containerHeight?: number }) {
  const effectiveHeight = Math.max(1200, containerHeight);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[22]"
    >
      {/* Shared SVG gradients for crisp translucent lavender plush rendering */}
      <svg width="1" height="1" className="absolute opacity-0 pointer-events-none" aria-hidden="true">
        <defs>
          <radialGradient id="kittyPlushGrad" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#faf5ff" stopOpacity="0.88" />
            <stop offset="52%" stopColor="#e9d5ff" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#c084fc" stopOpacity="0.76" />
          </radialGradient>

          <radialGradient id="kittyBlushGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f472b6" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#f472b6" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="kittyBowAmethyst" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="55%" stopColor="#9333ea" />
            <stop offset="100%" stopColor="#6b21a8" />
          </linearGradient>

          <linearGradient id="kittyBowLilac" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e9d5ff" />
            <stop offset="55%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>

          <linearGradient id="kittyBowOrchid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0abfc" />
            <stop offset="55%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#7e22ce" />
          </linearGradient>

          <linearGradient id="kittyOutfitAmethyst" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#7e22ce" />
          </linearGradient>

          <linearGradient id="kittyOutfitOrchid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>

          <linearGradient id="kittyOutfitPlum" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9333ea" />
            <stop offset="100%" stopColor="#581c87" />
          </linearGradient>

          <linearGradient id="kittyTutuSheer" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e9d5ff" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#c084fc" stopOpacity="0.78" />
          </linearGradient>
        </defs>
      </svg>

      {KITTY_INSTANCES.map((doll) => {
        const topPx = Math.round(doll.yRatio * effectiveHeight);
        const animStyle = {
          top: `${topPx}px`,
          left: doll.left,
          right: doll.right,
          width: doll.size,
          height: Math.round(doll.size * 1.18),
          '--kitty-dur': `${doll.durationSec}s`,
          '--kitty-delay': `${doll.delaySec}s`,
          '--kitty-opacity-low': doll.opacityLow,
          '--kitty-opacity-high': doll.opacityHigh,
          '--drift-x': `${doll.driftX ?? 28}px`,
          '--hop-x': `${doll.hopX ?? 24}px`,
          '--hop-y': `${doll.hopY ?? -84}px`,
          '--waltz-x': `${doll.waltzX ?? 52}px`,
          '--zig-x': `${doll.zigX ?? 44}px`,
        } as CSSProperties;

        return (
          <div
            key={doll.id}
            style={animStyle}
            className={`absolute will-change-transform ${MOTION_CLASS[doll.motion]}`}
          >
            {doll.motion === 'pendulum' && (
              <div
                className="mx-auto -mt-7 h-7 w-[1.5px] border-l border-dashed border-[#a855f7]/45"
                aria-hidden="true"
              />
            )}
            <CutePurpleKittySvg
              expression={doll.expression}
              outfit={doll.outfit}
              bowShade={doll.bowShade}
            />
          </div>
        );
      })}
    </div>
  );
}
