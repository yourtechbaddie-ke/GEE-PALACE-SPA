import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Expand, Search, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/src/config/business';
import {
  CATEGORY_METADATA,
  SERVICE_CATEGORIES,
  SPA_SERVICES,
  type ServiceCategory,
  type ServiceCategoryGroup,
} from '@/src/config/services';
import { PageSeo } from '@/src/components/seo/PageSeo';
import { PageTransition, RevealSection } from '@/src/components/ui/MotionReveal';
import { BubblyWord, HandwrittenWord } from '@/src/components/decor/EditorialDisplayText';
import { PearlHairClip } from '@/src/components/decor/BeautyAccessories';
import { PerfumeBubbleField } from '@/src/components/decor/PerfumeElements';
import {
  CuteDaisyFlower,
  CuteHeartButterflyDoodle,
  SwirlSparkleDoodle,
} from '@/src/components/decor/CuteDoodles';
import { ScrapbookFrame } from '@/src/components/decor/ScrapbookFrame';

const GROUP_ORDER: ServiceCategoryGroup[] = [
  'Waxing',
  'Nail Services',
  'Nail Extras',
  'Spa & Care Services',
  'Hair, Lashes & Brows',
];

interface ActiveServicePreview {
  title: string;
  priceDisplay: string;
  imageSrc: string;
  imageAlt: string;
  bookingValue: string;
  tagline?: string;
}

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');
  const [query, setQuery] = useState('');
  const [previewItem, setPreviewItem] = useState<ActiveServicePreview | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewItem]);

  const groupedServices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return GROUP_ORDER.filter((group) => selectedCategory === 'All' || selectedCategory === group)
      .map((group) => {
        const items = SPA_SERVICES.filter((service) => {
          if (service.category !== group) return false;
          if (!normalizedQuery) return true;
          const matchName = service.name.toLowerCase().includes(normalizedQuery);
          const matchSub = service.subOptions?.some((sub) => sub.name.toLowerCase().includes(normalizedQuery));
          return matchName || Boolean(matchSub);
        });
        return { group, meta: CATEGORY_METADATA[group], items };
      })
      .filter((section) => section.items.length > 0);
  }, [selectedCategory, query]);

  return (
    <PageTransition>
      <PageSeo
        title={`Services & Prices — ${BUSINESS_CONFIG.officialName}`}
        description={`Explore the complete GEE PALACE SPA service menu with Kenyan Shilling prices for waxing, nail services, spa massages, scrubs, facials, lashes, brows, and locks.`}
        path="/services"
      />

      {/* Page Header — Rich Azalea & Eggplant Backdrop */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#c80d62] via-[#9e084c] to-[#3d1047] py-14 sm:py-20 border-b-4 border-[#f5bccb] text-white">
        <PerfumeBubbleField density="lush" variant="onDark" />
        <CuteHeartButterflyDoodle className="hidden lg:block absolute top-8 right-14 w-16 h-12 opacity-90 animate-float-slow" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#fcebf0]">
              <span>Official Service Menu</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-white">{BUSINESS_CONFIG.officialName}</span>
            </div>
            <div className="hidden sm:flex items-center gap-3">
              <CuteDaisyFlower className="w-8 h-8" petalColor="#FFFFFF" />
              <PearlHairClip className="w-20 h-9" />
            </div>
          </div>

          <h1 className="font-editorial text-5xl sm:text-7xl font-semibold text-white max-w-4xl leading-[1.06]">
            <BubblyWord variant="onDark" className="text-5xl sm:text-7xl">Curated</BubblyWord>{' '}
            <HandwrittenWord variant="onDark" className="text-6xl sm:text-8xl font-normal">Beauty Rituals</HandwrittenWord>
          </h1>

          <SwirlSparkleDoodle className="w-32 h-10 opacity-90" color="#FCEBF0" />

          <p className="text-base text-[#fcebf0] max-w-2xl leading-relaxed">
            Browse our full service menu and prices in Kenyan Shillings (Ksh.). Every appointment includes relaxing music,
            movie entertainment, and free Wi-Fi. Tap any treatment photo for a closer look or click Book to prefill your
            request.
          </p>

          {/* Search & Category Filter Controls — Lighter-Shade Highlighted Buttons */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
            <div role="tablist" aria-label="Service categories" className="flex flex-wrap gap-2">
              {SERVICE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      active
                        ? 'bg-[#f5bccb] text-[#3d1047] border-white shadow-sm'
                        : 'bg-[#efe4fa]/90 text-[#3d1047] border-[#c3abd8] hover:bg-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#7f4d87] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Filter services by name"
                placeholder="Search treatments..."
                className="w-full bg-[#fdf5f8] border-2 border-[#f5bccb] rounded-full pl-10 pr-4 py-2 text-sm text-[#3d1047] placeholder:text-[#7f4d87] focus:border-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Grouped Menu */}
      <section className="relative overflow-hidden bg-[#fdf5f8] py-14 sm:py-20">
        <PerfumeBubbleField density="lush" variant="onLight" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          {groupedServices.length === 0 ? (
            <div className="bg-white border-2 border-[#f5bccb] p-10 text-center space-y-3">
              <p className="font-editorial text-2xl font-semibold text-[#3d1047]">
                No treatments matched &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="px-5 py-2 rounded-full bg-[#f5bccb] text-xs font-semibold uppercase tracking-[0.14em] text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors cursor-pointer"
              >
                Show All Services
              </button>
            </div>
          ) : (
            groupedServices.map(({ group, meta, items }, sectionIdx) => {
              const isEggplantHighlight = sectionIdx % 2 === 1;
              return (
                <RevealSection
                  key={group}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-2 p-6 sm:p-10 shadow-[0_14px_34px_rgba(61,16,71,0.12)] ${
                    isEggplantHighlight
                      ? 'bg-[#3d1047] border-[#c3abd8] text-white'
                      : 'bg-[#c80d62] border-[#f5bccb] text-white'
                  }`}
                >
                  {/* Category Editorial Column */}
                  <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#fcebf0]">
                        <span>{String(sectionIdx + 1).padStart(2, '0')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{items.length} Treatments</span>
                      </div>
                      <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white">
                        {meta.title}
                      </h2>
                      <p className="text-sm text-[#fcebf0]/95 leading-relaxed">{meta.subtitle}</p>
                    </div>

                    <div className="hidden lg:block pt-2">
                      <ScrapbookFrame
                        src={meta.imageSrc}
                        alt={meta.imageAlt}
                        handwrittenNote={meta.note}
                        aspectClass="aspect-[3/4]"
                        tapeVariant={isEggplantHighlight ? 'lilac' : 'powder'}
                        imagePositionClass={meta.imagePositionClass || 'object-center'}
                      />
                    </div>
                  </div>

                  {/* Rate Card Rows with Individual Treatment Photos */}
                  <div className="lg:col-span-8 bg-white border-2 border-[#f5bccb] divide-y divide-[#fcebf0] text-[#3d1047]">
                    {items.map((service) => {
                      const bookingValue = `${service.name} (${service.priceDisplay})`;
                      return (
                        <div key={service.id} className="p-4 sm:p-6 space-y-4">
                          <div className="flex items-center gap-4 sm:gap-5">
                            {/* Individual Service Example Photo */}
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewItem({
                                  title: service.name,
                                  priceDisplay: service.priceDisplay,
                                  imageSrc: service.imageSrc,
                                  imageAlt: service.imageAlt,
                                  bookingValue,
                                  tagline: service.shortTagline,
                                })
                              }
                              aria-label={`View example photo for ${service.name}`}
                              className="group relative w-20 h-24 sm:w-24 sm:h-28 shrink-0 overflow-hidden bg-[#fcebf0] border border-[#f5bccb] rounded-xs cursor-pointer"
                            >
                              <img
                                src={service.imageSrc}
                                alt={service.imageAlt}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                className={`w-full h-full object-cover ${service.imagePositionClass || 'object-center'} transition-transform duration-500 group-hover:scale-108`}
                              />
                              <span
                                aria-hidden="true"
                                className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full bg-[#fcebf0]/95 border border-[#f5bccb] flex items-center justify-center text-[#3d1047] opacity-90 group-hover:opacity-100 transition-opacity shadow-xs"
                              >
                                <Expand className="w-3 h-3" />
                              </span>
                            </button>

                            {/* Service Info + Price + Lighter-Shade Highlighted Book CTA */}
                            <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="min-w-0">
                                <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#3d1047]">
                                  {service.name}
                                </h3>
                                {service.shortTagline && (
                                  <p className="text-xs text-[#5e2b66] mt-0.5 leading-snug">{service.shortTagline}</p>
                                )}
                              </div>

                              <div className="flex items-center justify-between sm:justify-end gap-3.5 shrink-0">
                                <span className="text-sm sm:text-base font-semibold text-[#c80d62] tabular-nums whitespace-nowrap">
                                  {service.priceDisplay}
                                </span>
                                <Link
                                  to={`/booking?service=${encodeURIComponent(bookingValue)}`}
                                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-[#3d1047] text-[11px] font-semibold tracking-[0.14em] uppercase hover:bg-[#c80d62] hover:text-white transition-colors whitespace-nowrap shrink-0"
                                >
                                  <span>Book</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </Link>
                              </div>
                            </div>
                          </div>

                          {/* Optional Add-on Finishes with Visual Swatches */}
                          {service.subOptions && service.subOptions.length > 0 && (
                            <div className="bg-[#f8f4fc] border border-[#c3abd8] p-4 space-y-2.5">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3d1047]">
                                Tips &amp; Nail Art Finishes
                              </p>
                              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                                {service.subOptions.map((sub) => {
                                  const subBookingValue = `${service.name} + ${sub.name} (${sub.priceDisplay})`;
                                  return (
                                    <li
                                      key={sub.name}
                                      className="flex items-center justify-between gap-2.5 bg-white border border-[#e5cbeb] p-2.5"
                                    >
                                      <div className="flex items-center gap-2.5 min-w-0">
                                        {sub.imageSrc && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setPreviewItem({
                                                title: `${service.name} — ${sub.name}`,
                                                priceDisplay: sub.priceDisplay,
                                                imageSrc: sub.imageSrc!,
                                                imageAlt: sub.imageAlt || sub.name,
                                                bookingValue: subBookingValue,
                                              })
                                            }
                                            aria-label={`View example photo for ${sub.name}`}
                                            className="w-10 h-11 shrink-0 overflow-hidden bg-[#fcebf0] border border-[#f5bccb] rounded-xs cursor-pointer hover:opacity-90"
                                          >
                                            <img
                                              src={sub.imageSrc}
                                              alt={sub.imageAlt || sub.name}
                                              loading="lazy"
                                              referrerPolicy="no-referrer"
                                              className="w-full h-full object-cover"
                                            />
                                          </button>
                                        )}
                                        <span className="text-[#3d1047] font-medium truncate">{sub.name}</span>
                                      </div>

                                      <div className="flex items-center gap-2.5 shrink-0">
                                        <span className="text-xs font-semibold text-[#c80d62] tabular-nums">
                                          {sub.priceDisplay}
                                        </span>
                                        <Link
                                          to={`/booking?service=${encodeURIComponent(subBookingValue)}`}
                                          aria-label={`Book ${service.name} with ${sub.name}`}
                                          className="px-2.5 py-1 rounded-full bg-[#fcebf0] text-[11px] font-semibold uppercase tracking-wider text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors"
                                        >
                                          Book
                                        </Link>
                                      </div>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </RevealSection>
              );
            })
          )}
        </div>
      </section>

      {/* Service Visual Preview Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
          className="fixed inset-0 z-[100] bg-[#2a0932]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white p-4 sm:p-6 border-2 border-[#f5bccb] shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#fcebf0] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#7f4d87]">{BUSINESS_CONFIG.officialName}</p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#3d1047]">
                  {previewItem.title}
                </h3>
                {previewItem.tagline && (
                  <p className="text-xs text-[#5e2b66] mt-0.5">{previewItem.tagline}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close service preview"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#fcebf0] border border-[#f5bccb] text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#fdf5f8] flex items-center justify-center max-h-[62vh] overflow-hidden border border-[#fcebf0]">
              <img
                src={previewItem.imageSrc}
                alt={previewItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <span className="text-lg font-semibold text-[#c80d62] tabular-nums">{previewItem.priceDisplay}</span>
              <Link
                to={`/booking?service=${encodeURIComponent(previewItem.bookingValue)}`}
                onClick={() => setPreviewItem(null)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-[#3d1047] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#c80d62] hover:text-white transition-colors"
              >
                <span>Book This Service</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </PageTransition>
  );
}
