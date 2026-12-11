import { useState } from 'react';
import { BRAND_LOGO_CONFIG } from '@/src/config/assets';

interface BrandLogoProps {
  compact?: boolean;
  tone?: 'onLight' | 'onDark';
  size?: 'sm' | 'lg';
  className?: string;
}

/**
 * Displays the official GEE PALACE SPA brand logo alongside a standout cute & elegant wordmark.
 */
export function BrandLogo({
  compact = false,
  tone = 'onLight',
  size = 'sm',
  className = '',
}: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  const isDark = tone === 'onDark';
  const wordmarkClasses =
    size === 'lg'
      ? 'text-xl sm:text-2xl tracking-[0.06em]'
      : compact
        ? 'text-lg sm:text-xl tracking-[0.08em]'
        : 'text-xl sm:text-2xl tracking-[0.08em]';

  const spaAccentClasses =
    size === 'lg'
      ? 'font-script text-3xl sm:text-4xl font-normal tracking-normal'
      : compact
        ? 'font-script text-2xl sm:text-[1.7rem] font-normal tracking-normal'
        : 'font-script text-3xl sm:text-4xl font-normal tracking-normal';

  return (
    <span className={`inline-flex items-center gap-3 max-w-full ${size === 'lg' ? 'flex-wrap' : 'whitespace-nowrap shrink-0'} ${className}`}>
      {BRAND_LOGO_CONFIG.logoImageUrl && !imgError ? (
        <span
          className={`inline-flex items-center justify-center overflow-hidden border-2 bg-[#e2c6f7] shadow-sm shrink-0 ${
            isDark ? 'border-[#f5bccb]' : 'border-[#c3abd8]'
          } ${compact ? 'h-10 w-10 rounded-full' : size === 'lg' ? 'h-14 w-14 rounded-2xl' : 'h-14 w-14 rounded-xl'}`}
        >
          <img
            src={BRAND_LOGO_CONFIG.logoImageUrl}
            alt={BRAND_LOGO_CONFIG.alt}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover scale-110"
          />
        </span>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 36 36"
          className={`w-9 h-9 shrink-0 ${isDark ? 'text-[#f5bccb]' : 'text-[#c80d62]'}`}
          fill="none"
        >
          <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.7" />
          <circle cx="18" cy="18" r="13.5" fill="#fcebf0" />
          <path
            d="M21.5 13.5 C19.8 11.8 16.4 11.8 14.5 13.8 C12.5 15.9 12.6 20 14.8 22 C16.9 23.9 20.5 23.5 22 21.2 L22 18.5 L18.2 18.5"
            stroke="#3d1047"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      <span className="inline-flex flex-wrap items-baseline gap-x-1.5 leading-none min-w-0">
        <span
          className={`font-editorial font-bold uppercase whitespace-nowrap ${wordmarkClasses} ${
            isDark ? 'text-white' : 'text-[#3d1047]'
          }`}
        >
          GEE PALACE
        </span>
        <span
          className={`leading-none whitespace-nowrap ${spaAccentClasses} ${
            isDark ? 'text-[#f5bccb]' : 'text-[#c80d62]'
          }`}
        >
          Spa
        </span>
      </span>
    </span>
  );
}
