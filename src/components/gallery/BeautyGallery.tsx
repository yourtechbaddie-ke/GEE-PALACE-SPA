import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryFilterCategory,
  type MediaAsset,
} from '@/src/config/assets';
import { BUSINESS_CONFIG } from '@/src/config/business';
import { ScrapbookFrame } from '@/src/components/decor/ScrapbookFrame';

const TAPE_SEQUENCE: Array<'powder' | 'lilac' | 'snow'> = ['powder', 'lilac', 'snow', 'powder'];
const GALLERY_TABS: Array<'All Looks' | GalleryFilterCategory> = [
  'All Looks',
  'Nails & Pedi',
  'Spa & Waxing',
  'Braids & Locks',
  'Glam & Glow',
];

const INITIAL_VISIBLE_COUNT = 12;

export function BeautyGallery({ defaultShowAll = false }: { defaultShowAll?: boolean }) {
  const [selectedTab, setSelectedTab] = useState<'All Looks' | GalleryFilterCategory>('All Looks');
  const [showAll, setShowAll] = useState(defaultShowAll);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedTab === 'All Looks') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.galleryGroup === selectedTab);
  }, [selectedTab]);

  const displayedItems = useMemo(() => {
    if (selectedTab !== 'All Looks' || showAll) return filteredItems;
    return filteredItems.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredItems, selectedTab, showAll]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % filteredItems.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filteredItems.length]);

  const activeItem: MediaAsset | null =
    activeIndex !== null && filteredItems[activeIndex] ? filteredItems[activeIndex] : null;

  return (
    <div>
      {/* Category Tabs */}
      <div role="tablist" aria-label="Filter gallery looks" className="flex flex-wrap gap-2 mb-10">
        {GALLERY_TABS.map((tab) => {
          const active = selectedTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedTab(tab);
                setActiveIndex(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                active
                  ? 'bg-[#c80d62] text-white border-[#f5bccb] shadow-xs'
                  : 'bg-[#f8f4fc] text-[#3d1047] border-[#c3abd8] hover:bg-[#fcebf0] hover:border-[#f5bccb]'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Curated scrapbook portrait grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
        {displayedItems.map((item, idx) => {
          const rotationClass = idx % 2 === 0 ? 'lg:-rotate-1' : 'lg:rotate-1';
          const verticalOffsetClass = idx % 2 === 1 ? 'lg:mt-5' : '';
          return (
            <div key={item.id} className={verticalOffsetClass}>
              <ScrapbookFrame
                src={item.src}
                alt={item.alt}
                caption={item.caption}
                handwrittenNote={item.handwrittenNote}
                aspectClass="aspect-[3/4]"
                rotationClass={rotationClass}
                tapeVariant={TAPE_SEQUENCE[idx % TAPE_SEQUENCE.length]}
                imagePositionClass={item.imagePositionClass || 'object-center'}
                onClick={() => setActiveIndex(idx)}
              />
            </div>
          );
        })}
      </div>

      {selectedTab === 'All Looks' && filteredItems.length > INITIAL_VISIBLE_COUNT && (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-xs font-semibold tracking-[0.16em] uppercase text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors cursor-pointer shadow-xs"
          >
            {showAll
              ? 'Show Fewer Looks'
              : `Explore All ${filteredItems.length} Beauty Looks`}
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-[100] bg-[#2a0932]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white p-3 sm:p-5 border-2 border-[#f5bccb] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#fcebf0]">
              <div>
                <p className="font-editorial text-xl font-semibold text-[#3d1047]">{activeItem.caption}</p>
                <p className="text-xs text-[#7f4d87]">
                  {activeIndex + 1} / {filteredItems.length} · {BUSINESS_CONFIG.officialName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close gallery viewer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#fcebf0] border border-[#f5bccb] text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative mt-4 bg-[#fdf5f8] flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + filteredItems.length) % filteredItems.length)
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#3d1047] bg-[#f8f4fc] border border-[#c3abd8] hover:bg-[#fcebf0] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              {activeItem.handwrittenNote && (
                <span className="font-script text-2xl text-[#c80d62]">{activeItem.handwrittenNote}</span>
              )}
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % filteredItems.length)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#3d1047] bg-[#f8f4fc] border border-[#c3abd8] hover:bg-[#fcebf0] transition-colors cursor-pointer"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
