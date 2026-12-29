import { useState, useEffect } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { PROPERTY_INFO } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Rooms & Services', href: '#rooms' },
  { label: 'Location', href: '#location' },
  { label: 'Reviews', href: '#reviews' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E3DE] bg-[#F9F8F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="font-serif text-xl font-semibold tracking-tight text-[#1C1B19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F4A38] rounded-sm"
        >
          {PROPERTY_INFO.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1F4A38] hover:underline underline-offset-4 decoration-[#1F4A38]/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F4A38] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary call action + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={PROPERTY_INFO.phoneHref}
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#1F4A38] px-3.5 sm:px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#163629] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4A38] tabular-nums"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">Call Now · {PROPERTY_INFO.phoneDisplay}</span>
            <span className="lg:hidden">Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#E5E3DE] bg-white text-[#1C1B19] transition-colors hover:bg-[#F1EFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4A38]"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E5E3DE] bg-white px-4 py-3"
        >
          <div className="flex flex-col divide-y divide-[#F1EFEA]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-[#1C1B19] transition-colors hover:text-[#1F4A38]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 pb-1 text-xs text-[#57534E] tabular-nums">
              Inquiry phone: {PROPERTY_INFO.phoneDisplay} · {PROPERTY_INFO.inquiryHours}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
