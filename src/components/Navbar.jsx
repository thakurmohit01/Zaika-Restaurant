import { useEffect, useState } from 'react';
import { BUSINESS_DETAILS } from '../data/restaurantData';

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-wood-light/60 transition-shadow duration-300 ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3">
          {/* Brand Logo Text */}
          <a
            href="#"
            className="group flex flex-col focus:outline-none rounded-lg py-1"
            aria-label={`${BUSINESS_DETAILS.name} — Back to top`}
          >
            <span className="flex items-center gap-2">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full bg-turmeric ring-2 ring-maroon/30 group-hover:scale-110 transition-transform"
                aria-hidden="true"
              />
              <span className="font-heading text-2xl sm:text-[1.65rem] font-bold tracking-tight text-maroon leading-none">
                {BUSINESS_DETAILS.name}
              </span>
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-wood font-medium pl-[18px] mt-0.5">
              {BUSINESS_DETAILS.shortLocation}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-charcoal hover:text-maroon transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-maroon text-cream font-semibold text-sm shadow-sm hover:bg-maroon-dark transition-all active:scale-[0.98]"
            >
              Book a Table
            </a>
          </nav>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-xl bg-maroon text-cream font-semibold text-xs shadow-sm hover:bg-maroon-dark transition-colors"
            >
              Book a Table
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-wood-light/80 bg-cream-card text-charcoal hover:bg-cream-warm transition-colors"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden border-t border-wood-light/70 bg-cream-card px-4 pt-3 pb-5 shadow-lg"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center min-h-[46px] px-3 rounded-lg text-base font-medium text-charcoal hover:bg-cream-warm hover:text-maroon"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-wood-light/60 flex flex-col gap-2.5">
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center min-h-[48px] w-full rounded-xl bg-maroon text-cream font-semibold text-base shadow-sm"
            >
              Book a Table
            </a>
            <div className="flex items-center justify-between text-xs text-charcoal-muted px-1 pt-1">
              <span>{BUSINESS_DETAILS.hours}</span>
              <a
                href={`tel:${BUSINESS_DETAILS.phoneTel}`}
                className="font-semibold text-maroon underline"
              >
                {BUSINESS_DETAILS.phoneDisplay}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
