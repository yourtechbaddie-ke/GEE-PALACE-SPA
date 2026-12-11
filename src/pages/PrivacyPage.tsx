import { Link } from 'react-router-dom';
import { BUSINESS_CONFIG } from '@/src/config/business';
import { PageSeo } from '@/src/components/seo/PageSeo';
import { PageTransition } from '@/src/components/ui/MotionReveal';
import { BubblyWord, HandwrittenWord } from '@/src/components/decor/EditorialDisplayText';
import { PerfumeBubbleField } from '@/src/components/decor/PerfumeElements';
import { SwirlSparkleDoodle } from '@/src/components/decor/CuteDoodles';

const PRIVACY_SECTIONS = [
  {
    title: '1. Overview & Kenyan Data Protection Context',
    body: `This Privacy Policy outlines how ${BUSINESS_CONFIG.officialName} collects, uses, and protects personal information provided through this website, framed within the principles of Kenya's Data Protection Act, 2019. LEGAL REVIEW REQUIRED: This draft does not constitute formal legal compliance certification until reviewed by qualified legal counsel and approved by ${BUSINESS_CONFIG.officialName}.`,
  },
  {
    title: '2. Personal Data We Collect',
    body: `We collect only the personal details you voluntarily submit through our booking and contact forms, including your full name, phone or WhatsApp number, email address, selected service, preferred appointment date and time, and any optional notes or inquiry messages you choose to share.`,
  },
  {
    title: '3. Booking & Contact Information Usage',
    body: `Information submitted via the Appointment Request form or Contact form is used strictly to evaluate appointment availability, respond to your inquiry, prepare your appointment request summary, and communicate with you regarding your requested visit to ${BUSINESS_CONFIG.officialName}.`,
  },
  {
    title: '4. Purpose & Lawful Basis of Processing',
    body: `Personal data is processed on the basis of your explicit submission/consent and to take pre-booking steps at your request prior to confirming a beauty or spa appointment. We do not sell, rent, or trade guest personal information to third-party marketers.`,
  },
  {
    title: '5. WhatsApp Communications',
    body: `When you choose to send a prepared appointment request via WhatsApp, your message text is transmitted through WhatsApp (operated by Meta Platforms) subject to WhatsApp's own privacy notice and terms. You may review and edit the prepared message inside WhatsApp before sending it.`,
  },
  {
    title: '6. Email Communications & Third-Party Integrations',
    body: `When server-side email notifications are active, booking and contact submissions are transmitted securely to ${BUSINESS_CONFIG.officialName} via our email delivery service provider (such as Resend) and hosted web infrastructure. Only authorized personnel responsible for managing appointments and client inquiries access these communications.`,
  },
  {
    title: '7. Data Retention [Client & Legal Review Required]',
    body: `CLIENT & LEGAL REVIEW REQUIRED: Specify the exact duration ${BUSINESS_CONFIG.officialName} retains booking correspondence and client records in accordance with operational needs and applicable Kenyan regulations.`,
  },
  {
    title: '8. Data Security',
    body: `We apply reasonable technical and organizational safeguards, including HTTPS encryption in transit, server-side input validation, and protected server-side storage of API credentials, to reduce the risk of unauthorized access or disclosure.`,
  },
  {
    title: '9. Your Privacy Rights',
    body: `Under Kenya's Data Protection Act, 2019 (where applicable), individuals generally have rights to be informed of data use, request access to personal data held, request correction of inaccurate records, object to certain processing, or request deletion where no overriding lawful basis requires retention.`,
  },
  {
    title: '10. Privacy Enquiries [Client Review Required]',
    body: `CLIENT REVIEW REQUIRED: Confirm the designated privacy contact person for ${BUSINESS_CONFIG.officialName} at ${BUSINESS_CONFIG.location.streetAddress}, reachable via email at ${BUSINESS_CONFIG.email.address} or WhatsApp at ${BUSINESS_CONFIG.whatsapp.display}.`,
  },
];

export function PrivacyPage() {
  return (
    <PageTransition>
      <PageSeo
        title={`Privacy Policy — ${BUSINESS_CONFIG.officialName}`}
        description={`Read how ${BUSINESS_CONFIG.officialName} handles booking details, WhatsApp messages, email notifications, and privacy rights under Kenyan data protection principles.`}
        path="/privacy"
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#c80d62] via-[#9e084c] to-[#3d1047] py-14 sm:py-20 border-b-4 border-[#f5bccb] text-white">
        <PerfumeBubbleField density="lush" variant="onDark" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 space-y-4">
          <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#fcebf0]">
            <span>Privacy</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-white">{BUSINESS_CONFIG.officialName}</span>
          </div>
          <h1 className="font-editorial text-5xl sm:text-6xl font-semibold text-white leading-[1.08]">
            <BubblyWord variant="onDark" className="text-5xl sm:text-6xl">Privacy</BubblyWord>{' '}
            <HandwrittenWord variant="onDark" className="text-6xl sm:text-8xl font-normal">Policy</HandwrittenWord>
          </h1>
          <SwirlSparkleDoodle className="w-28 h-9 opacity-90" color="#FCEBF0" />
          <p className="text-sm sm:text-base text-[#fcebf0] leading-relaxed">
            Prepared within the context of Kenya&apos;s Data Protection Act, 2019 for {BUSINESS_CONFIG.officialName}.
            Sections marked <strong>[Client &amp; Legal Review Required]</strong> require verification prior to final
            publication.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#fdf5f8] py-14 sm:py-20">
        <PerfumeBubbleField density="lush" variant="onLight" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 space-y-10 bg-white border-2 border-[#c3abd8] p-8 sm:p-12 shadow-xs">
          {PRIVACY_SECTIONS.map((section) => (
            <article key={section.title} className="pb-8 border-b border-[#fcebf0] last:border-b-0 space-y-2.5">
              <h2 className="font-editorial text-2xl font-semibold text-[#3d1047]">{section.title}</h2>
              <p className="text-sm sm:text-base text-[#5e2b66] leading-relaxed">{section.body}</p>
            </article>
          ))}

          <div className="bg-[#3d1047] border border-[#c3abd8] p-6 flex flex-wrap items-center justify-between gap-4 text-white">
            <p className="text-xs text-[#efe4fa]">Have a question about your booking data?</p>
            <Link
              to="/contact"
              className="px-5 py-2 rounded-full bg-[#f5bccb] text-[#3d1047] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white transition-colors"
            >
              Contact {BUSINESS_CONFIG.officialName}
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
