import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Star } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/src/config/business';
import { PageSeo } from '@/src/components/seo/PageSeo';
import { PageTransition } from '@/src/components/ui/MotionReveal';
import { BubblyWord, HandwrittenWord } from '@/src/components/decor/EditorialDisplayText';
import { PearlCluster } from '@/src/components/decor/GlossyOrnaments';
import { PerfumeBubbleField } from '@/src/components/decor/PerfumeElements';
import { CuteDaisyFlower, SwirlSparkleDoodle } from '@/src/components/decor/CuteDoodles';
import { ReviewSubmitForm } from '@/src/components/reviews/ReviewSubmitForm';
import {
  loadMergedReviews,
  REVIEWS_UPDATED_EVENT,
  subscribeToReviews,
  type ClientReview,
} from '@/src/utils/reviewsStore';

export type { ClientReview };

export function ReviewsPage() {
  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const reviewsSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      const merged = await loadMergedReviews();
      if (!cancelled) {
        setReviews(merged);
        setLoadingReviews(false);
      }
    }

    init();

    const unsubscribe = subscribeToReviews((updated) => {
      if (!cancelled) {
        setReviews(updated);
        setLoadingReviews(false);
      }
    });

    const handleSync = (event: Event) => {
      const custom = event as CustomEvent<ClientReview[]>;
      if (Array.isArray(custom.detail)) {
        setReviews(custom.detail);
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
        title={`Reviews — ${BUSINESS_CONFIG.officialName}`}
        description={`Read client reviews and share your own experience after a service at ${BUSINESS_CONFIG.officialName}.`}
        path="/reviews"
      />

      {/* Hero Header — Rich Azalea & Eggplant Backdrop */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#c80d62] via-[#9e084c] to-[#3d1047] py-14 sm:py-20 border-b-4 border-[#f5bccb] text-white">
        <PerfumeBubbleField density="lush" variant="onDark" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#fcebf0]">
              <span>Client Reviews</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-white">{BUSINESS_CONFIG.officialName}</span>
            </div>
            <div className="hidden sm:flex items-center gap-3">
              <CuteDaisyFlower className="w-8 h-8" petalColor="#FFFFFF" />
              <PearlCluster className="w-14 h-9" />
            </div>
          </div>

          <h1 className="font-editorial text-5xl sm:text-7xl font-semibold text-white leading-[1.06]">
            <BubblyWord variant="onDark" className="text-5xl sm:text-7xl">Glowing</BubblyWord>{' '}
            <HandwrittenWord variant="onDark" className="text-6xl sm:text-8xl font-normal">Reviews</HandwrittenWord>
          </h1>

          <SwirlSparkleDoodle className="w-36 h-11 opacity-90" color="#FCEBF0" />

          <p className="text-base text-[#fcebf0] max-w-2xl leading-relaxed">
            Visited {BUSINESS_CONFIG.officialName} recently? Leave your honest feedback below after your treatment — your
            review appears directly on this page as soon as you submit it.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#fdf5f8] py-14 sm:py-20">
        <PerfumeBubbleField density="lush" variant="onLight" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Leave a Review Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 relative">
            <ReviewSubmitForm
              enableGboard
              onPublished={(_newReview, updatedList) => {
                setReviews(updatedList);
                setLoadingReviews(false);
                reviewsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              }}
            />
          </div>

          {/* Right: Live Published Client Reviews */}
          <div ref={reviewsSectionRef} className="lg:col-span-7 space-y-6">
            <div className="flex items-baseline justify-between border-b border-[#e5cbeb] pb-4">
              <h2 className="font-editorial text-3xl font-semibold text-[#3d1047]">
                Guest Reviews ({reviews.length})
              </h2>
              <Link
                to="/booking"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#fcebf0] border border-[#f5bccb] text-xs font-semibold uppercase tracking-[0.14em] text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Book a Visit</span>
              </Link>
            </div>

            {loadingReviews ? (
              <div className="bg-white border border-[#f5bccb] p-10 text-center text-sm text-[#5e2b66]">
                Loading reviews...
              </div>
            ) : reviews.length === 0 ? (
              <div className="bg-white border-2 border-[#c3abd8] p-10 text-center space-y-3 shadow-xs">
                <p className="font-script text-4xl text-[#c80d62]">Be our first review</p>
                <h3 className="font-editorial text-2xl font-semibold text-[#3d1047]">
                  No Client Reviews Published Yet
                </h3>
                <p className="text-sm text-[#5e2b66] max-w-md mx-auto">
                  Only real feedback submitted by guests appears here. Use the form on the left after your visit to
                  share your thoughts!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {reviews.map((review, idx) => (
                  <motion.article
                    key={review.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.15) }}
                    className={`border-2 p-7 space-y-4 bg-white shadow-xs ${
                      idx % 2 === 0 ? 'border-[#f5bccb]' : 'border-[#c3abd8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-1 text-[#c80d62]" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-[#c3abd8]'}`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-[#7f4d87] tabular-nums">
                        {new Date(review.createdAt).toLocaleDateString('en-KE', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>

                    <blockquote className="font-editorial text-2xl text-[#3d1047] leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>

                    <div className="pt-3 border-t border-[#e5cbeb] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5e2b66]">
                      <span className="font-semibold text-[#3d1047]">{review.clientName}</span>
                      <span>Service: {review.serviceVisited}</span>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
