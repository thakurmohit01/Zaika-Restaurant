import { BUSINESS_DETAILS } from '../data/restaurantData';

const QUICK_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#about', label: 'About Us' },
  { href: '#booking', label: 'Book a Table' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Visit Us' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream pt-12 pb-10 border-t-4 border-turmeric">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-9 border-b border-cream/15">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <p className="font-heading text-2xl font-bold text-turmeric">{BUSINESS_DETAILS.name}</p>
            <p className="font-heading italic text-base text-cream/90 mt-1">
              &ldquo;{BUSINESS_DETAILS.tagline}&rdquo;
            </p>
            <p className="text-xs sm:text-sm text-cream/70 mt-3 max-w-sm leading-relaxed">
              {BUSINESS_DETAILS.cuisine} · {BUSINESS_DETAILS.address}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-turmeric mb-3">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm text-cream/80">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-turmeric transition-colors py-1 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Contact */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-turmeric mb-3">
              Hours &amp; Reservations
            </h3>
            <p className="text-sm text-cream/85">{BUSINESS_DETAILS.hours}</p>
            <p className="text-sm text-cream/75 mt-1">{BUSINESS_DETAILS.priceRange}</p>
            <p className="mt-3">
              <a
                href={`tel:${BUSINESS_DETAILS.phoneTel}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-turmeric hover:underline"
              >
                {BUSINESS_DETAILS.phoneDisplay}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Attribution Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/65">
          <p>
            &copy; {currentYear} {BUSINESS_DETAILS.name}. All rights reserved.
          </p>
          {/* REPLACE ATTRIBUTION: Update BUSINESS_DETAILS.demoAttribution in src/data/restaurantData.js */}
          <p className="text-cream/75">
            Website demo by{' '}
            <span className="text-turmeric font-medium">{BUSINESS_DETAILS.demoAttribution}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
