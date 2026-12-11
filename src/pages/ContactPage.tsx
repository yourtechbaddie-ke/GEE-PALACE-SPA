import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Clock, Loader2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppBookingUrl } from '@/src/config/business';
import { PageSeo } from '@/src/components/seo/PageSeo';
import { PageTransition } from '@/src/components/ui/MotionReveal';
import { BubblyWord, HandwrittenWord } from '@/src/components/decor/EditorialDisplayText';
import { PerfumeBubbleField } from '@/src/components/decor/PerfumeElements';
import {
  CuteDaisyFlower,
  CuteHeartButterflyDoodle,
  SwirlSparkleDoodle,
} from '@/src/components/decor/CuteDoodles';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const validate = (): boolean => {
    const next: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setSubmittedNotice(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const payload = await res.json();
      if (!res.ok) {
        setServerError(payload.error || 'Unable to send your message right now.');
      } else {
        setSubmittedNotice(payload.message);
        setForm({ name: '', email: '', phone: '', message: '' });
      }
    } catch {
      setServerError('Network error while submitting your inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const generalWhatsAppUrl = buildWhatsAppBookingUrl(
    `Hello ${BUSINESS_CONFIG.officialName}, I would like to inquire about your beauty and spa services.`
  );

  return (
    <PageTransition>
      <PageSeo
        title={`Contact — ${BUSINESS_CONFIG.officialName}`}
        description={`Reach ${BUSINESS_CONFIG.officialName} by phone, WhatsApp, email, or visit our contact page for Tani Park, Katani location and opening hours.`}
        path="/contact"
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#c80d62] via-[#9e084c] to-[#3d1047] py-14 sm:py-20 border-b-4 border-[#f5bccb] text-white">
        <PerfumeBubbleField density="lush" variant="onDark" />
        <CuteHeartButterflyDoodle className="hidden lg:block absolute top-8 right-14 w-16 h-12 opacity-90 animate-float-slow" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 space-y-4">
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#fcebf0]">
            <span>Contact</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-white">{BUSINESS_CONFIG.officialName}</span>
          </div>
          <h1 className="font-editorial text-5xl sm:text-7xl font-semibold text-white leading-[1.06]">
            Visit &amp;{' '}
            <BubblyWord variant="onDark" className="text-5xl sm:text-7xl">Connect</BubblyWord>{' '}
            <HandwrittenWord variant="onDark" className="text-6xl sm:text-7xl font-normal">with us</HandwrittenWord>
          </h1>
          <SwirlSparkleDoodle className="w-32 h-10 opacity-90" color="#FCEBF0" />
          <p className="text-base text-[#fcebf0] max-w-2xl leading-relaxed">
            Reach out for consultations, availability questions, or private beauty bookings at{' '}
            {BUSINESS_CONFIG.location.streetAddress}.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#fdf5f8] py-14 sm:py-20">
        <PerfumeBubbleField density="lush" variant="onLight" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details + Map */}
          <div className="lg:col-span-6 space-y-8 relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-[#3d1047] border-2 border-[#c3abd8] p-6 space-y-2 text-white">
                <Phone className="w-5 h-5 text-[#f5bccb]" aria-hidden="true" />
                <h2 className="font-editorial text-xl font-semibold text-white">Telephone</h2>
                {BUSINESS_CONFIG.phone.isConfigured && BUSINESS_CONFIG.phone.telHref ? (
                  <a
                    href={BUSINESS_CONFIG.phone.telHref}
                    className="text-sm text-[#fcebf0] underline underline-offset-4 hover:text-white"
                  >
                    {BUSINESS_CONFIG.phone.display}
                  </a>
                ) : (
                  <p className="text-sm text-[#efe4fa]">{BUSINESS_CONFIG.phone.display}</p>
                )}
              </div>

              <div className="bg-[#c80d62] border-2 border-[#f5bccb] p-6 space-y-2 text-white">
                <MessageCircle className="w-5 h-5 text-[#fcebf0]" aria-hidden="true" />
                <h2 className="font-editorial text-xl font-semibold text-white">WhatsApp</h2>
                <p className="text-sm text-[#fcebf0]">{BUSINESS_CONFIG.whatsapp.display}</p>
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-3 py-1.5 rounded-full bg-[#fcebf0] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3d1047] hover:bg-white transition-colors pt-1"
                >
                  Open WhatsApp Chat
                </a>
              </div>

              <div className="bg-white border-2 border-[#c3abd8] p-6 space-y-2">
                <Mail className="w-5 h-5 text-[#c80d62]" aria-hidden="true" />
                <h2 className="font-editorial text-xl font-semibold text-[#3d1047]">Email</h2>
                {BUSINESS_CONFIG.email.isConfigured ? (
                  <a
                    href={`mailto:${BUSINESS_CONFIG.email.address}`}
                    className="text-sm text-[#3d1047] underline underline-offset-4 hover:text-[#c80d62] break-all"
                  >
                    {BUSINESS_CONFIG.email.address}
                  </a>
                ) : (
                  <p className="text-sm text-[#5e2b66]">{BUSINESS_CONFIG.email.address}</p>
                )}
              </div>

              <div className="bg-white border-2 border-[#f5bccb] p-6 space-y-2">
                <Clock className="w-5 h-5 text-[#c80d62]" aria-hidden="true" />
                <h2 className="font-editorial text-xl font-semibold text-[#3d1047]">Opening Hours</h2>
                <ul className="space-y-1 text-xs text-[#5e2b66]">
                  {BUSINESS_CONFIG.openingHours.map((row) => (
                    <li key={row.days}>
                      <span className="font-medium text-[#3d1047]">{row.days}:</span> {row.hours}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Physical Location & Map */}
            <div className="bg-white border-2 border-[#f5bccb] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#c80d62] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#3d1047]">Physical Location</h2>
                  <p className="text-sm text-[#5e2b66] mt-1">{BUSINESS_CONFIG.location.streetAddress}</p>
                  <p className="text-xs text-[#7f4d87] mt-1">{BUSINESS_CONFIG.location.landmarkNotes}</p>
                </div>
              </div>

              {BUSINESS_CONFIG.location.isConfigured && BUSINESS_CONFIG.location.googleMapsEmbedUrl ? (
                <div className="space-y-3">
                  <div className="aspect-video w-full border border-[#e5cbeb] overflow-hidden">
                    <iframe
                      title={`${BUSINESS_CONFIG.officialName} Location Map`}
                      src={BUSINESS_CONFIG.location.googleMapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0"
                    />
                  </div>
                  {BUSINESS_CONFIG.location.googleMapsDirectionsUrl && (
                    <a
                      href={BUSINESS_CONFIG.location.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 rounded-full bg-[#fcebf0] border border-[#f5bccb] text-xs font-semibold uppercase tracking-[0.14em] text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors"
                    >
                      Open in Google Maps
                    </a>
                  )}
                </div>
              ) : (
                <div className="aspect-[16/7] w-full border border-dashed border-[#c3abd8] bg-white flex flex-col items-center justify-center p-6 text-center">
                  <MapPin className="w-6 h-6 text-[#c80d62] mb-2" aria-hidden="true" />
                  <p className="font-editorial text-lg font-semibold text-[#3d1047]">Google Map Embed Ready</p>
                </div>
              )}
            </div>

            {/* Social Media */}
            <div className="bg-[#f8f4fc] border-2 border-[#c3abd8] p-6 space-y-3">
              <h2 className="font-editorial text-xl font-semibold text-[#3d1047]">Social Media</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {BUSINESS_CONFIG.socials.map((item) => (
                  <div key={item.id} className="bg-white border border-[#e5cbeb] px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#7f4d87]">{item.label}</p>
                    {item.isConfigured && item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-[#c80d62] underline underline-offset-4"
                      >
                        {item.handle}
                      </a>
                    ) : (
                      <p className="text-xs text-[#5e2b66] mt-0.5">{item.handle}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border-2 border-[#f5bccb] p-7 sm:p-10 space-y-5 shadow-[0_14px_34px_rgba(61,16,71,0.08)]"
            >
              <div className="flex items-center justify-between border-b border-[#e5cbeb] pb-4">
                <div>
                  <h2 className="font-editorial text-3xl font-semibold text-[#3d1047]">Send an Inquiry</h2>
                  <p className="text-xs text-[#7f4d87] mt-1">
                    Have a question before booking? Send us a direct note.
                  </p>
                </div>
                <CuteDaisyFlower className="w-8 h-8" petalColor="#F5BCCB" />
              </div>

              {serverError && (
                <div role="alert" className="bg-[#fcebf0] border border-[#c80d62] p-4 flex items-start gap-2.5 text-sm text-[#c80d62]">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{serverError}</span>
                </div>
              )}

              {submittedNotice && (
                <div className="bg-[#f8f4fc] border border-[#c3abd8] p-4 flex items-start gap-2.5 text-sm text-[#3d1047]">
                  <CheckCircle2 className="w-5 h-5 text-[#c80d62] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submittedNotice}</span>
                </div>
              )}

              <div>
                <label htmlFor="contactName" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#3d1047] mb-2">
                  Your Name *
                </label>
                <input
                  id="contactName"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-[#fdf5f8] border border-[#e5cbeb] px-4 py-3 text-sm text-[#3d1047] focus:border-[#c80d62] focus:outline-none"
                />
                {errors.name && <p className="text-xs text-[#c80d62] mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contactEmail" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#3d1047] mb-2">
                  Email Address *
                </label>
                <input
                  id="contactEmail"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-[#fdf5f8] border border-[#e5cbeb] px-4 py-3 text-sm text-[#3d1047] focus:border-[#c80d62] focus:outline-none"
                />
                {errors.email && <p className="text-xs text-[#c80d62] mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="contactPhone" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#3d1047] mb-2">
                  Phone Number (Optional)
                </label>
                <input
                  id="contactPhone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-[#fdf5f8] border border-[#e5cbeb] px-4 py-3 text-sm text-[#3d1047] focus:border-[#c80d62] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contactMessage" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#3d1047] mb-2">
                  Message *
                </label>
                <textarea
                  id="contactMessage"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-[#fdf5f8] border border-[#e5cbeb] px-4 py-3 text-sm text-[#3d1047] focus:border-[#c80d62] focus:outline-none"
                />
                {errors.message && <p className="text-xs text-[#c80d62] mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-[#3d1047] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#c80d62] hover:text-white disabled:opacity-60 transition-colors cursor-pointer shadow-xs"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <span>Send Message</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
