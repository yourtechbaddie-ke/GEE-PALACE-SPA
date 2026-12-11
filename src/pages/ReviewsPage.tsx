import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Calendar, CheckCircle2, Loader2, Star } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/src/config/business';
import { SPA_SERVICES } from '@/src/config/services';
import { PageSeo } from '@/src/components/seo/PageSeo';
import { PageTransition, RevealSection } from '@/src/components/ui/MotionReveal';
import { BubblyWord, HandwrittenWord } from '@/src/components/decor/EditorialDisplayText';
import { PearlCluster } from '@/src/components/decor/GlossyOrnaments';
import { PerfumeBubbleField } from '@/src/components/decor/PerfumeElements';
import { CuteDaisyFlower, SwirlSparkleDoodle } from '@/src/components/decor/CuteDoodles';

export interface ClientReview {
  id: string;
  clientName: string;
  serviceVisited: string;
  rating: number;
  quote: string;
  createdAt: string;
}

const LOCAL_STORAGE_KEY = 'gee_palace_spa_reviews_v1';

export function ReviewsPage() {
  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  const [clientName, setClientName] = useState('');
  const [serviceVisited, setServiceVisited] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [quote, setQuote] = useState('');

  const [formErrors, setFormErrors] = useState<{
    clientName?: string;
    serviceVisited?: string;
    quote?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const groupedServices = useMemo(() => {
    const groups = new Map<string, string[]>();
    for (const s of SPA_SERVICES) {
      const existing = groups.get(s.category) ?? [];
      existing.push(s.name);
      groups.set(s.category, existing);
    }
    return Array.from(groups.entries());
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadReviews() {
      try {
        const res = await fetch('/api/reviews');
        if (res.ok) {
          const data = await res.json();
          if (!cancelled && Array.isArray(data.reviews)) {
            setReviews(data.reviews);
            try {
              localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data.reviews));
            } catch {
              // ignore storage quota
            }
            setLoadingReviews(false);
            return;
          }
        }
      } catch {
        // Fallback to localStorage if API unreachable
      }

      if (!cancelled) {
        try {
          const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
          if (cached) {
            const parsed = JSON.parse(cached);
            if (Array.isArray(parsed)) setReviews(parsed);
          }
        } catch {
          // ignore
        }
        setLoadingReviews(false);
      }
    }

    loadReviews();
    return () => {
      cancelled = true;
    };
  }, []);

  const validate = (): boolean => {
    const next: { clientName?: string; serviceVisited?: string; quote?: string } = {};
    if (!clientName.trim() || clientName.trim().length < 2) {
      next.clientName = 'Please enter your name (at least 2 characters).';
    }
    if (!serviceVisited.trim()) {
      next.serviceVisited = 'Please select the service offered to you.';
    }
    if (!quote.trim() || quote.trim().length < 10) {
      next.quote = 'Please share a brief review (at least 10 characters).';
    }
    setFormErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(false);

    if (!validate()) return;
    setSubmitting(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: clientName.trim(),
          serviceVisited: serviceVisited.trim(),
          rating,
          quote: quote.trim(),
        }),
      });

      const payload = await res.json();

      if (!res.ok) {
        setSubmitError(payload.error || 'Could not publish your review right now.');
        setSubmitting(false);
        return;
      }

      const updatedList: ClientReview[] = Array.isArray(payload.reviews)
        ? payload.reviews
        : [payload.review, ...reviews];

      setReviews(updatedList);
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedList));
      } catch {
        // ignore
      }

      setClientName('');
      setServiceVisited('');
      setRating(5);
      setQuote('');
      setFormErrors({});
      setSubmitSuccess(true);
    } catch {
      setSubmitError('Network error while publishing your review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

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
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#3d1047] border-2 border-[#f5bccb] p-7 sm:p-8 space-y-5 shadow-[0_18px_40px_rgba(61,16,71,0.22)] text-white"
            >
              <div className="flex items-center justify-between border-b border-[#f5bccb]/30 pb-4">
                <div>
                  <p className="font-script text-3xl text-[#f5bccb]">Share Your Experience</p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
                    Leave a Review
                  </h2>
                </div>
                <CuteDaisyFlower className="w-9 h-9" petalColor="#F5BCCB" />
              </div>

              {submitError && (
                <div role="alert" className="bg-white border-2 border-[#f5bccb] p-3.5 flex items-start gap-2.5 text-sm text-[#c80d62]">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              {submitSuccess && (
                <div className="bg-[#fcebf0] border border-white p-3.5 flex items-start gap-2.5 text-sm text-[#3d1047]">
                  <CheckCircle2 className="w-5 h-5 text-[#c80d62] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Thank you! Your review has been published directly on this page.</span>
                </div>
              )}

              <div>
                <label htmlFor="reviewName" className="block text-xs font-medium uppercase tracking-[0.12em] text-[#fcebf0] mb-2">
                  Your Name *
                </label>
                <input
                  id="reviewName"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Faith M."
                  className="w-full bg-white border border-[#f5bccb] px-4 py-3 text-sm text-[#3d1047] focus:border-[#f5bccb] focus:outline-none"
                />
                {formErrors.clientName && <p className="text-xs text-[#f5bccb] mt-1">{formErrors.clientName}</p>}
              </div>

              <div>
                <label htmlFor="reviewService" className="block text-xs font-medium uppercase tracking-[0.12em] text-[#fcebf0] mb-2">
                  Service Offered *
                </label>
                <select
                  id="reviewService"
                  required
                  value={serviceVisited}
                  onChange={(e) => setServiceVisited(e.target.value)}
                  className="w-full bg-white border border-[#f5bccb] px-4 py-3 text-sm text-[#3d1047] focus:border-[#f5bccb] focus:outline-none"
                >
                  <option value="">Select the service you received...</option>
                  {groupedServices.map(([category, names]) => (
                    <optgroup key={category} label={category}>
                      {names.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                  <option value="Other GEE PALACE SPA Service">Other GEE PALACE SPA Service</option>
                </select>
                {formErrors.serviceVisited && (
                  <p className="text-xs text-[#f5bccb] mt-1">{formErrors.serviceVisited}</p>
                )}
              </div>

              <div>
                <span className="block text-xs font-medium uppercase tracking-[0.12em] text-[#fcebf0] mb-2">
                  Your Rating *
                </span>
                <div className="flex items-center gap-2" role="radiogroup" aria-label="Star rating">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= rating;
                    return (
                      <button
                        key={star}
                        type="button"
                        role="radio"
                        aria-checked={rating === star}
                        aria-label={`${star} star${star > 1 ? 's' : ''}`}
                        onClick={() => setRating(star)}
                        className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            active ? 'text-[#f5bccb] fill-[#f5bccb]' : 'text-[#c3abd8]/45'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="text-xs text-[#efe4fa] ml-2 tabular-nums">{rating} / 5</span>
                </div>
              </div>

              <div>
                <label htmlFor="reviewQuote" className="block text-xs font-medium uppercase tracking-[0.12em] text-[#fcebf0] mb-2">
                  Your Review *
                </label>
                <textarea
                  id="reviewQuote"
                  rows={4}
                  required
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Tell future guests how your treatment felt..."
                  className="w-full bg-white border border-[#f5bccb] px-4 py-3 text-sm text-[#3d1047] focus:border-[#f5bccb] focus:outline-none"
                />
                {formErrors.quote && <p className="text-xs text-[#f5bccb] mt-1">{formErrors.quote}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 w-full px-7 py-3.5 rounded-full bg-[#f5bccb] text-[#3d1047] border border-white text-xs font-semibold tracking-[0.16em] uppercase hover:bg-white disabled:opacity-60 transition-colors cursor-pointer shadow-[0_10px_22px_rgba(42,9,50,0.3)]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Publishing Review...</span>
                  </>
                ) : (
                  <span>Publish Review</span>
                )}
              </button>
            </form>
          </div>

          {/* Right: Live Published Client Reviews */}
          <div className="lg:col-span-7 space-y-6">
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
                  <RevealSection
                    key={review.id}
                    delay={Math.min(idx * 0.04, 0.2)}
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
                  </RevealSection>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
