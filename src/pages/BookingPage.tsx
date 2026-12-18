import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Copy, ExternalLink, Info, Loader2, MessageCircle, RotateCcw } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppBookingUrl } from '@/src/config/business';
import { MEDIA_ASSETS } from '@/src/config/assets';
import { SPA_SERVICES } from '@/src/config/services';
import { PageSeo } from '@/src/components/seo/PageSeo';
import { FaqSection } from '@/src/components/faq/FaqSection';
import { PageTransition } from '@/src/components/ui/MotionReveal';
import { BubblyWord, HandwrittenWord } from '@/src/components/decor/EditorialDisplayText';
import { SatinBow } from '@/src/components/decor/BeautyAccessories';
import { ScrapbookFrame } from '@/src/components/decor/ScrapbookFrame';
import { GlossyHeart } from '@/src/components/decor/GlossyOrnaments';
import { PerfumeBubbleField } from '@/src/components/decor/PerfumeElements';
import {
  CuteDaisyFlower,
  LilacBlossomCluster,
  SwirlSparkleDoodle,
} from '@/src/components/decor/CuteDoodles';

interface BookingFormData {
  fullName: string;
  phone: string;
  email: string;
  selectedService: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

interface BookingResponseState {
  bookingRef: string;
  whatsappMessage: string;
  whatsappUrl: string;
  emailSent: boolean;
  customerConfirmationSent: boolean;
  serverNotice: string;
  submitted: BookingFormData;
}

const TIME_SLOTS = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
  '08:00 PM',
  '09:00 PM',
];

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidCalendarIsoDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const parsed = new Date(Date.UTC(y, m - 1, d));
  return (
    parsed.getUTCFullYear() === y &&
    parsed.getUTCMonth() === m - 1 &&
    parsed.getUTCDate() === d
  );
}

function isMondayIsoDate(dateStr: string): boolean {
  if (!isValidCalendarIsoDate(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() === 1;
}

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const groupedOptions = useMemo(() => {
    const groups = new Map<string, string[]>();
    for (const s of SPA_SERVICES) {
      const label = `${s.name} (${s.priceDisplay})`;
      const existing = groups.get(s.category) ?? [];
      existing.push(label);
      if (s.subOptions) {
        for (const sub of s.subOptions) {
          existing.push(`${s.name} + ${sub.name} (${sub.priceDisplay})`);
        }
      }
      groups.set(s.category, existing);
    }
    return Array.from(groups.entries());
  }, []);

  const allLabels = useMemo(() => groupedOptions.flatMap(([, items]) => items), [groupedOptions]);
  const hasCustomPreselect = Boolean(preselectedService && !allLabels.includes(preselectedService));

  const [form, setForm] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    email: '',
    selectedService: preselectedService || allLabels[0] || '',
    preferredDate: '',
    preferredTime: '',
    notes: '',
  });

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, selectedService: preselectedService }));
    }
  }, [preselectedService]);

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fallbackWhatsappUrl, setFallbackWhatsappUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const [lastSubmittedKey, setLastSubmittedKey] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingResponseState | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const selectedServicePreview = useMemo(() => {
    const val = form.selectedService.trim();
    for (const s of SPA_SERVICES) {
      if (`${s.name} (${s.priceDisplay})` === val) {
        return {
          src: s.imageSrc,
          alt: s.imageAlt,
          caption: `${s.name} · ${s.priceDisplay}`,
          imagePositionClass: s.imagePositionClass,
        };
      }
      if (s.subOptions) {
        for (const sub of s.subOptions) {
          if (`${s.name} + ${sub.name} (${sub.priceDisplay})` === val) {
            return {
              src: sub.imageSrc || s.imageSrc,
              alt: sub.imageAlt || s.imageAlt,
              caption: `${s.name} + ${sub.name} · ${sub.priceDisplay}`,
              imagePositionClass: s.imagePositionClass,
            };
          }
        }
      }
    }
    return {
      src: MEDIA_ASSETS.heroShowcase.src,
      alt: MEDIA_ASSETS.heroShowcase.alt,
      caption: MEDIA_ASSETS.heroShowcase.caption,
      imagePositionClass: MEDIA_ASSETS.heroShowcase.imagePositionClass,
    };
  }, [form.selectedService]);

  const todayIso = getTodayIsoDate();

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormData, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const phoneTrimmed = form.phone.trim();
    const cleanedDigits = phoneTrimmed.replace(/[^\d]/g, '');
    if (
      !phoneTrimmed ||
      !/^[+\d\s().-]+$/.test(phoneTrimmed) ||
      cleanedDigits.length < 7 ||
      cleanedDigits.length > 15
    ) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number (7 to 15 digits).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.selectedService.trim()) {
      nextErrors.selectedService = 'Please choose a service.';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select your preferred appointment date.';
    } else if (!isValidCalendarIsoDate(form.preferredDate)) {
      nextErrors.preferredDate = 'Please enter a valid calendar date.';
    } else if (form.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Appointment date cannot be in the past.';
    } else if (isMondayIsoDate(form.preferredDate)) {
      nextErrors.preferredDate = `${BUSINESS_CONFIG.officialName} is closed on Mondays. Please choose a day from Tuesday to Sunday.`;
    }

    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Please choose a preferred appointment time.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildFormattedMessage = (data: BookingFormData, bookingRef?: string): string => {
    const lines = [
      `${BUSINESS_CONFIG.officialName} — APPOINTMENT REQUEST`,
      ...(bookingRef ? [`Booking reference: ${bookingRef}`] : []),
      'Status: Pending confirmation',
      '',
      `Customer name: ${data.fullName.trim()}`,
      `Phone number: ${data.phone.trim()}`,
      `Email: ${data.email.trim()}`,
      `Selected service: ${data.selectedService.trim()}`,
      `Preferred date: ${data.preferredDate}`,
      `Preferred time: ${data.preferredTime}`,
      `Additional notes: ${data.notes.trim() || 'None'}`,
    ];
    return lines.join('\n');
  };

  const submitBookingRequest = async () => {
    if (submittingRef.current || isSubmitting) return;

    setSubmitError(null);
    setFallbackWhatsappUrl(null);

    if (!validate()) return;

    const submissionKey = JSON.stringify(form);
    if (lastSubmittedKey === submissionKey) {
      setSubmitError('This appointment request has already been submitted. Adjust a detail to submit a new request.');
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          submissionId: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        }),
      });

      let payload: Record<string, unknown> = {};
      try {
        payload = await res.json();
      } catch {
        payload = {};
      }

      if (!res.ok || !payload.emailSent) {
        const errorText =
          typeof payload.error === 'string' && payload.error
            ? payload.error
            : 'Could not send your booking request email right now. Please try again.';
        setSubmitError(errorText);
        if (res.status >= 500) {
          setFallbackWhatsappUrl(buildWhatsAppBookingUrl(buildFormattedMessage(form)));
        }
        return;
      }

      const bookingRef = typeof payload.bookingRef === 'string' ? payload.bookingRef : '';
      const whatsappMessage = buildFormattedMessage(form, bookingRef || undefined);
      const whatsappUrl = buildWhatsAppBookingUrl(whatsappMessage);

      setLastSubmittedKey(submissionKey);
      setConfirmation({
        bookingRef,
        whatsappMessage,
        whatsappUrl,
        emailSent: true,
        customerConfirmationSent: Boolean(payload.customerConfirmationSent),
        serverNotice:
          typeof payload.message === 'string' && payload.message
            ? payload.message
            : 'Your booking request has been received and is awaiting confirmation.',
        submitted: { ...form },
      });
    } catch {
      setSubmitError('Network error while reaching the booking server. Your details are saved—please retry.');
      setFallbackWhatsappUrl(buildWhatsAppBookingUrl(buildFormattedMessage(form)));
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await submitBookingRequest();
  };

  const handleCopyWhatsApp = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.whatsappMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  return (
    <PageTransition>
      <PageSeo
        title={`Book an Appointment — ${BUSINESS_CONFIG.officialName}`}
        description={`Submit an appointment request with ${BUSINESS_CONFIG.officialName} and send your preferred booking details via WhatsApp and email.`}
        path="/booking"
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#c80d62] via-[#9e084c] to-[#3d1047] py-14 sm:py-20 border-b-4 border-[#f5bccb] text-white">
        <PerfumeBubbleField density="lush" variant="onDark" />
        <LilacBlossomCluster className="hidden lg:block absolute top-8 right-12 w-24 h-24 opacity-90 animate-float-slow" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-4xl space-y-4">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#fcebf0]">
              <span>Appointment Request</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-white">{BUSINESS_CONFIG.officialName}</span>
            </div>
            <h1 className="font-editorial text-5xl sm:text-7xl font-semibold text-white leading-[1.06]">
              Reserve Your{' '}
              <BubblyWord variant="onDark" className="text-5xl sm:text-7xl">Beauty</BubblyWord>{' '}
              <HandwrittenWord variant="onDark" className="text-6xl sm:text-8xl font-normal">Time</HandwrittenWord>
            </h1>
            <SwirlSparkleDoodle className="w-32 h-10 opacity-90" color="#FCEBF0" />
            <p className="text-base text-[#fcebf0] leading-relaxed">
              Complete your preferred ritual details below. Submitting sends your booking request to{' '}
              {BUSINESS_CONFIG.officialName} (pending confirmation) and prepares a WhatsApp message you can send
              directly.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#fdf5f8] py-14 sm:py-20">
        <PerfumeBubbleField density="lush" variant="onLight" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Main Booking Form or Confirmation Screen */}
            <div className="lg:col-span-7 relative">
              {confirmation ? (
                <div className="bg-white border-2 border-[#f5bccb] p-7 sm:p-10 space-y-6 shadow-xs">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-7 h-7 text-[#c80d62] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-script text-3xl text-[#c80d62]">Request Received</p>
                      <h2 className="font-editorial text-3xl font-semibold text-[#3d1047]">
                        Awaiting Confirmation
                      </h2>
                    </div>
                  </div>

                  {/* Honest Non-Confirmation Disclaimer */}
                  <div className="bg-[#fcebf0] border border-[#f5bccb] p-4 flex items-start gap-3 text-sm text-[#3d1047]">
                    <Info className="w-5 h-5 text-[#c80d62] shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="leading-relaxed">
                      <strong>Your booking request has been received and is awaiting confirmation.</strong> This is an
                      appointment request, not a confirmed booking. Your time slot is finalized only after{' '}
                      {BUSINESS_CONFIG.officialName} reviews availability and confirms directly with you.
                    </p>
                  </div>

                  {/* Email delivery honest status */}
                  <div className="bg-[#f8f4fc] border border-[#c3abd8] p-4 text-xs sm:text-sm text-[#5e2b66] space-y-1">
                    <p className="font-medium text-[#3d1047]">Notification Status</p>
                    <p>{confirmation.serverNotice}</p>
                  </div>

                  {/* Submitted Summary */}
                  <div className="bg-[#fdf5f8] border border-[#e5cbeb] p-5 space-y-2 text-sm">
                    <h3 className="font-editorial text-xl font-semibold text-[#3d1047] pb-2 border-b border-[#fcebf0]">
                      Your Request Summary
                    </h3>
                    {confirmation.bookingRef && (
                      <p className="tabular-nums">
                        <span className="text-[#7f4d87]">Booking reference:</span>{' '}
                        <strong className="text-[#3d1047]">{confirmation.bookingRef}</strong>
                      </p>
                    )}
                    <p>
                      <span className="text-[#7f4d87]">Customer name:</span> {confirmation.submitted.fullName}
                    </p>
                    <p>
                      <span className="text-[#7f4d87]">Phone number:</span> {confirmation.submitted.phone}
                    </p>
                    <p>
                      <span className="text-[#7f4d87]">Email:</span> {confirmation.submitted.email}
                    </p>
                    <p>
                      <span className="text-[#7f4d87]">Selected service:</span> {confirmation.submitted.selectedService}
                    </p>
                    <p className="tabular-nums">
                      <span className="text-[#7f4d87]">Preferred date &amp; time:</span>{' '}
                      {confirmation.submitted.preferredDate} at {confirmation.submitted.preferredTime}
                    </p>
                    <p>
                      <span className="text-[#7f4d87]">Additional notes:</span>{' '}
                      {confirmation.submitted.notes || 'None'}
                    </p>
                  </div>

                  {/* WhatsApp Launch & Preview */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={confirmation.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-[#3d1047] text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#c80d62] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Send Booking Details on WhatsApp</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyWhatsApp}
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#efe4fa] border border-[#c3abd8] text-xs font-semibold text-[#3d1047] hover:bg-white transition-colors cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copiedMessage ? 'Copied Message' : 'Copy WhatsApp Text'}</span>
                      </button>
                    </div>

                    <p className="text-xs text-[#5e2b66] leading-relaxed">
                      Clicking <strong>Send Booking Details on WhatsApp</strong> opens WhatsApp with your message
                      pre-filled. Please press <strong>Send</strong> in WhatsApp to deliver your message to{' '}
                      {BUSINESS_CONFIG.officialName}.
                    </p>

                    <pre className="text-xs bg-white border border-[#e5cbeb] p-4 whitespace-pre-wrap font-body text-[#5e2b66]">
                      {confirmation.whatsappMessage}
                    </pre>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmation(null);
                        setLastSubmittedKey(null);
                      }}
                      className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c80d62] underline underline-offset-4 cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-white border-2 border-[#f5bccb] p-7 sm:p-10 space-y-6 shadow-[0_14px_34px_rgba(61,16,71,0.08)]"
                >
                  <div className="flex items-center justify-between border-b border-[#e5cbeb] pb-4">
                    <div>
                      <h2 className="font-editorial text-3xl font-semibold text-[#3d1047]">
                        Appointment Request Form
                      </h2>
                      <p className="text-xs text-[#7f4d87] mt-1">All fields marked with * are required.</p>
                    </div>
                    <div className="hidden sm:flex items-center gap-2">
                      <CuteDaisyFlower className="w-8 h-8" petalColor="#C3ABD8" />
                      <SatinBow className="w-12 h-8" />
                    </div>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="bg-[#fcebf0] border border-[#c80d62] p-4 space-y-3 text-sm text-[#3d1047]"
                    >
                      <div className="flex items-start gap-2.5 text-[#c80d62]">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={submitBookingRequest}
                          disabled={isSubmitting}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#c80d62] text-xs font-semibold uppercase tracking-[0.12em] text-[#c80d62] hover:bg-[#c80d62] hover:text-white disabled:opacity-50 transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Retry Submission</span>
                        </button>
                        {fallbackWhatsappUrl && (
                          <a
                            href={fallbackWhatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-xs font-semibold uppercase tracking-[0.12em] text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Send Booking Details on WhatsApp</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                      {fallbackWhatsappUrl && (
                        <p className="text-xs text-[#5e2b66]">
                          Opening WhatsApp pre-fills your details — you must press <strong>Send</strong> inside WhatsApp
                          to deliver the message.
                        </p>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#3d1047] mb-2">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        aria-invalid={Boolean(errors.fullName)}
                        placeholder="Your full name"
                        className="w-full bg-[#fdf5f8] border border-[#e5cbeb] px-4 py-3 text-sm text-[#3d1047] focus:border-[#c80d62] focus:outline-none"
                      />
                      {errors.fullName && <p className="text-xs text-[#c80d62] mt-1">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#3d1047] mb-2">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        aria-invalid={Boolean(errors.phone)}
                        placeholder="e.g. +254 7XX XXX XXX"
                        className="w-full bg-[#fdf5f8] border border-[#e5cbeb] px-4 py-3 text-sm text-[#3d1047] focus:border-[#c80d62] focus:outline-none"
                      />
                      {errors.phone && <p className="text-xs text-[#c80d62] mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#3d1047] mb-2">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@example.com"
                        className="w-full bg-[#fdf5f8] border border-[#e5cbeb] px-4 py-3 text-sm text-[#3d1047] focus:border-[#c80d62] focus:outline-none"
                      />
                      {errors.email && <p className="text-xs text-[#c80d62] mt-1">{errors.email}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="selectedService" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#3d1047] mb-2">
                        Selected Service *
                      </label>
                      <select
                        id="selectedService"
                        required
                        value={form.selectedService}
                        onChange={(e) => setForm({ ...form, selectedService: e.target.value })}
                        aria-invalid={Boolean(errors.selectedService)}
                        className="w-full bg-[#fdf5f8] border border-[#e5cbeb] px-4 py-3 text-sm text-[#3d1047] focus:border-[#c80d62] focus:outline-none"
                      >
                        <option value="">Choose a service...</option>
                        {hasCustomPreselect && (
                          <option value={preselectedService}>{preselectedService}</option>
                        )}
                        {groupedOptions.map(([category, items]) => (
                          <optgroup key={category} label={category}>
                            {items.map((label) => (
                              <option key={label} value={label}>
                                {label}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      {errors.selectedService && (
                        <p className="text-xs text-[#c80d62] mt-1">{errors.selectedService}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="preferredDate" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#3d1047] mb-2">
                        Preferred Date *
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        required
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                        aria-invalid={Boolean(errors.preferredDate)}
                        className="w-full bg-[#fdf5f8] border border-[#e5cbeb] px-4 py-3 text-sm text-[#3d1047] tabular-nums focus:border-[#c80d62] focus:outline-none"
                      />
                      <p className="text-[11px] text-[#7f4d87] mt-1">
                        Open Tuesday – Sunday (9:00 AM – 10:00 PM). Closed Mondays.
                      </p>
                      {errors.preferredDate && <p className="text-xs text-[#c80d62] mt-1">{errors.preferredDate}</p>}
                    </div>

                    <div>
                      <label htmlFor="preferredTime" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#3d1047] mb-2">
                        Preferred Time *
                      </label>
                      <select
                        id="preferredTime"
                        required
                        value={form.preferredTime}
                        onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                        aria-invalid={Boolean(errors.preferredTime)}
                        className="w-full bg-[#fdf5f8] border border-[#e5cbeb] px-4 py-3 text-sm text-[#3d1047] tabular-nums focus:border-[#c80d62] focus:outline-none"
                      >
                        <option value="">Select a time...</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && <p className="text-xs text-[#c80d62] mt-1">{errors.preferredTime}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="notes" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#3d1047] mb-2">
                        Additional Notes or Preferences
                      </label>
                      <textarea
                        id="notes"
                        rows={4}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Share sensitivities, styling preferences, or special occasion notes..."
                        className="w-full bg-[#fdf5f8] border border-[#e5cbeb] px-4 py-3 text-sm text-[#3d1047] focus:border-[#c80d62] focus:outline-none"
                      />
                    </div>
                  </div>

                  <p className="text-xs text-[#5e2b66] leading-relaxed">
                    Submitting this form submits an appointment request and does not constitute a confirmed booking
                    until {BUSINESS_CONFIG.officialName} confirms availability. Review our{' '}
                    <Link to="/terms" className="underline text-[#c80d62]">
                      Terms and Conditions
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="underline text-[#c80d62]">
                      Privacy Policy
                    </Link>
                    .
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-[#3d1047] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#c80d62] hover:text-white disabled:opacity-60 transition-colors cursor-pointer shadow-xs"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Preparing Request...</span>
                      </>
                    ) : (
                      <span>Submit Appointment Request</span>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right Guidance Column */}
            <aside className="lg:col-span-5 space-y-6">
              <ScrapbookFrame
                src={selectedServicePreview.src}
                alt={selectedServicePreview.alt}
                caption={selectedServicePreview.caption}
                handwrittenNote="your ritual"
                aspectClass="aspect-[3/4]"
                tapeVariant="powder"
                imagePositionClass={selectedServicePreview.imagePositionClass || 'object-center'}
              />

              <div className="bg-[#3d1047] border-2 border-[#c3abd8] p-7 space-y-4 text-white">
                <div className="flex items-center justify-between">
                  <h2 className="font-editorial text-2xl font-semibold text-[#f5bccb]">How Requests Work</h2>
                  <GlossyHeart className="w-8 h-8" />
                </div>
                <ol className="space-y-3 text-sm text-[#efe4fa] leading-relaxed list-decimal list-inside">
                  <li>Choose your preferred ritual, date, and time in the request form.</li>
                  <li>
                    Your booking request sends an email notification to the spa owner while your appointment remains
                    pending confirmation.
                  </li>
                  <li>
                    After submitting, click <strong>Send Booking Details on WhatsApp</strong> and press{' '}
                    <strong>Send</strong> in WhatsApp to deliver your message to {BUSINESS_CONFIG.officialName}.
                  </li>
                </ol>
              </div>

              <div className="bg-[#c80d62] border-2 border-[#f5bccb] p-7 space-y-3 text-sm text-[#fcebf0]">
                <h3 className="font-editorial text-xl font-semibold text-white">Direct Contact Details</h3>
                <p>
                  <span className="font-semibold text-white">WhatsApp:</span> {BUSINESS_CONFIG.whatsapp.display}
                </p>
                <p>
                  <span className="font-semibold text-white">Phone:</span> {BUSINESS_CONFIG.phone.display}
                </p>
                <p>
                  <span className="font-semibold text-white">Email:</span> {BUSINESS_CONFIG.email.address}
                </p>
                <p>
                  <span className="font-semibold text-white">Location:</span> {BUSINESS_CONFIG.location.streetAddress}
                </p>
                <div className="pt-1 border-t border-[#f5bccb]/30">
                  <p className="font-semibold text-white mb-1">Opening Hours</p>
                  <ul className="space-y-0.5 text-xs text-[#fcebf0]">
                    {BUSINESS_CONFIG.openingHours.map((row) => (
                      <li key={row.days}>
                        <span className="font-semibold text-white">{row.days}:</span> {row.hours}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FaqSection id="booking-faq" sectionNumber="FAQ" />
    </PageTransition>
  );
}
