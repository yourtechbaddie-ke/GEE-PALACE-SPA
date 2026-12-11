import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/src/config/business';
import { SparkleDiamond } from '@/src/components/decor/GlossyOrnaments';
import { CuteDaisyFlower, SwirlSparkleDoodle } from '@/src/components/decor/CuteDoodles';
import { BrandLogo } from '@/src/components/ui/BrandLogo';

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_ROUTES = [
  { label: 'Home', path: '/', note: 'the sanctuary' },
  { label: 'About', path: '/about', note: 'our story' },
  { label: 'Services', path: '/services', note: 'rituals & care' },
  { label: 'Gallery', path: '/gallery', note: 'beauty looks' },
  { label: 'Book an Appointment', path: '/booking', note: 'reserve your time' },
  { label: 'Reviews', path: '/reviews', note: 'client love' },
  { label: 'Contact', path: '/contact', note: 'visit & connect' },
];

const LEGAL_ROUTES = [
  { label: 'Terms and Conditions', path: '/terms' },
  { label: 'Privacy Policy', path: '/privacy' },
];

export function FullscreenMenu({ isOpen, onClose }: FullscreenMenuProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#34102d]/22 backdrop-blur-[4px] flex justify-end"
        >
          {/* Translucent frosted-glass Eggplant luxury overlay drawer — keeps the page visible behind it */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg h-full bg-[#3d1047]/88 backdrop-blur-2xl border-l border-[#f5bccb]/40 shadow-[-24px_0_64px_rgba(42,9,50,0.4)] overflow-y-auto flex flex-col justify-between px-6 sm:px-9 py-6 text-white"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#f5bccb]/25">
              <Link to="/" onClick={onClose} className="focus-visible:outline-2">
                <BrandLogo compact tone="onDark" />
              </Link>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fcebf0] border border-[#f5bccb] text-xs font-semibold tracking-[0.16em] uppercase text-[#3d1047] hover:bg-white transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="py-7 space-y-8 flex-1">
              <nav aria-label="Overlay navigation" className="space-y-1.5">
                {MENU_ROUTES.map((item, idx) => {
                  const isActive = pathname === item.path;
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.03 * idx, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        to={item.path}
                        onClick={onClose}
                        className={`group flex items-baseline justify-between gap-3 py-2 border-b border-[#c3abd8]/25 transition-colors ${
                          isActive ? 'text-[#f5bccb]' : 'text-white hover:text-[#f5bccb]'
                        }`}
                      >
                        <div className="flex items-baseline gap-3.5">
                          <span className="text-[11px] tabular-nums text-[#c3abd8] w-5">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight">
                            {item.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-script text-xl sm:text-2xl text-[#f5bccb] opacity-80 group-hover:opacity-100 transition-opacity">
                            {item.note}
                          </span>
                          {isActive && <SparkleDiamond className="w-3.5 h-3.5 shrink-0" color="#f5bccb" />}
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Translucent Azalea Booking Card with Lighter-Shade Button */}
              <div className="bg-[#c80d62]/90 backdrop-blur-md border border-[#f5bccb]/70 p-6 shadow-[0_14px_34px_rgba(42,9,50,0.35)] relative">
                <div className="flex items-center justify-between">
                  <SwirlSparkleDoodle className="w-20 h-8" color="#FCEBF0" />
                  <CuteDaisyFlower className="w-6 h-6 opacity-90" petalColor="#FFFFFF" />
                </div>
                <p className="font-script text-3xl text-[#fcebf0] mt-1">{BUSINESS_CONFIG.tagline}</p>
                <p className="text-xs text-[#fcebf0]/95 leading-relaxed mt-2">
                  Ready to unwind? Reserve your preferred treatment online or reach {BUSINESS_CONFIG.officialName} in{' '}
                  {BUSINESS_CONFIG.location.streetAddress}.
                </p>

                <div className="mt-4">
                  <Link
                    to="/booking"
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-[#fcebf0] text-[#3d1047] border border-white text-xs font-semibold tracking-[0.16em] uppercase hover:bg-white transition-colors shadow-[0_10px_22px_rgba(42,9,50,0.28)]"
                  >
                    <span>Book an Appointment</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-4 pt-3.5 border-t border-[#f5bccb]/35 text-[11px] text-[#fcebf0] space-y-1">
                  <p>
                    <span className="font-semibold text-white">WhatsApp:</span>{' '}
                    {BUSINESS_CONFIG.whatsapp.display}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Email:</span> {BUSINESS_CONFIG.email.address}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Location:</span>{' '}
                    {BUSINESS_CONFIG.location.streetAddress}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Legal Row */}
            <div className="pt-4 border-t border-[#f5bccb]/25 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#efe4fa]">
              <p>© {new Date().getFullYear()} {BUSINESS_CONFIG.officialName}</p>
              <div className="flex items-center gap-4">
                {LEGAL_ROUTES.map((legal) => (
                  <Link
                    key={legal.path}
                    to={legal.path}
                    onClick={onClose}
                    className={`hover:text-[#f5bccb] transition-colors ${
                      pathname === legal.path ? 'text-[#f5bccb] font-medium' : ''
                    }`}
                  >
                    {legal.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
