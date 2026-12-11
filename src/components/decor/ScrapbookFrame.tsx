import { useState, type ReactNode } from 'react';
import { Sparkles } from 'lucide-react';

interface ScrapbookFrameProps {
  src: string;
  alt: string;
  caption?: string;
  handwrittenNote?: string;
  aspectClass?: string;
  rotationClass?: string;
  tapeVariant?: 'powder' | 'lilac' | 'snow';
  badgeText?: string;
  imagePositionClass?: string;
  children?: ReactNode;
  onClick?: () => void;
}

const TAPE_STYLES = {
  powder: 'bg-[#f5bccb]/85 border-[#c80d62]/25',
  lilac: 'bg-[#c3abd8]/85 border-[#683b5c]/25',
  snow: 'bg-white/95 border-[#f5bccb]',
};

/**
 * Scrapbook collage frame with pastel washi tape strips, crisp paper mat, and fallback.
 */
export function ScrapbookFrame({
  src,
  alt,
  caption,
  handwrittenNote,
  aspectClass = 'aspect-[4/3]',
  rotationClass = 'rotate-0',
  tapeVariant = 'powder',
  badgeText,
  imagePositionClass = 'object-center',
  children,
  onClick,
}: ScrapbookFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const FrameWrapper = onClick ? 'button' : 'div';

  return (
    <div className={`relative group ${rotationClass} transition-transform duration-300 hover:rotate-0`}>
      {/* Decorative translucent washi tape strips */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-3 left-6 z-20 h-6 w-20 -rotate-6 border shadow-xs backdrop-blur-[1px] ${TAPE_STYLES[tapeVariant]}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2.5 right-6 z-20 h-5 w-16 rotate-6 border shadow-xs backdrop-blur-[1px] ${TAPE_STYLES[tapeVariant]}`}
      />

      <FrameWrapper
        {...(onClick ? { type: 'button', onClick } : {})}
        className={`block w-full text-left bg-white p-3 sm:p-4 pb-5 rounded-sm border border-[#e5cbeb] shadow-[0_14px_34px_rgba(61,16,71,0.14)] transition-all duration-300 ${
          onClick ? 'cursor-pointer hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(195,171,216,0.4)]' : ''
        }`}
      >
        <div className={`relative w-full overflow-hidden bg-[#fdf5f8] ${aspectClass}`}>
          {!imgFailed && src ? (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`w-full h-full object-cover ${imagePositionClass} transition-transform duration-700 ease-out group-hover:scale-105`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-white via-[#fcebf0] to-[#f2ebfa] text-[#5e2b66]">
              <Sparkles className="w-7 h-7 text-[#c80d62] mb-2" aria-hidden="true" />
              <p className="font-editorial text-lg font-semibold text-[#3d1047]">{caption || 'GEE PALACE SPA'}</p>
              <p className="text-xs text-[#7f4d87] mt-1 max-w-[22ch]">{alt}</p>
            </div>
          )}

          {badgeText && (
            <span className="absolute bottom-3 left-3 bg-[#fcebf0]/95 backdrop-blur-xs text-[#3d1047] text-[11px] font-medium tracking-wide px-2.5 py-1 border border-[#f5bccb]">
              {badgeText}
            </span>
          )}
        </div>

        {(caption || handwrittenNote || children) && (
          <div className="pt-3 px-1 flex items-baseline justify-between gap-3">
            <div className="min-w-0">
              {caption && <p className="text-xs sm:text-sm text-[#3d1047] font-medium truncate">{caption}</p>}
              {children}
            </div>
            {handwrittenNote && (
              <span className="font-script text-xl sm:text-2xl text-[#c80d62] shrink-0 leading-none">
                {handwrittenNote}
              </span>
            )}
          </div>
        )}
      </FrameWrapper>
    </div>
  );
}
