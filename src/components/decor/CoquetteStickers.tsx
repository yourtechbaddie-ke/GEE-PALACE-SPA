import { SatinBow } from '@/src/components/decor/BeautyAccessories';

interface PhotoboothStripCardProps {
  frames: Array<{
    src: string;
    alt: string;
    label: string;
    imagePositionClass?: string;
  }>;
  title?: string;
  subtitle?: string;
}

/**
 * Refined scrapbook photobooth strip layout integrated into the luxury editorial grid.
 */
export function ScrapbookPhotoboothCard({
  frames,
  title = 'Palace Moments',
  subtitle = 'curated rituals',
}: PhotoboothStripCardProps) {
  return (
    <div className="relative bg-[#3d1047] border-2 border-[#f5bccb] p-5 sm:p-6 shadow-[0_22px_48px_rgba(42,9,50,0.28)]">
      {/* Subtle integrated ribbon bow accent */}
      <SatinBow className="hidden sm:block absolute -top-5 -right-5 w-16 h-11 rotate-12 z-20" />

      {/* Top scalloped-edge gingham-inspired label & script subtitle */}
      <div className="relative mb-5 flex items-center justify-between gap-4">
        <div className="bg-[#fcebf0] border-2 border-[#f5bccb] rounded-full px-5 py-2 shadow-sm">
          <p className="font-editorial text-lg sm:text-xl font-semibold text-[#3d1047] leading-none">{title}</p>
        </div>
        <span className="font-script text-3xl text-[#f5bccb] leading-none">{subtitle}</span>
      </div>

      {/* Three-frame photobooth strip with subtle translucent washi tape dividers */}
      <div className="relative bg-white p-3 sm:p-4 border border-[#e5cbeb] shadow-inner space-y-3">
        {frames.slice(0, 3).map((frame, index) => (
          <div key={frame.label} className="relative overflow-hidden bg-[#fdf5f8] aspect-[4/3] border border-[#f5bccb]/60">
            <img
              src={frame.src}
              alt={frame.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover ${frame.imagePositionClass || 'object-center'}`}
            />
            <span className="absolute bottom-2 left-2 bg-[#3d1047]/85 backdrop-blur-xs text-[#fcebf0] text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-full">
              0{index + 1} · {frame.label}
            </span>
          </div>
        ))}
        <div className="pt-1 flex items-center justify-between text-xs text-[#5e2b66]">
          <span className="uppercase tracking-[0.18em] text-[10px] font-semibold text-[#3d1047]">GEE PALACE SPA</span>
          <span className="font-script text-2xl text-[#c80d62] leading-none">Confidence Starts Here</span>
        </div>
      </div>
    </div>
  );
}
