import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/src/config/business';
import { MEDIA_ASSETS } from '@/src/config/assets';
import { PageSeo } from '@/src/components/seo/PageSeo';
import { PageTransition, RevealSection } from '@/src/components/ui/MotionReveal';
import { ScrapbookFrame } from '@/src/components/decor/ScrapbookFrame';
import { HeirloomComb, SatinBow } from '@/src/components/decor/BeautyAccessories';
import { BubblyWord, HandwrittenWord } from '@/src/components/decor/EditorialDisplayText';
import { BotanicalBlossom } from '@/src/components/decor/FloralAccents';
import { PerfumeBubbleField } from '@/src/components/decor/PerfumeElements';
import {
  CuteDaisyFlower,
  CuteHeartButterflyDoodle,
  LilacBlossomCluster,
  SwirlSparkleDoodle,
} from '@/src/components/decor/CuteDoodles';

export function AboutPage() {
  return (
    <PageTransition>
      <PageSeo
        title={`About — ${BUSINESS_CONFIG.officialName}`}
        description={`Discover the beauty philosophy, sanctuary ethos, and guest experience at ${BUSINESS_CONFIG.officialName}.`}
        path="/about"
      />

      {/* Editorial Hero — Rich Azalea & Eggplant Backdrop */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#c80d62] via-[#9e084c] to-[#3d1047] py-16 sm:py-24 border-b-4 border-[#f5bccb] text-white">
        <PerfumeBubbleField density="lush" variant="onDark" />
        <CuteHeartButterflyDoodle className="hidden lg:block absolute top-10 right-14 w-16 h-12 opacity-90 animate-float-slow" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#fcebf0]">
                <span>About</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-white">{BUSINESS_CONFIG.officialName}</span>
              </div>

              <h1 className="font-editorial text-5xl sm:text-6xl font-semibold text-white leading-[1.06]">
                Where{' '}
                <BubblyWord variant="onDark" className="text-5xl sm:text-7xl">timeless</BubblyWord>{' '}
                <HandwrittenWord variant="onDark" className="text-6xl sm:text-8xl font-normal">beauty</HandwrittenWord>{' '}
                meets quiet confidence.
              </h1>

              <SwirlSparkleDoodle className="w-32 h-11 opacity-90" color="#FCEBF0" />

              <p className="text-base sm:text-lg text-[#fcebf0] leading-relaxed max-w-2xl">
                {BUSINESS_CONFIG.officialName} was envisioned as a warm, feminine sanctuary where beauty appointments feel
                less like chores and more like cherished moments of restoration.
              </p>

              <p className="font-script text-3xl text-[#f5bccb]">crafted with intention</p>
            </div>

            <div className="lg:col-span-5 relative">
              <SatinBow className="hidden sm:block absolute -top-6 -right-4 z-20 w-18 h-12 rotate-12" />
              <CuteDaisyFlower
                className="hidden sm:block absolute -bottom-6 -left-6 z-20 w-12 h-12"
                petalColor="#FFFFFF"
              />
              <ScrapbookFrame
                src={MEDIA_ASSETS.glamDuo.src}
                alt={MEDIA_ASSETS.glamDuo.alt}
                caption={MEDIA_ASSETS.glamDuo.caption}
                handwrittenNote={MEDIA_ASSETS.glamDuo.handwrittenNote}
                aspectClass="aspect-[3/4]"
                rotationClass="rotate-1"
                tapeVariant="powder"
                imagePositionClass={MEDIA_ASSETS.glamDuo.imagePositionClass}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story, Mission & Vision */}
      <section className="relative overflow-hidden bg-[#fdf5f8] py-16 sm:py-24">
        <PerfumeBubbleField density="lush" variant="onLight" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start bg-white border border-[#f5bccb] p-8 sm:p-10 shadow-xs relative">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-xs tracking-[0.2em] uppercase text-[#c80d62] font-semibold">Brand Story</span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3d1047]">
                Our Story &amp; Beauty Philosophy
              </h2>
              <LilacBlossomCluster className="w-16 h-16 opacity-85 pt-2" />
            </div>

            <div className="lg:col-span-8 space-y-5 text-base text-[#5e2b66] leading-relaxed">
              <p>
                Every visit to {BUSINESS_CONFIG.officialName} in {BUSINESS_CONFIG.location.streetAddress} is centered on
                three quiet promises: serene surroundings, attentive care, and refined aesthetic detail. Rather than
                rushing guests through a busy floor, our goal is to create a restorative space you look forward to
                returning to.
              </p>
              <p>
                Whether you come in for luminous gel and builder nails, a luxury pedicure, gentle honey waxing, warm
                hotstone relaxation, or neatly tailored sisterlocks and braids, each session is unhurried and crafted
                around your comfort.
              </p>
            </div>
          </RevealSection>

          <RevealSection className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#c80d62] border-2 border-[#f5bccb] p-8 space-y-3 text-white shadow-[0_14px_30px_rgba(61,16,71,0.16)]">
              <BotanicalBlossom className="w-11 h-11" />
              <h3 className="font-editorial text-2xl font-semibold text-white">Mission</h3>
              <p className="text-sm sm:text-base text-[#fcebf0] leading-relaxed">
                To deliver attentive, confidence-building beauty and spa rituals in a clean, serene boutique space where
                every guest feels valued and radiant.
              </p>
            </div>

            <div className="bg-[#3d1047] border-2 border-[#c3abd8] p-8 space-y-3 text-white shadow-[0_14px_30px_rgba(61,16,71,0.2)]">
              <HeirloomComb className="w-16 h-9" />
              <h3 className="font-editorial text-2xl font-semibold text-[#f5bccb]">Vision</h3>
              <p className="text-sm sm:text-base text-[#efe4fa] leading-relaxed">
                To be {BUSINESS_CONFIG.location.streetAddress}&apos;s most cherished sanctuary for elevated self-care —
                uniting refined nail artistry, skincare, hair care, and soothing spa wellness.
              </p>
            </div>
          </RevealSection>

          {/* Guest Experience Collage */}
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-[#c3abd8] p-8 sm:p-10 shadow-xs relative">
            <div className="lg:col-span-6">
              <ScrapbookFrame
                src={MEDIA_ASSETS.spaTherapist.src}
                alt={MEDIA_ASSETS.spaTherapist.alt}
                caption={MEDIA_ASSETS.spaTherapist.caption}
                handwrittenNote={MEDIA_ASSETS.spaTherapist.handwrittenNote}
                aspectClass="aspect-[4/5]"
                rotationClass="-rotate-1"
                tapeVariant="lilac"
                imagePositionClass={MEDIA_ASSETS.spaTherapist.imagePositionClass}
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs tracking-[0.2em] uppercase text-[#c80d62] font-semibold">The Guest Experience</span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3d1047]">
                Thoughtful Details From Arrival to Goodbye
              </h2>
              <p className="text-base text-[#5e2b66] leading-relaxed">
                From the moment you request your appointment to the quiet finishing touches at the end of your treatment,{' '}
                {BUSINESS_CONFIG.officialName} prioritizes warmth, cleanliness, and calm elegance — complete with relaxing
                music, movie entertainment, and complimentary free Wi-Fi for your comfort.
              </p>

              <div className="pt-2">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-[#3d1047] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#c80d62] hover:text-white transition-colors whitespace-nowrap shrink-0 shadow-xs"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </PageTransition>
  );
}
