import type { ReactNode } from 'react';
import { SparkleDiamond } from './GlossyOrnaments';

/**
 * Huge puffy bubbly headline accent — crisp Azalea on light backgrounds,
 * luminous white + Eggplant outlined puff on Azalea/Eggplant backgrounds.
 */
export function BubblyWord({
  children,
  className = '',
  variant = 'onLight',
}: {
  children: ReactNode;
  className?: string;
  variant?: 'onLight' | 'onDark';
}) {
  return (
    <span className={`relative inline-block mx-1 ${className}`}>
      <span
        className={`relative z-10 inline-block -rotate-2 ${
          variant === 'onDark' ? 'bubble-puff-on-dark' : 'bubble-puff-hero'
        }`}
      >
        {children}
      </span>
      <SparkleDiamond
        className="hidden sm:block absolute -top-2 -right-4 w-5 h-5 animate-shimmer-pulse"
        color={variant === 'onDark' ? '#FCEBF0' : '#C3ABD8'}
      />
    </span>
  );
}

/**
 * Oversized sweeping handwritten script word with delicate wavy underline flourish.
 */
export function HandwrittenWord({
  children,
  className = '',
  variant = 'onLight',
}: {
  children: ReactNode;
  className?: string;
  variant?: 'onLight' | 'onDark';
}) {
  return (
    <span
      className={`relative inline-block font-script leading-[0.9] px-1 ${
        variant === 'onDark' ? 'text-[#fcebf0]' : 'text-[#c80d62]'
      } ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 18"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1 left-0 w-full h-3 opacity-85"
      >
        <path
          d="M3 12 C34 4 68 15 108 8 C148 2 182 14 217 6"
          fill="none"
          stroke={variant === 'onDark' ? '#C3ABD8' : '#F5BCCB'}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/**
 * Huge, cute, and elegantly written GEE PALACE SPA hero title centerpiece.
 */
export function GeePalaceHeroTitle({ className = '' }: { className?: string }) {
  return (
    <h1 className={`leading-[0.98] ${className}`}>
      <span className="block brand-title-cute text-5xl sm:text-7xl xl:text-[5.25rem] tracking-wide">
        GEE PALACE
      </span>
      <span className="mt-1 inline-flex items-center gap-3 sm:gap-4 flex-wrap">
        <span className="relative inline-block">
          <span className="font-script text-7xl sm:text-8xl xl:text-[6.75rem] text-[#fcebf0] font-normal leading-[0.82] drop-shadow-[0_4px_14px_rgba(42,9,50,0.45)]">
            Spa
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 220 18"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-1 left-0 w-full h-3.5 opacity-95"
          >
            <path
              d="M3 12 C38 4 76 15 112 8 C150 2 186 14 217 6"
              fill="none"
              stroke="#F5BCCB"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f5bccb] text-[#3d1047] font-editorial italic font-semibold text-base sm:text-xl tracking-wide shadow-[0_8px_20px_rgba(42,9,50,0.3)] border border-white/80">
          Confidence Starts Here
        </span>
      </span>
    </h1>
  );
}

/**
 * Feminine scalloped lace ribbon transition between sections.
 */
export function LaceWaveDivider({ fill = '#FFFFFF' }: { fill?: string }) {
  return (
    <div aria-hidden="true" className="w-full overflow-hidden leading-none">
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="w-full h-7 sm:h-10 block">
        <path
          d="M0,24 Q180,48 360,24 T720,24 T1080,24 T1440,24 L1440,48 L0,48 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
