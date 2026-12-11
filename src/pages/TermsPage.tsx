import { Link } from 'react-router-dom';
import { BUSINESS_CONFIG } from '@/src/config/business';
import { PageSeo } from '@/src/components/seo/PageSeo';
import { PageTransition } from '@/src/components/ui/MotionReveal';
import { BubblyWord, HandwrittenWord } from '@/src/components/decor/EditorialDisplayText';
import { PerfumeBubbleField } from '@/src/components/decor/PerfumeElements';
import { SwirlSparkleDoodle } from '@/src/components/decor/CuteDoodles';

interface TermSection {
  title: string;
  body: string;
  bullets?: string[];
  closing?: string[];
}

const TERMS_SECTIONS: TermSection[] = [
  {
    title: '1. Website Usage',
    body: `By accessing and browsing this website for ${BUSINESS_CONFIG.officialName}, you agree to use it solely for lawful personal inquiries, reviewing available services, and submitting genuine appointment or contact requests. Unauthorized scraping, automated spam submissions, or misrepresentation of identity is prohibited.`,
  },
  {
    title: '2. Appointment Requests',
    body: `Submitting an appointment request through the online booking form or via the prepared WhatsApp message communicates your preferred treatment, date, and time to ${BUSINESS_CONFIG.officialName}.`,
  },
  {
    title: '3. Appointment Confirmation',
    body: `An online submission or WhatsApp message is a booking request only and does not constitute a confirmed appointment. Your booking is finalized only after ${BUSINESS_CONFIG.officialName} verifies practitioner availability and sends an explicit confirmation.`,
  },
  {
    title: '4. Cancellation Policy — GEE PALACE SPA',
    body: `We understand that plans can change. If you need to cancel your appointment, please contact Gee Palace Spa as early as possible.`,
    bullets: [
      'Please provide at least 24 hours’ notice when cancelling an appointment.',
      'Cancellations made with at least 24 hours’ notice will not attract a late-cancellation charge. Any deposit already paid will be handled according to the deposit terms communicated and agreed at the time of booking.',
      'Cancellations made less than 24 hours before the appointment may affect the refund or transfer of a deposit, where this was clearly communicated and agreed before payment.',
      'If you do not attend your appointment and have not contacted us, it may be treated as a no-show.',
      'If Gee Palace Spa needs to cancel your confirmed appointment, we will offer you an alternative appointment or discuss an appropriate refund of any payment made for the affected service.',
    ],
    closing: [
      `To cancel, please contact us using the phone number (${BUSINESS_CONFIG.phone.display}) or WhatsApp details (${BUSINESS_CONFIG.whatsapp.display}) provided on our website.`,
      'Thank you for respecting our team’s time and helping us serve every client with care.',
    ],
  },
  {
    title: '5. Rescheduling Policy — GEE PALACE SPA',
    body: 'We know that schedules can change, and we will do our best to accommodate appointment changes whenever availability allows.',
    bullets: [
      'Please request a change at least 24 hours before your scheduled appointment.',
      'Rescheduling requests are subject to appointment availability and are not confirmed until Gee Palace Spa communicates the revised date and time.',
      'Where a deposit has been paid, its transfer to the new appointment will follow the deposit terms agreed at the time of booking.',
      'Requests made less than 24 hours before the appointment may be treated as late changes and may affect the handling of any deposit, in accordance with the terms disclosed before payment.',
      'If you need to change your appointment more than once, please contact us directly so we can discuss the available options.',
    ],
    closing: [
      'We kindly ask that you notify us as soon as possible so that we can make the appointment slot available to another client.',
    ],
  },
  {
    title: '6. Late Arrivals Policy — GEE PALACE SPA',
    body: 'At Gee Palace Spa, we value your time and are committed to providing every client with a comfortable, attentive experience.',
    bullets: [
      'We recommend arriving 5–10 minutes before your scheduled appointment to allow time to settle in.',
      'A 15-minute grace period is allowed for late arrivals.',
      'If you expect to arrive late, please contact us as soon as possible.',
      "Arrivals more than 15 minutes late may require an adjustment to the service, depending on the remaining time and the day's schedule.",
      'If there is not enough time to complete your treatment properly, we may need to offer you another available appointment.',
      'Any change to the service, price or appointment arrangement will be discussed with you before proceeding.',
      'Repeated or unexplained late arrivals may affect our ability to accommodate future appointment requests.',
    ],
    closing: [
      'We appreciate your understanding and consideration for our team and other clients.',
    ],
  },
  {
    title: '7. Payments and Deposits [Client Review Required]',
    body: `CLIENT POLICY REVIEW REQUIRED: Clarify accepted payment methods (e.g., M-Pesa, card, cash), whether booking deposits apply to selected services, and refund or credit terms approved by ${BUSINESS_CONFIG.officialName}.`,
  },
  {
    title: '8. Service Conditions',
    body: `All treatments are subject to suitability consultation and practitioner availability. Guests are encouraged to disclose relevant skin sensitivities, allergies, or health considerations prior to service commencement so ${BUSINESS_CONFIG.officialName} can advise safely.`,
  },
  {
    title: '9. Customer Responsibilities',
    body: `Guests agree to provide accurate contact information when submitting appointment requests, communicate schedule changes promptly, and treat salon staff and fellow guests with courtesy inside the sanctuary.`,
  },
  {
    title: '10. Business Contact Information',
    body: `Questions regarding these Terms and Conditions may be directed to ${BUSINESS_CONFIG.officialName} at ${BUSINESS_CONFIG.location.streetAddress}, via WhatsApp (${BUSINESS_CONFIG.whatsapp.display}), or by email (${BUSINESS_CONFIG.email.address}).`,
  },
];

export function TermsPage() {
  return (
    <PageTransition>
      <PageSeo
        title={`Terms and Conditions — ${BUSINESS_CONFIG.officialName}`}
        description={`Review website usage, appointment request, confirmation, cancellation, rescheduling, late arrivals, and service terms for ${BUSINESS_CONFIG.officialName}.`}
        path="/terms"
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#c80d62] via-[#9e084c] to-[#3d1047] py-14 sm:py-20 border-b-4 border-[#f5bccb] text-white">
        <PerfumeBubbleField density="lush" variant="onDark" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 space-y-4">
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#fcebf0]">
            <span>Legal</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-white">{BUSINESS_CONFIG.officialName}</span>
          </div>
          <h1 className="font-editorial text-5xl sm:text-6xl font-semibold text-white leading-[1.08]">
            <BubblyWord variant="onDark" className="text-5xl sm:text-6xl">Terms</BubblyWord>{' '}
            <span className="font-normal text-[#fcebf0]">&amp;</span>{' '}
            <HandwrittenWord variant="onDark" className="text-6xl sm:text-8xl font-normal">Conditions</HandwrittenWord>
          </h1>
          <SwirlSparkleDoodle className="w-28 h-9 opacity-90" color="#FCEBF0" />
          <p className="text-sm sm:text-base text-[#fcebf0] leading-relaxed">
            Operational terms, cancellation, rescheduling, and late arrivals policies for {BUSINESS_CONFIG.officialName}.
            Sections marked <strong>[Client Review Required]</strong> await business owner approval of specific deposit
            policies.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#fdf5f8] py-14 sm:py-20">
        <PerfumeBubbleField density="lush" variant="onLight" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 space-y-10 bg-white border-2 border-[#f5bccb] p-8 sm:p-12 shadow-xs">
          {TERMS_SECTIONS.map((section) => (
            <article key={section.title} className="pb-8 border-b border-[#fcebf0] last:border-b-0 space-y-3">
              <h2 className="font-editorial text-2xl font-semibold text-[#3d1047]">{section.title}</h2>
              <p className="text-sm sm:text-base text-[#5e2b66] leading-relaxed">{section.body}</p>
              {section.bullets && (
                <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-[#5e2b66] leading-relaxed marker:text-[#c80d62]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              {section.closing &&
                section.closing.map((line) => (
                  <p key={line} className="text-sm sm:text-base text-[#5e2b66] leading-relaxed">
                    {line}
                  </p>
                ))}
            </article>
          ))}

          <div className="bg-[#3d1047] border border-[#c3abd8] p-6 flex flex-wrap items-center justify-between gap-4 text-white">
            <p className="text-xs text-[#efe4fa]">Need clarification before requesting an appointment?</p>
            <Link
              to="/contact"
              className="px-5 py-2 rounded-full bg-[#f5bccb] text-[#3d1047] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white transition-colors"
            >
              Visit Contact Page
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
