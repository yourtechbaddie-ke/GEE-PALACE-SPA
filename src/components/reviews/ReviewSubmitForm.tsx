import { useId, useMemo, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Star } from 'lucide-react';
import { SPA_SERVICES } from '@/src/config/services';
import { CuteDaisyFlower } from '@/src/components/decor/CuteDoodles';
import { REVIEW_BOUNDS, submitClientReview, type ClientReview } from '@/src/utils/reviewsStore';

interface ReviewSubmitFormProps {
  onPublished: (review: ClientReview, updatedList: ClientReview[]) => void;
  title?: string;
  subtitle?: string;
}

export function ReviewSubmitForm({
  onPublished,
  title = 'Leave a Review',
  subtitle = 'Share Your Experience',
}: ReviewSubmitFormProps) {
  const baseId = useId();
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

  const validate = (): boolean => {
    const next: { clientName?: string; serviceVisited?: string; quote?: string } = {};
    const trimmedName = clientName.trim();
    const trimmedService = serviceVisited.trim();
    const trimmedQuote = quote.trim();

    if (trimmedName.length < REVIEW_BOUNDS.clientNameMin || trimmedName.length > REVIEW_BOUNDS.clientNameMax) {
      next.clientName = `Please enter your name (${REVIEW_BOUNDS.clientNameMin} to ${REVIEW_BOUNDS.clientNameMax} characters).`;
    }
    if (
      trimmedService.length < REVIEW_BOUNDS.serviceVisitedMin ||
      trimmedService.length > REVIEW_BOUNDS.serviceVisitedMax
    ) {
      next.serviceVisited = 'Please select the service offered to you.';
    }
    if (trimmedQuote.length < REVIEW_BOUNDS.quoteMin || trimmedQuote.length > REVIEW_BOUNDS.quoteMax) {
      next.quote = `Please share a brief note (${REVIEW_BOUNDS.quoteMin} to ${REVIEW_BOUNDS.quoteMax} characters).`;
    }
    setFormErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);
    setSubmitSuccess(false);

    if (!validate()) return;
    setSubmitting(true);

    try {
      const result = await submitClientReview({
        clientName: clientName.trim(),
        serviceVisited: serviceVisited.trim(),
        rating,
        quote: quote.trim(),
      });

      if (!result.ok) {
        setSubmitError(result.error);
        return;
      }

      setClientName('');
      setServiceVisited('');
      setRating(5);
      setQuote('');
      setFormErrors({});
      setSubmitSuccess(true);
      onPublished(result.review, result.reviews);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#3d1047] border-2 border-[#f5bccb] p-7 sm:p-8 space-y-5 shadow-[0_18px_40px_rgba(61,16,71,0.22)] text-white"
    >
      <div className="flex items-center justify-between border-b border-[#f5bccb]/30 pb-4">
        <div>
          <p className="font-script text-3xl text-[#f5bccb]">{subtitle}</p>
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">{title}</h3>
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
          <span>Thank you! Your review is now displayed in the reviews section.</span>
        </div>
      )}

      <div>
        <label
          htmlFor={`${baseId}-name`}
          className="block text-xs font-medium uppercase tracking-[0.12em] text-[#fcebf0] mb-2"
        >
          Your Name *
        </label>
        <input
          id={`${baseId}-name`}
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
        <label
          htmlFor={`${baseId}-service`}
          className="block text-xs font-medium uppercase tracking-[0.12em] text-[#fcebf0] mb-2"
        >
          Service Offered *
        </label>
        <select
          id={`${baseId}-service`}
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
        <label
          htmlFor={`${baseId}-quote`}
          className="block text-xs font-medium uppercase tracking-[0.12em] text-[#fcebf0] mb-2"
        >
          Your Review / Note *
        </label>
        <textarea
          id={`${baseId}-quote`}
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
  );
}
