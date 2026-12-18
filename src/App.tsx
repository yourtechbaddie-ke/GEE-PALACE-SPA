import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Header } from '@/src/components/layout/Header';
import { FullscreenMenu } from '@/src/components/layout/FullscreenMenu';
import { Footer } from '@/src/components/layout/Footer';
import { BeautyCursor } from '@/src/components/decor/BeautyCursor';
import { KawaiiKittyDollsOverlay } from '@/src/components/decor/KittyDollsOverlay';
import { ScrollProgressRibbon } from '@/src/components/ui/MotionReveal';
import { ErrorBoundary } from '@/src/components/ui/ErrorBoundary';
import { HomePage } from '@/src/pages/HomePage';
import { AboutPage } from '@/src/pages/AboutPage';
import { ServicesPage } from '@/src/pages/ServicesPage';
import { GalleryPage } from '@/src/pages/GalleryPage';
import { BookingPage } from '@/src/pages/BookingPage';
import { ReviewsPage } from '@/src/pages/ReviewsPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { TermsPage } from '@/src/pages/TermsPage';
import { PrivacyPage } from '@/src/pages/PrivacyPage';
import { BUSINESS_CONFIG } from '@/src/config/business';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="py-24 px-6 text-center max-w-xl mx-auto space-y-5">
      <p className="font-script text-4xl text-[#c80d62]">Page not found</p>
      <h1 className="font-editorial text-4xl font-semibold text-[#34102d]">
        Return to {BUSINESS_CONFIG.officialName}
      </h1>
      <p className="text-sm text-[#683b5c]">
        The page you requested could not be found. Explore our services or return to the homepage.
      </p>
      <div className="pt-2">
        <Link
          to="/"
          className="inline-flex items-center px-7 py-3.5 rounded-full bg-[#c80d62] text-white text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#9e084c] transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}

function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const mainRef = useRef<HTMLElement>(null);
  const [mainHeight, setMainHeight] = useState(3200);

  useEffect(() => {
    const node = mainRef.current;
    if (!node) return;
    const updateHeight = () => {
      if (node.scrollHeight > 0) {
        setMainHeight(node.scrollHeight);
      }
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(node);
    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#fdf5f8] text-[#34102d]">
      <ScrollToTop />
      <ScrollProgressRibbon />
      <BeautyCursor />
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <FullscreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <main ref={mainRef} className="flex-1 relative overflow-x-clip">
        {!isHomePage && <KawaiiKittyDollsOverlay containerHeight={mainHeight} />}
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/testimonials" element={<Navigate to="/reviews" replace />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}
