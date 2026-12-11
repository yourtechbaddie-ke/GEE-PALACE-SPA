import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '@/src/components/ui/BrandLogo';

interface HeaderProps {
  onOpenMenu: () => void;
}

const DESKTOP_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Contact', path: '/contact' },
];

export function Header({ onOpenMenu }: HeaderProps) {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 bg-[#3d1047]/95 backdrop-blur-md border-b border-[#f5bccb]/35 shadow-[0_6px_24px_rgba(42,9,50,0.22)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-18 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <Link to="/" aria-label="GEE PALACE SPA home" className="shrink-0">
          <BrandLogo compact tone="onDark" />
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 text-sm">
          {DESKTOP_LINKS.map((item) => {
            const active = pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  active
                    ? 'text-[#f5bccb] border-[#f5bccb] font-semibold'
                    : 'text-[#efe4fa] border-transparent hover:text-white hover:border-[#c3abd8]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Lighter-shade highlighted Menu & Book Now buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#efe4fa] border border-[#c3abd8] text-xs font-semibold tracking-[0.16em] uppercase text-[#3d1047] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="flex flex-col gap-1 w-3.5" aria-hidden="true">
              <span className="block h-[1.5px] w-full bg-current" />
              <span className="block h-[1.5px] w-2.5 bg-current ml-auto" />
            </span>
            <span>Menu</span>
          </button>

          <Link
            to="/booking"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#f5bccb] text-[#3d1047] border border-white/75 text-xs font-semibold tracking-[0.14em] uppercase hover:bg-white transition-colors whitespace-nowrap shrink-0 shadow-[0_6px_18px_rgba(245,188,203,0.35)]"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}
