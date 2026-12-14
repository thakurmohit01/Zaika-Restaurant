import { BUSINESS_DETAILS } from '../data/restaurantData';

export default function Hero() {
  return (
    <section className="relative min-h-[82vh] sm:min-h-[78vh] flex items-center overflow-hidden bg-charcoal">
      {/* Background Food Image */}
      <div className="absolute inset-0 z-0">
        {/* REPLACE IMAGE: Update BUSINESS_DETAILS.heroImage in src/data/restaurantData.js with Zaika Shimla's own photo (with owner's permission) */}
        <img
          src={BUSINESS_DETAILS.heroImage.src}
          alt={BUSINESS_DETAILS.heroImage.alt}
          loading="lazy"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1D1715] via-[#2B2623]/80 to-[#2B2623]/60"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#2B2623]/85 via-transparent to-[#2B2623]/40"
          aria-hidden="true"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 w-full">
        <div className="max-w-2xl">
          {/* Rating & Late-Night Badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <a
              href="#reviews"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream/95 text-charcoal text-xs sm:text-sm font-semibold shadow-md hover:bg-cream transition-colors"
              aria-label={`Rated ${BUSINESS_DETAILS.rating} stars from ${BUSINESS_DETAILS.reviewCount} Google reviews`}
            >
              <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-turmeric text-charcoal font-bold text-xs">
                {BUSINESS_DETAILS.rating} ★
              </span>
              <span>{BUSINESS_DETAILS.reviewCount} Google reviews</span>
            </a>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-maroon/90 text-cream border border-turmeric/40 text-xs sm:text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-turmeric animate-pulse" aria-hidden="true" />
              {BUSINESS_DETAILS.hours}
            </span>
          </div>

          <p className="text-turmeric font-medium text-xs sm:text-sm uppercase tracking-[0.22em] mb-2">
            Punjabi · North Indian · Mughlai · Chinese · Biryani
          </p>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4.1rem] font-bold text-cream leading-[1.1] tracking-tight mb-4">
            {BUSINESS_DETAILS.name}
          </h1>

          <p className="font-heading italic text-xl sm:text-2xl text-cream-warm/95 mb-5">
            &ldquo;{BUSINESS_DETAILS.tagline}&rdquo;
          </p>

          <p className="text-sm sm:text-base text-cream/85 leading-relaxed mb-8 max-w-xl">
            Slow-simmered makhani gravies, smoky tandoor breads and fragrant dum biryanis served
            warm in a clean, welcoming space on Circular Road, Longwood.{' '}
            <span className="inline-block font-medium text-turmeric-light mt-1 sm:mt-0">
              {BUSINESS_DETAILS.priceRange}.
            </span>
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3.5 rounded-xl bg-turmeric text-charcoal font-bold text-base shadow-lg hover:bg-turmeric-light transition-all active:scale-[0.99]"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Book a Table
            </a>

            <div className="grid grid-cols-2 sm:flex gap-3">
              <a
                href={`tel:${BUSINESS_DETAILS.phoneTel}`}
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3.5 rounded-xl bg-cream/15 backdrop-blur-sm text-cream border border-cream/35 font-semibold text-sm sm:text-base hover:bg-cream/25 transition-colors"
              >
                <svg
                  className="w-4 h-4 text-turmeric shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                Call Now
              </a>

              <a
                href={BUSINESS_DETAILS.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3.5 rounded-xl bg-cream/15 backdrop-blur-sm text-cream border border-cream/35 font-semibold text-sm sm:text-base hover:bg-cream/25 transition-colors"
              >
                <svg
                  className="w-4 h-4 text-turmeric shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Get Directions
              </a>
            </div>
          </div>

          {/* Address Footnote */}
          <p className="mt-7 text-xs sm:text-sm text-cream/75 flex items-center gap-2">
            <svg
              className="w-4 h-4 text-turmeric shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
            <span>{BUSINESS_DETAILS.address}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
