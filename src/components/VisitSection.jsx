import { BUSINESS_DETAILS } from '../data/restaurantData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function VisitSection() {
  const revealRef = useScrollReveal();

  return (
    <section
      id="contact"
      ref={revealRef}
      className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-on-scroll"
      aria-labelledby="visit-heading"
    >
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
          Find Us in Shimla
        </span>
        <h2
          id="visit-heading"
          className="font-heading text-3xl sm:text-4xl font-bold text-charcoal mt-2"
        >
          Visit {BUSINESS_DETAILS.name}
        </h2>
        <p className="text-sm sm:text-base text-charcoal-muted mt-2.5">
          Conveniently located on Circular Road in Longwood — drop by for lunch, dinner or a
          late-night feast.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Contact Details Card */}
        <div className="lg:col-span-5 bg-cream-card rounded-3xl border border-wood-light/80 shadow-dhaba p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-6">
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-maroon/10 text-maroon flex items-center justify-center shrink-0 mt-0.5">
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
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-wood">
                  Address
                </h3>
                <p className="text-base font-medium text-charcoal mt-1 leading-relaxed">
                  {BUSINESS_DETAILS.address}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-maroon/10 text-maroon flex items-center justify-center shrink-0 mt-0.5">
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
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-wood">Phone</h3>
                <p className="mt-1">
                  <a
                    href={`tel:${BUSINESS_DETAILS.phoneTel}`}
                    className="text-lg font-bold text-maroon hover:underline"
                  >
                    {BUSINESS_DETAILS.phoneDisplay}
                  </a>
                </p>
                <p className="text-xs text-charcoal-muted mt-0.5">
                  Tap to call for directions or large group bookings
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-maroon/10 text-maroon flex items-center justify-center shrink-0 mt-0.5">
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
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-wood">
                  Opening Hours
                </h3>
                <p className="text-base font-semibold text-charcoal mt-1">
                  {BUSINESS_DETAILS.hours}
                </p>
                <p className="text-xs text-charcoal-muted mt-0.5">{BUSINESS_DETAILS.priceRange}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-wood-light/60 flex flex-col sm:flex-row gap-3">
            <a
              href={BUSINESS_DETAILS.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-maroon text-cream font-semibold text-sm sm:text-base shadow hover:bg-maroon-dark transition-colors"
            >
              <svg
                className="w-5 h-5 text-turmeric"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
              Get Directions
            </a>
            <a
              href={`tel:${BUSINESS_DETAILS.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl border border-wood-light bg-cream text-charcoal font-semibold text-sm sm:text-base hover:bg-cream-warm transition-colors"
            >
              Call Us
            </a>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-wood-light/80 shadow-dhaba min-h-[320px] sm:min-h-[400px] bg-cream-warm">
          <iframe
            title="Google Map showing Zaika Shimla on Circular Road, Longwood, Shimla"
            src={BUSINESS_DETAILS.mapsEmbedUrl}
            className="w-full h-full min-h-[320px] sm:min-h-[400px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
