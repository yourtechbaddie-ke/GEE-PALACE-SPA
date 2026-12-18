import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Calendar, Sparkles, Star } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/src/config/business';
import { MEDIA_ASSETS, VIDEO_ASSETS } from '@/src/config/assets';
import { SPA_SERVICES } from '@/src/config/services';
import { FaqSection } from '@/src/components/faq/FaqSection';
import { ReviewSubmitForm } from '@/src/components/reviews/ReviewSubmitForm';
import {
  loadMergedReviews,
  REVIEWS_UPDATED_EVENT,
  subscribeToReviews,
  type ClientReview,
} from '@/src/utils/reviewsStore';
import { PageSeo } from '@/src/components/seo/PageSeo';
import { PageTransition, RevealSection } from '@/src/components/ui/MotionReveal';
import { PerfumeBubbleField, PerfumeFlaconIllustration } from '@/src/components/decor/PerfumeElements';
import { ClawClipIllustration, PearlHairClip, SatinBow } from '@/src/components/decor/BeautyAccessories';
import { GlossyHeart, PearlCluster, SparkleDiamond } from '@/src/components/decor/GlossyOrnaments';
import { BubblyWord, HandwrittenWord, LaceWaveDivider } from '@/src/components/decor/EditorialDisplayText';
import { BotanicalBlossom, FallingBlossomsOverlay } from '@/src/components/decor/FloralAccents';
import { FloralVideoFrame } from '@/src/components/decor/FloralVideoFrame';
import { ScrapbookPhotoboothCard } from '@/src/components/decor/CoquetteStickers';
import {
  CuteDaisyFlower,
  CuteHeartButterflyDoodle,
  FloralCornerGarland,
  LilacBlossomCluster,
  SwirlSparkleDoodle,
  WavyUnderlineDoodle,
} from '@/src/components/decor/CuteDoodles';
import { ScrapbookFrame } from '@/src/components/decor/ScrapbookFrame';

const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: 'Unhurried Boutique Atmosphere',
    summary:
      'Step away from noisy salons into a serene sanctuary in Tani Park, Katani — designed around calm rituals, warm candlelight, and personal comfort.',
    note: 'pure calm',
  },
  {
    index: '02',
    title: 'Head-to-Toe Beauty Under One Roof',
    summary:
      'From gentle honey waxing, gel & builder nail artistry, and luxury pedicures to hotstone massages, facials, lashes, and sisterlocks.',
    note: 'luxury ritual',
  },
  {
    index: '03',
    title: 'Music, Movies & Free Wi-Fi',
    summary:
      'Relax to soothing music or enjoy movie entertainment while connected with complimentary free Wi-Fi throughout your beauty and spa session.',
    note: 'pure comfort',
  },
];

export function HomePage() {
  const featuredServices = SPA_SERVICES.filter((s) => s.featuredOnHome).slice(0, 3);
  const [recentReviews, setRecentReviews] = useState<ClientReview[]>([]);
  const [showHomeReviewForm, setShowHomeReviewForm] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const [pageHeight, setPageHeight] = useState(4200);

  useEffect(() => {
    const node = pageRef.current;
    if (!node) return;
    const updateHeight = () => {
      if (node.scrollHeight > 0) {
        setPageHeight(node.scrollHeight);
      }
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      const merged = await loadMergedReviews();
      if (!cancelled) {
        setRecentReviews(merged.slice(0, 6));
      }
    }
    init();

    const unsubscribe = subscribeToReviews((updated) => {
      if (!cancelled) {
        setRecentReviews(updated.slice(0, 6));
      }
    });

    const handleSync = (event: Event) => {
      const custom = event as CustomEvent<ClientReview[]>;
      if (Array.isArray(custom.detail)) {
        setRecentReviews(custom.detail.slice(0, 6));
      }
    };
    window.addEventListener(REVIEWS_UPDATED_EVENT, handleSync);

    return () => {
      cancelled = true;
      unsubscribe();
      window.removeEventListener(REVIEWS_UPDATED_EVENT, handleSync);
    };
  }, []);

  return (
    <PageTransition>
      <PageSeo
        title={`${BUSINESS_CONFIG.officialName} — ${BUSINESS_CONFIG.tagline}`}
        description={`Welcome to ${BUSINESS_CONFIG.officialName} — ${BUSINESS_CONFIG.tagline}. Experience a boutique beauty and spa sanctuary in ${BUSINESS_CONFIG.location.streetAddress}, explore signature services, and request an appointment.`}
        path="/"
      />

      <div ref={pageRef} className="relative overflow-x-clip">
        {/* Continuous full-page autonomous cascade of the client's 4 uploaded floral photos */}
        <FallingBlossomsOverlay containerHeight={pageHeight} />

        {/* =================================================================
            SECTION 1: CINEMATIC HERO (Azalea + Eggplant Luxury Canvas + Huge Cute Brand Title)
            ================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#c80d62] via-[#9e084c] to-[#3d1047] pt-10 pb-16 sm:pt-14 sm:pb-24 text-white">
        {VIDEO_ASSETS.heroLoop.isConfigured && VIDEO_ASSETS.heroLoop.src ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={VIDEO_ASSETS.heroLoop.posterSrc}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20"
          >
            <source src={VIDEO_ASSETS.heroLoop.src} type="video/mp4" />
          </video>
        ) : null}

        {/* Ambient floating perfume bubbles */}
        <PerfumeBubbleField density="lush" variant="onDark" />
        <LilacBlossomCluster className="hidden lg:block absolute top-10 left-6 w-24 h-24 opacity-85 animate-float-slow" />
        <CuteDaisyFlower
          className="hidden lg:block absolute bottom-12 right-10 w-16 h-16 opacity-90 animate-float-gentle"
          petalColor="#FFFFFF"
        />
        <CuteDaisyFlower
          className="hidden md:block absolute top-28 left-[46%] w-11 h-11 opacity-90 animate-float-gentle"
          petalColor="#F5BCCB"
        />
        <CuteHeartButterflyDoodle className="hidden lg:block absolute bottom-20 left-[44%] w-16 h-12 opacity-90" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Hero Editorial Copy */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap items-center gap-3 text-xs tracking-[0.22em] uppercase text-[#fcebf0]"
              >
                <span>Luxury Beauty &amp; Wellness Sanctuary</span>
                <span aria-hidden="true">·</span>
                <span>{BUSINESS_CONFIG.location.streetAddress}</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2"
              >
                <div className="relative inline-block">
                  <h1 className="leading-[0.98]">
                    <span className="block brand-title-cute text-5xl sm:text-7xl xl:text-[5.5rem]">
                      GEE PALACE
                    </span>
                    <span className="mt-1 inline-flex items-center gap-3 sm:gap-5 flex-wrap">
                      <span className="relative inline-block">
                        <span className="font-script text-7xl sm:text-8xl xl:text-[7rem] text-[#fcebf0] font-normal leading-[0.82] drop-shadow-[0_4px_14px_rgba(42,9,50,0.45)]">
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
                      <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#f5bccb] text-[#3d1047] font-editorial italic font-semibold text-base sm:text-xl tracking-wide shadow-[0_8px_20px_rgba(42,9,50,0.35)] border border-white/80">
                        {BUSINESS_CONFIG.tagline}
                      </span>
                    </span>
                  </h1>
                </div>
              </motion.div>

              <SwirlSparkleDoodle className="w-36 h-12 -mt-1 opacity-95" color="#FCEBF0" />

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="text-base sm:text-lg text-[#fcebf0] max-w-xl leading-relaxed"
              >
                Step inside {BUSINESS_CONFIG.officialName} — a luminous boutique beauty destination crafted for
                thoughtful self-care and unhurried rituals designed to make every visit feel unforgettable.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#f5bccb] text-[#3d1047] border border-white text-xs font-semibold tracking-[0.16em] uppercase shadow-[0_14px_30px_rgba(42,9,50,0.35)] hover:bg-white hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#efe4fa] border border-[#c3abd8] text-[#3d1047] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-white hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 shadow-[0_10px_24px_rgba(42,9,50,0.25)]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </motion.div>

              <div className="pt-4 flex items-center gap-4 text-xs text-[#efe4fa]">
                <PearlCluster className="w-11 h-7 shrink-0" />
                <span className="leading-snug">
                  Signature Beauty &amp; Wellness Sanctuary · {BUSINESS_CONFIG.location.streetAddress}
                </span>
              </div>
            </div>

            {/* Hero Visual Collage (Perfume Bottle + Scrapbook Photo + Bow + Cute Flowers) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-md">
                <SatinBow className="absolute -top-6 -left-6 z-30 w-20 h-14 -rotate-12 animate-float-gentle" />
                <GlossyHeart className="absolute -top-4 right-2 z-30 w-10 h-10 rotate-12 animate-float-slow" />

                <ScrapbookFrame
                  src={MEDIA_ASSETS.heroEditorialGirl.src}
                  alt={MEDIA_ASSETS.heroEditorialGirl.alt}
                  caption={MEDIA_ASSETS.heroEditorialGirl.caption}
                  handwrittenNote={MEDIA_ASSETS.heroEditorialGirl.handwrittenNote}
                  aspectClass="aspect-[3/4]"
                  rotationClass="rotate-1"
                  tapeVariant="powder"
                  imagePositionClass={MEDIA_ASSETS.heroEditorialGirl.imagePositionClass}
                />

                <div className="hidden sm:block absolute -bottom-8 -left-14 z-30 w-32">
                  <PerfumeFlaconIllustration />
                </div>

                <SparkleDiamond
                  className="absolute bottom-6 -right-3 z-30 w-7 h-7 animate-shimmer-pulse"
                  color="#f5bccb"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <LaceWaveDivider fill="#fcebf0" />

      {/* =================================================================
          SECTION 2: CEO & BRAND STORY (Cute Floral Linear Video Frame + Story)
          ================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fcebf0] via-[#fdf5f8] to-[#efe4fa] py-16 sm:py-24 border-b border-[#f5bccb]">
        <PerfumeBubbleField density="standard" variant="onLight" />
        <BotanicalBlossom className="hidden lg:block absolute top-10 left-8 w-20 h-20 opacity-85 animate-float-slow" />
        <CuteDaisyFlower
          className="hidden lg:block absolute bottom-12 right-10 w-14 h-14 opacity-85 animate-float-gentle"
          petalColor="#F5BCCB"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center bg-white/85 backdrop-blur-xs border-2 border-[#f5bccb] p-6 sm:p-12 shadow-[0_20px_46px_rgba(61,16,71,0.1)]">
            {/* Editorial CEO & Brand Story Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#c80d62] font-semibold">
                <span>CEO &amp; Brand Story</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#7f4d87]">Tani Park, Katani</span>
              </div>

              <div className="space-y-2">
                <h2 className="font-editorial text-4xl sm:text-5xl xl:text-6xl font-semibold text-[#3d1047] leading-[1.08]">
                  <BubblyWord variant="onLight" className="text-4xl sm:text-5xl xl:text-6xl">
                    Meet the Queen CEO
                  </BubblyWord>{' '}
                  <span className="block mt-1 font-script text-5xl sm:text-6xl text-[#c80d62] font-normal">
                    Gizzel Zilpa &amp; Our Story
                  </span>
                </h2>
                <WavyUnderlineDoodle className="w-48 h-4 mt-1 opacity-90" />
              </div>

              <p className="text-base sm:text-lg text-[#5e2b66] leading-relaxed">
                Before the doors of <strong className="font-semibold text-[#c80d62]">{BUSINESS_CONFIG.officialName}</strong>{' '}
                ever opened, weeks of passion, thoughtful planning, and hands-on dedication came together — from
                building every vanity station and cozy treatment corner to crafting a sanctuary made just for you.
              </p>

              <p className="text-base text-[#5e2b66] leading-relaxed">
                Located at <strong className="font-semibold text-[#3d1047]">Tani Park Building</strong> (opposite
                Katani Lounge, 1st Floor, Shop No. 4 along Katani Road), our palace brings manicures, pedicures,
                massages, waxing, lashes, piercings, and tattoos under one warm roof — every service delivered with
                luxury, love, and care.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="bg-[#fdf5f8] border border-[#f5bccb] px-4 py-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#7f4d87]">Founder &amp; CEO</p>
                  <p className="font-editorial text-lg font-semibold text-[#3d1047]">Gizzel Zilpa</p>
                </div>
                <div className="bg-[#f8f4fc] border border-[#c3abd8] px-4 py-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#7f4d87]">Find Us At</p>
                  <p className="font-editorial text-lg font-semibold text-[#3d1047]">Tani Park, Shop 4</p>
                </div>
                <div className="bg-[#fdf5f8] border border-[#f5bccb] px-4 py-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#7f4d87]">Our Promise</p>
                  <p className="font-editorial text-lg font-semibold text-[#c80d62]">Luxury &amp; Care</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-xs font-semibold tracking-[0.16em] uppercase text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors shadow-xs"
                >
                  <span>Visit &amp; Book</span>
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#efe4fa] border border-[#c3abd8] text-xs font-semibold tracking-[0.16em] uppercase text-[#3d1047] hover:bg-[#3d1047] hover:text-white transition-colors"
                >
                  <span>Full Brand Story</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Portrait CEO Video inside Cute Floral Linear Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <FloralVideoFrame
                src={VIDEO_ASSETS.ceoBrandStory.src}
                posterSrc={VIDEO_ASSETS.ceoBrandStory.posterSrc}
                title="Queen CEO & Brand Story"
                subtitle="Gizzel Zilpa · GEE PALACE SPA"
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: BRAND INTRODUCTION (Highlighted Light Canvas + Azalea & Eggplant Type)
          ================================================================= */}
      <section className="bg-[#fdf5f8] py-16 sm:py-24 relative overflow-hidden">
        <FloralCornerGarland className="hidden lg:block absolute top-6 right-6 w-28 h-28 opacity-85" />
        <PerfumeBubbleField density="standard" variant="onLight" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-14">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start bg-white border border-[#f5bccb] p-7 sm:p-12 shadow-[0_18px_40px_rgba(61,16,71,0.08)] relative">
            <PearlHairClip className="hidden sm:block absolute -bottom-5 right-8 z-20 w-24 h-11 rotate-6 drop-shadow-sm" />

            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#7f4d87]">
                <span>01</span>
                <span aria-hidden="true">·</span>
                <span>The Sanctuary Philosophy</span>
              </div>

              <div>
                <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#3d1047] leading-tight">
                  A serene destination curated for{' '}
                  <span className="italic font-normal text-[#c80d62]">every ritual of care</span>
                </h2>
                <WavyUnderlineDoodle className="w-44 h-4 mt-2 opacity-85" />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-base text-[#5e2b66] leading-relaxed">
                At <strong className="font-semibold text-[#c80d62]">{BUSINESS_CONFIG.officialName}</strong>, beauty
                care is treated as a quiet celebration rather than a rushed errand. Every detail — from pearl-trimmed
                accents and delicate florals to tranquil treatment spaces — is designed around warmth, comfort, and
                radiant confidence.
              </p>

              <p className="text-base text-[#5e2b66] leading-relaxed">
                Whether you are preparing for a milestone celebration or carving out an hour simply to feel cherished,
                our sanctuary welcomes you into a gentler pace of luxury.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#fcebf0] border border-[#f5bccb] text-xs font-semibold tracking-[0.16em] uppercase text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors"
                >
                  <span>Read Our Brand Story</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <span className="font-script text-3xl text-[#c80d62]">yours in glow</span>
              </div>
            </div>
          </RevealSection>

          {/* Scrapbook Photobooth Strip Collage Feature */}
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#f8f4fc] border-2 border-[#c3abd8] p-6 sm:p-10 shadow-xs relative">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fcebf0] border border-[#f5bccb] text-xs font-semibold tracking-[0.16em] uppercase text-[#3d1047]">
                <span>Palace Scrapbook Strip</span>
              </div>
              <h3 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3d1047] leading-tight">
                Collected Beauty Moments &amp;{' '}
                <span className="font-script text-5xl sm:text-6xl text-[#c80d62] font-normal">Signature Glow</span>
              </h3>
              <p className="text-base text-[#5e2b66] leading-relaxed">
                From bridal mornings and luminous gel sets to signature pedicures and velvet spa rituals, every visit
                at {BUSINESS_CONFIG.officialName} pairs attentive pampering with curated music, movie entertainment, and
                free Wi-Fi.
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-medium text-[#3d1047]">
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#f5bccb]">Curated Music</span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#f5bccb]">Movie Entertainment</span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#f5bccb]">Free Wi-Fi</span>
              </div>
              <div className="pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-xs font-semibold tracking-[0.16em] uppercase text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors"
                >
                  <span>Browse Treatments</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 max-w-md mx-auto w-full">
              <ScrapbookPhotoboothCard
                frames={[
                  {
                    src: MEDIA_ASSETS.heroShowcase.src,
                    alt: MEDIA_ASSETS.heroShowcase.alt,
                    label: 'Bridal Glow',
                    imagePositionClass: MEDIA_ASSETS.heroShowcase.imagePositionClass,
                  },
                  {
                    src: MEDIA_ASSETS.nailsBuilderFloral.src,
                    alt: MEDIA_ASSETS.nailsBuilderFloral.alt,
                    label: 'Builder Gel',
                    imagePositionClass: MEDIA_ASSETS.nailsBuilderFloral.imagePositionClass,
                  },
                  {
                    src: MEDIA_ASSETS.spaHotstoneBlack.src,
                    alt: MEDIA_ASSETS.spaHotstoneBlack.alt,
                    label: 'Hotstone Calm',
                    imagePositionClass: MEDIA_ASSETS.spaHotstoneBlack.imagePositionClass,
                  },
                ]}
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: FEATURED SERVICES (Deep Eggplant Purple Background + Light Highlighted Cards & Buttons)
          ================================================================= */}
      <section className="bg-gradient-to-b from-[#3d1047] to-[#4f165c] py-16 sm:py-24 border-y-4 border-[#c80d62] relative overflow-hidden text-white">
        <ClawClipIllustration className="hidden lg:block absolute top-14 right-12 w-16 h-14 opacity-80 rotate-12" />
        <CuteDaisyFlower
          className="hidden lg:block absolute bottom-12 left-8 w-14 h-14 opacity-85"
          petalColor="#F5BCCB"
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#f5bccb]">
                <span>02</span>
                <span aria-hidden="true">·</span>
                <span>Curated Service Menu</span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-6xl font-semibold text-white leading-[1.08]">
                Signature{' '}
                <BubblyWord variant="onDark" className="text-4xl sm:text-6xl">Rituals</BubblyWord>{' '}
                &amp;{' '}
                <HandwrittenWord variant="onDark" className="text-5xl sm:text-7xl font-normal">Treatments</HandwrittenWord>
              </h2>
              <p className="text-sm sm:text-base text-[#efe4fa]">
                Explore highlights from our official {BUSINESS_CONFIG.officialName} menu. Selecting any treatment
                carries your choice straight into the appointment request form.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#efe4fa] border border-[#c3abd8] text-xs font-semibold tracking-[0.16em] uppercase text-[#3d1047] hover:bg-white transition-colors whitespace-nowrap shrink-0 self-start md:self-auto shadow-[0_8px_20px_rgba(42,9,50,0.3)]"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </RevealSection>

          <div className="space-y-12">
            {featuredServices.map((service, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <RevealSection
                  key={service.id}
                  delay={idx * 0.06}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#fdf5f8] border-2 border-[#f5bccb] p-6 sm:p-8 shadow-[0_18px_40px_rgba(42,9,50,0.35)] relative text-[#3d1047]"
                >
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[4/5] overflow-hidden bg-[#fcebf0] border border-[#f5bccb] group">
                      <img
                        src={service.imageSrc}
                        alt={service.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${service.imagePositionClass || 'object-center'} transition-transform duration-700 group-hover:scale-105`}
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-7 space-y-4 ${reversed ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#7f4d87]">
                      <span>{service.category}</span>
                      {service.durationDisplay && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{service.durationDisplay}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#c80d62] tabular-nums">{service.priceDisplay}</span>
                    </div>

                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#3d1047]">
                      {service.name}
                    </h3>

                    {service.description && (
                      <p className="text-sm sm:text-base text-[#5e2b66] leading-relaxed max-w-xl">
                        {service.description}
                      </p>
                    )}

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <Link
                        to={`/booking?service=${encodeURIComponent(`${service.name} (${service.priceDisplay})`)}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-[#3d1047] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#c80d62] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Book This Service</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      {service.shortTagline && (
                        <span className="text-xs text-[#7f4d87]">{service.shortTagline}</span>
                      )}
                    </div>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: DEDICATED BEAUTY GALLERY PREVIEW (Full Experience on /gallery)
          ================================================================= */}
      <section className="bg-white py-16 sm:py-24 relative overflow-hidden">
        <LilacBlossomCluster className="hidden lg:block absolute top-10 left-8 w-20 h-20 opacity-75" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#7f4d87]">
                <span>03</span>
                <span aria-hidden="true">·</span>
                <span>Visual Scrapbook</span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#3d1047]">
                The Beauty Gallery
              </h2>
              <p className="text-sm sm:text-base text-[#5e2b66]">
                A curated glimpse of our signature finishes. Visit our dedicated Gallery page to filter all beauty
                looks across nails, spa rituals, waxing, lashes, and locks.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-xs font-semibold tracking-[0.16em] uppercase text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors whitespace-nowrap shrink-0 self-start md:self-auto shadow-xs"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
            {[
              MEDIA_ASSETS.nailsBuilderFloral,
              MEDIA_ASSETS.spaHotstoneBlack,
              MEDIA_ASSETS.pedicureRoses,
              MEDIA_ASSETS.braidingUpdo,
            ].map((item, idx) => (
              <div key={item.id} className={idx % 2 === 1 ? 'lg:mt-5' : ''}>
                <Link to="/gallery" className="block">
                  <ScrapbookFrame
                    src={item.src}
                    alt={item.alt}
                    caption={item.caption}
                    handwrittenNote={item.handwrittenNote}
                    aspectClass="aspect-[3/4]"
                    rotationClass={idx % 2 === 0 ? 'lg:-rotate-1' : 'lg:rotate-1'}
                    tapeVariant={idx % 2 === 0 ? 'powder' : 'lilac'}
                    imagePositionClass={item.imagePositionClass || 'object-center'}
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5: WHY CHOOSE US (Prominent Azalea Background + Light Highlight Cards)
          ================================================================= */}
      <section className="bg-gradient-to-br from-[#c80d62] via-[#b50b58] to-[#9e084c] py-16 sm:py-24 border-y-4 border-[#3d1047] relative text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <RevealSection className="max-w-2xl space-y-3 mb-12">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#fcebf0]">
              <span>04</span>
              <span aria-hidden="true">·</span>
              <span>Why {BUSINESS_CONFIG.officialName}</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-6xl font-semibold text-white leading-[1.08]">
              Designed Around{' '}
              <HandwrittenWord variant="onDark" className="text-5xl sm:text-7xl font-normal">
                Comfort &amp; Care
              </HandwrittenWord>
            </h2>
            <p className="text-sm sm:text-base text-[#fcebf0]">
              Thoughtful spaces, clear Kenyan Shilling pricing, and unhurried treatments crafted to leave you glowing.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WHY_CHOOSE_PILLARS.map((pillar, i) => (
              <RevealSection
                key={pillar.index}
                delay={i * 0.08}
                className="bg-[#fdf5f8] border-2 border-[#f5bccb] p-7 flex flex-col justify-between space-y-6 shadow-[0_14px_34px_rgba(42,9,50,0.28)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-2xl font-bold text-[#c80d62] tabular-nums">{pillar.index}</span>
                    {i === 0 ? (
                      <CuteDaisyFlower className="w-7 h-7" petalColor="#F5BCCB" />
                    ) : i === 1 ? (
                      <CuteDaisyFlower className="w-7 h-7" petalColor="#C3ABD8" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-[#c80d62]" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#3d1047]">{pillar.title}</h3>
                  <p className="text-sm text-[#5e2b66] leading-relaxed">{pillar.summary}</p>
                </div>
                <span className="font-script text-2xl text-[#c80d62]">{pillar.note}</span>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 6: LIVE CLIENT REVIEWS (Lighter Highlight Surface + Eggplant Feature Banner)
          ================================================================= */}
      <section className="bg-[#f8f4fc] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#7f4d87]">
                <span>05</span>
                <span aria-hidden="true">·</span>
                <span>Guest Reflections</span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#3d1047] leading-[1.08]">
                Glowing{' '}
                <HandwrittenWord className="text-5xl sm:text-7xl font-normal">Reviews</HandwrittenWord>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setShowHomeReviewForm((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3d1047] border border-[#3d1047] text-xs font-semibold tracking-[0.16em] uppercase text-white hover:bg-[#c80d62] hover:border-[#c80d62] transition-colors cursor-pointer"
              >
                <span>{showHomeReviewForm ? 'Close Review Form' : 'Write a Review'}</span>
              </button>
              <Link
                to="/reviews"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#fcebf0] border border-[#f5bccb] text-xs font-semibold tracking-[0.16em] uppercase text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors"
              >
                <span>All Reviews</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealSection>

          {showHomeReviewForm && (
            <div className="max-w-2xl">
              <ReviewSubmitForm
                onPublished={(_newReview, updatedList) => {
                  setRecentReviews(updatedList.slice(0, 6));
                }}
              />
            </div>
          )}

          {recentReviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentReviews.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.16) }}
                  className="bg-white border border-[#f5bccb] p-7 flex flex-col justify-between space-y-6 shadow-xs"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1 text-[#c80d62]" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < item.rating ? 'fill-current' : 'text-[#c3abd8]'}`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="font-editorial text-xl text-[#3d1047] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                  <div className="pt-4 border-t border-[#e5cbeb] text-xs text-[#5e2b66] space-y-0.5">
                    <p className="font-semibold text-[#3d1047]">{item.clientName}</p>
                    <p>Service: {item.serviceVisited}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <RevealSection className="bg-[#3d1047] border-2 border-[#c3abd8] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 text-white shadow-[0_18px_40px_rgba(61,16,71,0.2)]">
              <div className="space-y-2 max-w-xl">
                <p className="font-script text-4xl text-[#f5bccb]">Share your visit</p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
                  Visited {BUSINESS_CONFIG.officialName} Recently?
                </h3>
                <p className="text-sm text-[#efe4fa] leading-relaxed">
                  Only authentic client reviews submitted by guests appear here. Be the first to share your thoughts
                  after your treatment — every review publishes directly to our Reviews section.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowHomeReviewForm(true)}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#f5bccb] border border-white text-[#3d1047] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-white transition-colors whitespace-nowrap cursor-pointer shadow-[0_12px_24px_rgba(42,9,50,0.3)]"
                >
                  <span>Leave a Review</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </RevealSection>
          )}
        </div>
      </section>

      {/* =================================================================
          SECTION 6B: FREQUENTLY ASKED QUESTIONS (Treatments, Policies & Hours)
          ================================================================= */}
      <FaqSection id="faq" sectionNumber="06" />

      {/* =================================================================
          SECTION 7: BOOKING INVITATION (Eggplant + Azalea Luxury Backdrop & Lighter Highlight Card)
          ================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#3d1047] via-[#4f165c] to-[#c80d62] py-20 sm:py-28 border-t-4 border-[#f5bccb]">
        <PerfumeBubbleField density="lush" variant="onDark" />
        <CuteDaisyFlower
          className="hidden md:block absolute top-12 left-10 w-16 h-16 opacity-90 animate-float-slow"
          petalColor="#FFFFFF"
        />
        <LilacBlossomCluster className="hidden md:block absolute bottom-10 right-10 w-24 h-24 opacity-90 animate-float-gentle" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center">
          <RevealSection className="bg-[#fdf5f8] border-2 border-[#f5bccb] p-8 sm:p-14 shadow-[0_24px_60px_rgba(42,9,50,0.4)] relative">
            <FloralCornerGarland className="hidden sm:block absolute top-2 left-2 w-24 h-24 opacity-85" />
            <CuteHeartButterflyDoodle className="hidden sm:block absolute top-6 right-8 w-14 h-12 opacity-90" />

            <SatinBow className="mx-auto w-16 h-11 mb-4" />
            <p className="font-script text-3xl sm:text-4xl text-[#c80d62]">Your chair is waiting</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#3d1047] mt-2">
              Ready for Your Next Visit to{' '}
              <span className="text-[#c80d62]">{BUSINESS_CONFIG.officialName}</span>?
            </h2>
            <p className="text-sm sm:text-base text-[#5e2b66] max-w-xl mx-auto mt-4 leading-relaxed">
              Submit your preferred date, time, and treatment online. Every request prepares an instant WhatsApp summary
              and email notification so our team can confirm your slot.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-[#3d1047] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#c80d62] hover:text-white transition-colors whitespace-nowrap shrink-0 shadow-[0_12px_26px_rgba(61,16,71,0.18)]"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#efe4fa] border border-[#c3abd8] text-[#3d1047] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
      </div>
    </PageTransition>
  );
}
