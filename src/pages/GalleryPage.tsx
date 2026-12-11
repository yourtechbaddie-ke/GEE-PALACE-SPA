import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/src/config/business';
import { PageSeo } from '@/src/components/seo/PageSeo';
import { PageTransition, RevealSection } from '@/src/components/ui/MotionReveal';
import { BubblyWord, HandwrittenWord } from '@/src/components/decor/EditorialDisplayText';
import { PerfumeBubbleField } from '@/src/components/decor/PerfumeElements';
import { PearlCluster } from '@/src/components/decor/GlossyOrnaments';
import { SatinBow } from '@/src/components/decor/BeautyAccessories';
import {
  CuteDaisyFlower,
  CuteHeartButterflyDoodle,
  LilacBlossomCluster,
  SwirlSparkleDoodle,
} from '@/src/components/decor/CuteDoodles';
import { BeautyGallery } from '@/src/components/gallery/BeautyGallery';

export function GalleryPage() {
  return (
    <PageTransition>
      <PageSeo
        title={`Beauty Gallery — ${BUSINESS_CONFIG.officialName}`}
        description={`Explore the complete visual scrapbook and curated beauty looks of ${BUSINESS_CONFIG.officialName} — nails, pedicures, spa care, waxing, lashes, braids, and locks.`}
        path="/gallery"
      />

      {/* Page Header — Rich Azalea & Eggplant Backdrop */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#c80d62] via-[#9e084c] to-[#3d1047] py-14 sm:py-20 border-b-4 border-[#f5bccb] text-white">
        <PerfumeBubbleField density="lush" variant="onDark" />
        <CuteHeartButterflyDoodle className="hidden lg:block absolute top-8 right-14 w-16 h-12 opacity-90 animate-float-slow" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#fcebf0]">
              <span>Visual Scrapbook</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-white">{BUSINESS_CONFIG.officialName}</span>
            </div>
            <div className="hidden sm:flex items-center gap-3">
              <CuteDaisyFlower className="w-8 h-8" petalColor="#FFFFFF" />
              <PearlCluster className="w-14 h-9" />
            </div>
          </div>

          <h1 className="font-editorial text-5xl sm:text-7xl font-semibold text-white max-w-4xl leading-[1.06]">
            The{' '}
            <BubblyWord variant="onDark" className="text-5xl sm:text-7xl">Beauty</BubblyWord>{' '}
            <HandwrittenWord variant="onDark" className="text-6xl sm:text-8xl font-normal">Gallery</HandwrittenWord>
          </h1>

          <SwirlSparkleDoodle className="w-36 h-11 opacity-90" color="#FCEBF0" />

          <p className="text-base text-[#fcebf0] max-w-2xl leading-relaxed">
            Step through our visual collection of signature nails, luxury pedicures, silky waxing, soothing spa
            rituals, braids, locks, and radiant beauty moments. Tap any framed look to inspect it up close.
          </p>
        </div>
      </section>

      {/* Main Gallery Showcase */}
      <section className="relative overflow-hidden bg-[#fdf5f8] py-14 sm:py-20">
        <PerfumeBubbleField density="lush" variant="onLight" />
        <LilacBlossomCluster className="hidden lg:block absolute top-10 right-8 w-20 h-20 opacity-75" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
          <BeautyGallery defaultShowAll />
        </div>
      </section>

      {/* Gallery Booking Invitation */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#3d1047] via-[#4f165c] to-[#c80d62] py-16 sm:py-20 border-t-4 border-[#f5bccb] text-white">
        <PerfumeBubbleField density="lush" variant="onDark" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center">
          <RevealSection className="bg-[#fdf5f8] border-2 border-[#f5bccb] p-8 sm:p-12 shadow-[0_24px_60px_rgba(42,9,50,0.4)] space-y-5">
            <SatinBow className="mx-auto w-14 h-10" />
            <p className="font-script text-4xl text-[#c80d62]">Inspired by a look?</p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3d1047]">
              Reserve Your Session at {BUSINESS_CONFIG.officialName}
            </h2>
            <p className="text-sm sm:text-base text-[#5e2b66] max-w-xl mx-auto leading-relaxed">
              Mention any nail finish, braid style, or spa ritual when submitting your appointment request in{' '}
              {BUSINESS_CONFIG.location.streetAddress}.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-[#3d1047] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#c80d62] hover:text-white transition-colors whitespace-nowrap shrink-0 shadow-xs"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#efe4fa] border border-[#c3abd8] text-[#3d1047] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Services &amp; Prices</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </PageTransition>
  );
}
