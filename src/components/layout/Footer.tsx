import { Link } from 'react-router-dom';
import { BUSINESS_CONFIG } from '@/src/config/business';
import { BrandLogo } from '@/src/components/ui/BrandLogo';
import { SatinBow } from '@/src/components/decor/BeautyAccessories';
import { CuteDaisyFlower } from '@/src/components/decor/CuteDoodles';

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#3d1047] to-[#2a0932] border-t-4 border-[#c80d62] text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#f5bccb]/25">
          {/* Brand Column */}
          <div className="md:col-span-5 min-w-0 space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <BrandLogo tone="onDark" size="lg" />
              <SatinBow className="w-9 h-7 opacity-95 shrink-0" />
              <CuteDaisyFlower className="w-7 h-7 opacity-90 shrink-0" petalColor="#F5BCCB" />
            </div>
            <p className="font-script text-4xl text-[#f5bccb]">{BUSINESS_CONFIG.tagline}</p>
            <p className="text-sm text-[#efe4fa] max-w-md leading-relaxed">
              {BUSINESS_CONFIG.officialName} is a boutique beauty and spa sanctuary featuring curated music, movie
              entertainment, and free Wi-Fi while you unwind.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 min-w-0 space-y-3">
            <h3 className="font-editorial text-lg font-semibold text-[#f5bccb]">Explore</h3>
            <ul className="space-y-2 text-sm text-[#efe4fa]">
              <li>
                <Link to="/" className="hover:text-[#f5bccb] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#f5bccb] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#f5bccb] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#f5bccb] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/booking" className="hover:text-[#f5bccb] transition-colors">
                  Book an Appointment
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-[#f5bccb] transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#f5bccb] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="hover:text-[#f5bccb] transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="md:col-span-4 min-w-0 space-y-3">
            <h3 className="font-editorial text-lg font-semibold text-[#f5bccb]">Connect</h3>
            <div className="space-y-2 text-sm text-[#efe4fa]">
              <p>
                <span className="text-white font-medium">Phone: </span>
                {BUSINESS_CONFIG.phone.isConfigured && BUSINESS_CONFIG.phone.telHref ? (
                  <a href={BUSINESS_CONFIG.phone.telHref} className="hover:text-[#f5bccb] underline underline-offset-4">
                    {BUSINESS_CONFIG.phone.display}
                  </a>
                ) : (
                  <span>{BUSINESS_CONFIG.phone.display}</span>
                )}
              </p>
              <p>
                <span className="text-white font-medium">WhatsApp: </span>
                <span>{BUSINESS_CONFIG.whatsapp.display}</span>
              </p>
              <p>
                <span className="text-white font-medium">Email: </span>
                {BUSINESS_CONFIG.email.isConfigured ? (
                  <a
                    href={`mailto:${BUSINESS_CONFIG.email.address}`}
                    className="hover:text-[#f5bccb] underline underline-offset-4 break-all"
                  >
                    {BUSINESS_CONFIG.email.address}
                  </a>
                ) : (
                  <span>{BUSINESS_CONFIG.email.address}</span>
                )}
              </p>
              <p>
                <span className="text-white font-medium">Location: </span>
                <span>{BUSINESS_CONFIG.location.streetAddress}</span>
              </p>
              <div className="pt-1">
                <span className="text-white font-medium block mb-0.5">Opening Hours:</span>
                <ul className="space-y-0.5 text-xs text-[#efe4fa]">
                  {BUSINESS_CONFIG.openingHours.map((row) => (
                    <li key={row.days}>
                      <span className="text-[#f5bccb] font-medium">{row.days}:</span> {row.hours}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#f5bccb]">
              {BUSINESS_CONFIG.socials.map((social) =>
                social.isConfigured && social.url ? (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    {social.label}: {social.handle}
                  </a>
                ) : (
                  <span key={social.id} title={social.handle}>
                    {social.label}: {social.handle}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#c3abd8]">
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.officialName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/terms" className="hover:text-[#f5bccb] transition-colors">
              Terms and Conditions
            </Link>
            <Link to="/privacy" className="hover:text-[#f5bccb] transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
