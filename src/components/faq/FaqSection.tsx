import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Clock, FileText, Sparkles } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/src/config/business';
import { HandwrittenWord } from '@/src/components/decor/EditorialDisplayText';
import { CuteDaisyFlower, WavyUnderlineDoodle } from '@/src/components/decor/CuteDoodles';
import { RevealSection } from '@/src/components/ui/MotionReveal';

export type FaqCategory = 'All' | 'Treatments' | 'Booking & Policies' | 'Hours & Sanctuary';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
  actionLabel?: string;
  actionTo?: string;
}

const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Treatments',
  'Booking & Policies',
  'Hours & Sanctuary',
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-hours',
    category: 'Hours & Sanctuary',
    question: 'What are GEE PALACE SPA’s opening and closing hours?',
    answer:
      'We are closed on Mondays and open Tuesday through Sunday from 9:00 AM to 10:00 PM. Online appointment slots are available from 9:00 AM through 9:00 PM Tuesday to Sunday.',
    actionLabel: 'Book Tuesday – Sunday',
    actionTo: '/booking',
  },
  {
    id: 'faq-treatments-overview',
    category: 'Treatments',
    question: 'What boutique spa and beauty treatments are offered under one roof?',
    answer:
      'Our menu spans five dedicated categories: gentle botanical Waxing (Ksh. 200–3,000), Nail Services including gel polish, structured builder gel, gum gel, acrylic poly, and pedicures (Ksh. 300–2,800), Nail Extras for soak-off removals and repairs (Ksh. 50–300), Spa & Care Services including extreme hotstone therapy, full body and back/limb massages, body scrubs, and facials (Ksh. 400–3,000), plus Hair, Lashes & Brows covering lash installations, brow shaping, braiding, sisterlocks, and dreadlocks (Ksh. 200–10,000).',
    actionLabel: 'Explore Full Rate Card',
    actionTo: '/services',
  },
  {
    id: 'faq-booking-confirmation',
    category: 'Booking & Policies',
    question: 'Is my appointment confirmed immediately when I submit the booking form?',
    answer:
      'Submitting the online form sends an appointment request email to our team and prepares a pre-filled WhatsApp summary for you to send. Your request remains pending confirmation until GEE PALACE SPA verifies practitioner availability and confirms directly with you.',
    actionLabel: 'Request an Appointment',
    actionTo: '/booking',
  },
  {
    id: 'faq-cancellation-policy',
    category: 'Booking & Policies',
    question: 'What is your cancellation and no-show policy?',
    answer:
      'Please give at least 24 hours’ notice by phone or WhatsApp (+254701657066) if you need to cancel. Cancellations with 24+ hours’ notice carry no late-cancellation fee, whereas cancellations under 24 hours or unnotified absences (treated as no-shows) may affect any deposit agreed at booking. If GEE PALACE SPA ever needs to cancel a confirmed slot, we will offer an alternative time or discuss an appropriate refund.',
    actionLabel: 'Read Full Terms',
    actionTo: '/terms',
  },
  {
    id: 'faq-rescheduling-policy',
    category: 'Booking & Policies',
    question: 'Can I reschedule my appointment if my plans change?',
    answer:
      'Yes — please request a change at least 24 hours before your scheduled time via phone or WhatsApp. Rescheduling depends on availability and is confirmed only once GEE PALACE SPA shares your new date and time. Changes requested within 24 hours may be treated as late changes affecting any deposit, and multiple changes should be arranged directly with our team.',
  },
  {
    id: 'faq-late-arrivals',
    category: 'Booking & Policies',
    question: 'How early should I arrive, and what is your late arrival policy?',
    answer:
      'We recommend arriving 5–10 minutes before your scheduled appointment to settle in comfortably. A 15-minute grace period is allowed for late arrivals; if you expect to be delayed, please contact us right away. Arrivals more than 15 minutes late may require adjusting the service or offering another available slot, and any change to treatment or price is always discussed with you first.',
  },
  {
    id: 'faq-nail-customization',
    category: 'Treatments',
    question: 'Can I add French tips, chrome, ombre, or custom nail art to my set?',
    answer:
      'Yes. Alongside Plain Gel (Ksh. 300), Tips and Gel (Ksh. 500), Builder Gel (Ksh. 1,000), Gum Gel (Ksh. 1,500–2,000), and Acrylic Poly (Ksh. 2,800), you can customize with French tips (Ksh. 300), Ombre tips (Ksh. 300), Chrome French (Ksh. 400), or individual nail art (Ksh. 50 per nail). Safe soak-off gel or acrylic removals and single-nail repairs are also available.',
    actionLabel: 'View Nail Menu',
    actionTo: '/services',
  },
  {
    id: 'faq-waxing-and-massages',
    category: 'Treatments',
    question: 'Do you offer waxing and targeted massage options for both women and men?',
    answer:
      'Yes. Our waxing menu covers full body (Ksh. 3,000), Brazillian (Ksh. 1,000), bikini (Ksh. 500), legs, hands, underarms, jawline, mustache, chest, beard, and discreet Manzillian grooming (Ksh. 1,000). Massage sessions range from targeted back (Ksh. 500) and hand or leg limb massages (Ksh. 400–700) to mini body (Ksh. 1,300), full body (Ksh. 2,500), and extreme volcanic hotstone therapy (Ksh. 3,000).',
  },
  {
    id: 'faq-sensitivities',
    category: 'Treatments',
    question: 'What if I have sensitive skin, allergies, or specific comfort preferences?',
    answer:
      'All treatments begin with a suitability check. Please note any skin sensitivities, allergies, pressure preferences, or health considerations in the booking notes and inform your practitioner before treatment starts so products and techniques can be tailored safely.',
  },
  {
    id: 'faq-location-directions',
    category: 'Hours & Sanctuary',
    question: 'Where is GEE PALACE SPA located?',
    answer:
      'You will find us at Tani Park Building (opposite Katani Lounge, 1st Floor, Shop No. 4) along Katani Road in Katani, Kenya. You can open direct Google Maps directions from our Contact page.',
    actionLabel: 'View Map & Contact',
    actionTo: '/contact',
  },
  {
    id: 'faq-sanctuary-amenities',
    category: 'Hours & Sanctuary',
    question: 'What complimentary amenities are included during my visit?',
    answer:
      'Every appointment at GEE PALACE SPA includes soothing curated music, movie entertainment, and complimentary free Wi-Fi so you can unwind comfortably from arrival to finish.',
  },
  {
    id: 'faq-contact-directly',
    category: 'Hours & Sanctuary',
    question: 'How can I reach the spa team quickly for consultations or group visits?',
    answer: `Reach us directly by phone or WhatsApp at ${BUSINESS_CONFIG.phone.display}, email ${BUSINESS_CONFIG.email.address}, or send an inquiry through our Contact page and our team will assist you.`,
    actionLabel: 'Contact Us',
    actionTo: '/contact',
  },
];

interface FaqSectionProps {
  id?: string;
  sectionNumber?: string;
}

export function FaqSection({ id = 'faq', sectionNumber = '06' }: FaqSectionProps) {
  const headingId = useId();
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleCategoryChange = (category: FaqCategory) => {
    setSelectedCategory(category);
    const matching = category === 'All' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === category);
    if (matching.length > 0 && !matching.some((item) => item.id === openId)) {
      setOpenId(matching[0].id);
    }
  };

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="relative overflow-hidden bg-[#fdf5f8] py-16 sm:py-24 border-t border-[#f5bccb]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Editorial Section Header + Opening Hours Quick Summary */}
        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#7f4d87]">
              <span className="tabular-nums">{sectionNumber}</span>
              <span aria-hidden="true">·</span>
              <span>Client Guide</span>
            </div>
            <h2
              id={headingId}
              className="font-editorial text-4xl sm:text-6xl font-semibold text-[#3d1047] leading-[1.08] text-balance"
            >
              Frequently Asked{' '}
              <HandwrittenWord className="text-5xl sm:text-7xl font-normal">Questions</HandwrittenWord>
            </h2>
            <WavyUnderlineDoodle className="w-44 h-4 opacity-85" />
            <p className="text-sm sm:text-base text-[#5e2b66] max-w-2xl leading-relaxed pt-1">
              Clear answers about our beauty and spa treatments, booking and cancellation policies, and sanctuary hours
              before you reserve your time.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#f5bccb] p-6 space-y-3 shadow-xs">
            <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#fcebf0]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#c80d62]">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>Sanctuary Hours</span>
              </div>
              <CuteDaisyFlower className="w-6 h-6" petalColor="#F5BCCB" />
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm tabular-nums">
              {BUSINESS_CONFIG.openingHours.map((row) => (
                <div key={row.days}>
                  <dt className="text-xs uppercase tracking-[0.12em] text-[#7f4d87]">{row.days}</dt>
                  <dd className="font-editorial text-lg font-semibold text-[#3d1047]">{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </RevealSection>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter frequently asked questions"
          className="flex flex-wrap items-center gap-2 pb-2"
        >
          {FAQ_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[#3d1047] text-white border-[#3d1047] shadow-xs'
                    : 'bg-white text-[#3d1047] border-[#e5cbeb] hover:border-[#c80d62] hover:text-[#c80d62]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Accordion Questions List */}
        <div className="bg-white border border-[#f5bccb] divide-y divide-[#fcebf0] shadow-[0_14px_34px_rgba(61,16,71,0.06)]">
          {visibleItems.map((item, idx) => {
            const isOpen = openId === item.id;
            const buttonId = `${id}-q-${item.id}`;
            const panelId = `${id}-a-${item.id}`;

            return (
              <div key={item.id} className="transition-colors hover:bg-[#fdf5f8]/55">
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-6 sm:px-8 py-6 flex items-start justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#c80d62]"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center gap-2 text-xs text-[#7f4d87]">
                        <span className="tabular-nums font-medium text-[#c80d62]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.category}</span>
                      </div>
                      <span className="block font-editorial text-xl sm:text-2xl font-semibold text-[#3d1047] leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`mt-1 w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#c80d62] border-[#c80d62] text-white rotate-180'
                          : 'bg-[#fdf5f8] border-[#f5bccb] text-[#3d1047]'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="px-6 sm:px-8 pb-6 sm:pb-7"
                    >
                      <div className="pt-2 border-t border-[#fcebf0] space-y-4 max-w-3xl">
                        <p className="text-sm sm:text-base text-[#5e2b66] leading-relaxed tabular-nums">
                          {item.answer}
                        </p>
                        {item.actionLabel && item.actionTo && (
                          <div>
                            <Link
                              to={item.actionTo}
                              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#c80d62] hover:text-[#3d1047] underline underline-offset-4 transition-colors whitespace-nowrap"
                            >
                              <span>{item.actionLabel}</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Helpful Action Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 text-sm text-[#5e2b66]">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#c80d62] shrink-0" aria-hidden="true" />
            <span>
              Still have a specific treatment or schedule question? Reach us on WhatsApp at{' '}
              <strong className="font-semibold text-[#3d1047] tabular-nums">{BUSINESS_CONFIG.whatsapp.display}</strong>.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/terms"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#3d1047] hover:text-[#c80d62] underline underline-offset-4 whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Policies &amp; Terms</span>
            </Link>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f5bccb] border border-[#c80d62]/30 text-xs font-semibold tracking-[0.14em] uppercase text-[#3d1047] hover:bg-[#c80d62] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Book a Visit</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
