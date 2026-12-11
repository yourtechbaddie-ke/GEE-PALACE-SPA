import { useRef, useState } from 'react';
import { Play } from 'lucide-react';

interface FloralVideoFrameProps {
  src: string;
  posterSrc?: string;
  title: string;
  subtitle?: string;
}

/**
 * Fine-line botanical blossom SVG helper for linear floral frame corners & vines.
 */
function LinearCornerBouquet({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Main curved vine stem */}
      <path
        d="M12 96 C14 58 26 28 58 18 C74 13 92 14 102 18"
        stroke="#C80D62"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M22 86 C28 60 44 42 74 30"
        stroke="#7F4D87"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeDasharray="2 3"
      />

      {/* Five-petal linear flower at corner crest */}
      <g transform="translate(36 34)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0 0 C-7 -10 -6 -20 0 -22 C6 -20 7 -10 0 0 Z"
            fill="#FCEBF0"
            fillOpacity="0.65"
            stroke="#C80D62"
            strokeWidth="1.3"
            strokeLinejoin="round"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#FFFFFF" stroke="#C80D62" strokeWidth="1.3" />
        <circle cx="0" cy="0" r="1.4" fill="#3D1047" />
      </g>

      {/* Side petite tulip bud */}
      <g transform="translate(76 20) rotate(56)">
        <path
          d="M0 10 C-6 2 -6 -8 0 -12 C6 -8 6 2 0 10 Z"
          fill="#EFE4FA"
          fillOpacity="0.7"
          stroke="#C80D62"
          strokeWidth="1.2"
        />
        <path d="M-3 -3 L0 -10 L3 -3" stroke="#3D1047" strokeWidth="1" strokeLinecap="round" />
      </g>

      {/* Lower stem linear flower bud */}
      <g transform="translate(18 68) rotate(-52)">
        <path
          d="M0 9 C-5 2 -5 -7 0 -10 C5 -7 5 2 0 9 Z"
          fill="#FCEBF0"
          fillOpacity="0.7"
          stroke="#C80D62"
          strokeWidth="1.2"
        />
      </g>

      {/* Fine linear botanical leaves */}
      <path
        d="M54 20 C60 11 69 9 72 15 C67 21 59 22 54 20 Z"
        fill="#FFFFFF"
        stroke="#3D1047"
        strokeWidth="1.15"
      />
      <path
        d="M16 50 C7 45 6 36 12 34 C17 39 18 46 16 50 Z"
        fill="#FFFFFF"
        stroke="#3D1047"
        strokeWidth="1.15"
      />
      <path
        d="M58 34 C65 34 72 39 71 44 C64 44 59 39 58 34 Z"
        fill="#FCEBF0"
        fillOpacity="0.8"
        stroke="#C80D62"
        strokeWidth="1.1"
      />

      {/* Tiny sparkle & berry dots */}
      <circle cx="88" cy="14" r="2" fill="#F5BCCB" stroke="#C80D62" strokeWidth="1" />
      <circle cx="14" cy="84" r="2" fill="#F5BCCB" stroke="#C80D62" strokeWidth="1" />
      <path
        d="M90 34 L92 38 L96 40 L92 42 L90 46 L88 42 L84 40 L88 38 Z"
        fill="#F5BCCB"
        stroke="#C80D62"
        strokeWidth="0.9"
      />
    </svg>
  );
}

/**
 * Horizontal fine-line floral vine divider along top & bottom of the video frame.
 */
function LinearFloralVineBar({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none w-full h-7 ${className}`}
    >
      <path
        d="M12 17 C60 10 106 24 160 17 C214 10 260 24 308 17"
        stroke="#C80D62"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Left leaf pair */}
      <path
        d="M66 15 C60 8 52 8 50 13 C55 18 62 18 66 15 Z"
        fill="#FCEBF0"
        stroke="#3D1047"
        strokeWidth="1.1"
      />
      <path
        d="M94 18 C100 25 108 25 110 20 C105 15 98 15 94 18 Z"
        fill="#EFE4FA"
        stroke="#C80D62"
        strokeWidth="1.1"
      />
      {/* Center dainty linear blossom */}
      <g transform="translate(160 17)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path
            key={deg}
            d="M0 0 C-3.5 -5.5 -3 -11 0 -12 C3 -11 3.5 -5.5 0 0 Z"
            fill="#FCEBF0"
            stroke="#C80D62"
            strokeWidth="1.15"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="2.8" fill="#FFFFFF" stroke="#3D1047" strokeWidth="1.1" />
      </g>
      {/* Right leaf pair */}
      <path
        d="M226 15 C220 8 212 8 210 13 C215 18 222 18 226 15 Z"
        fill="#EFE4FA"
        stroke="#C80D62"
        strokeWidth="1.1"
      />
      <path
        d="M254 18 C260 25 268 25 270 20 C265 15 258 15 254 18 Z"
        fill="#FCEBF0"
        stroke="#3D1047"
        strokeWidth="1.1"
      />
      <circle cx="28" cy="16" r="2" fill="#F5BCCB" stroke="#C80D62" strokeWidth="0.9" />
      <circle cx="292" cy="18" r="2" fill="#F5BCCB" stroke="#C80D62" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * Cute floral linear video frame built for the Queen CEO & Brand Story portrait video.
 */
export function FloralVideoFrame({ src, posterSrc, title, subtitle }: FloralVideoFrameProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handlePlayClick = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.play().catch(() => {
      // Browser autoplay restriction handled by native controls
    });
    setHasStarted(true);
  };

  return (
    <div className="relative mx-auto w-full max-w-[380px] p-4 sm:p-5">
      {/* Outer linear double-hairline botanical frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 rounded-[34px] border border-[#c80d62]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[28px] border border-[#3d1047]/30"
      />

      {/* Side vertical linear vine stems */}
      <svg
        aria-hidden="true"
        viewBox="0 0 18 320"
        preserveAspectRatio="none"
        className="pointer-events-none hidden sm:block absolute top-20 bottom-20 left-0.5 w-3.5 h-[calc(100%-10rem)] opacity-85"
      >
        <path
          d="M9 6 C4 68 14 130 9 192 C4 246 13 288 9 314"
          fill="none"
          stroke="#C80D62"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="9" cy="90" r="2.6" fill="#FCEBF0" stroke="#C80D62" strokeWidth="1" />
        <circle cx="9" cy="160" r="3.2" fill="#EFE4FA" stroke="#3D1047" strokeWidth="1" />
        <circle cx="9" cy="232" r="2.6" fill="#FCEBF0" stroke="#C80D62" strokeWidth="1" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 18 320"
        preserveAspectRatio="none"
        className="pointer-events-none hidden sm:block absolute top-20 bottom-20 right-0.5 w-3.5 h-[calc(100%-10rem)] opacity-85"
      >
        <path
          d="M9 6 C14 68 4 130 9 192 C14 246 5 288 9 314"
          fill="none"
          stroke="#C80D62"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="9" cy="90" r="2.6" fill="#FCEBF0" stroke="#C80D62" strokeWidth="1" />
        <circle cx="9" cy="160" r="3.2" fill="#EFE4FA" stroke="#3D1047" strokeWidth="1" />
        <circle cx="9" cy="232" r="2.6" fill="#FCEBF0" stroke="#C80D62" strokeWidth="1" />
      </svg>

      {/* Four linear floral corner bouquets */}
      <LinearCornerBouquet className="absolute -top-2 -left-2 z-20 w-24 h-24" />
      <LinearCornerBouquet className="absolute -top-2 -right-2 z-20 w-24 h-24 -scale-x-100" />
      <LinearCornerBouquet className="absolute -bottom-2 -left-2 z-20 w-24 h-24 -scale-y-100" />
      <LinearCornerBouquet className="absolute -bottom-2 -right-2 z-20 w-24 h-24 -scale-x-100 -scale-y-100" />

      {/* Inner framed white card holding the floral vine crest, video, and signature */}
      <div className="relative z-10 bg-white/95 rounded-[24px] border border-[#f5bccb] p-3.5 sm:p-4 shadow-[0_22px_50px_rgba(61,16,71,0.16)] space-y-3">
        {/* Top linear floral vine & eyebrow */}
        <div className="text-center space-y-1">
          <LinearFloralVineBar />
          <p className="font-script text-2xl sm:text-3xl text-[#c80d62] leading-none">{title}</p>
        </div>

        {/* Portrait Video Viewport */}
        <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[18px] border-2 border-[#f5bccb] bg-[#2a0932]">
          <video
            ref={videoRef}
            src={src}
            poster={posterSrc}
            controls
            playsInline
            preload="metadata"
            onPlay={() => setHasStarted(true)}
            aria-label={title}
            className="w-full h-full object-contain bg-[#2a0932]"
          />

          {!hasStarted && (
            <button
              type="button"
              onClick={handlePlayClick}
              aria-label="Play CEO & Brand Story video"
              className="group absolute inset-0 flex flex-col items-center justify-end pb-14 bg-gradient-to-t from-[#3d1047]/65 via-transparent to-transparent cursor-pointer transition-opacity"
            >
              <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#f5bccb] text-[#3d1047] border border-white text-xs font-semibold tracking-[0.16em] uppercase shadow-[0_10px_28px_rgba(42,9,50,0.45)] group-hover:bg-white group-hover:scale-105 transition-all">
                <Play className="w-3.5 h-3.5 fill-[#c80d62] text-[#c80d62]" aria-hidden="true" />
                <span>Watch Story</span>
              </span>
            </button>
          )}
        </div>

        {/* Bottom linear floral caption */}
        <div className="text-center space-y-1 pt-0.5">
          {subtitle && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3d1047]">
              {subtitle}
            </p>
          )}
          <LinearFloralVineBar className="rotate-180" />
        </div>
      </div>
    </div>
  );
}
