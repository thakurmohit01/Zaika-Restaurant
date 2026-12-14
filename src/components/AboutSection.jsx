import { BUSINESS_DETAILS } from '../data/restaurantData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function AboutSection() {
  const revealRef = useScrollReveal();

  return (
    <section
      id="about"
      ref={revealRef}
      className="py-14 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal-on-scroll"
      aria-labelledby="about-heading"
    >
      <div className="bg-cream-card rounded-3xl border border-wood-light/80 shadow-dhaba p-6 sm:p-10 lg:p-12 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-maroon via-turmeric to-wood"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Narrative */}
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
              Our Story &amp; Hospitality
            </span>
            <h2
              id="about-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-charcoal mt-2 mb-5"
            >
              Warm Punjabi Hospitality on Circular Road
            </h2>
            <p className="text-sm sm:text-base text-charcoal/90 leading-relaxed mb-4">
              Tucked along Longwood&rsquo;s scenic Circular Road,{' '}
              <strong>{BUSINESS_DETAILS.name}</strong> brings the generous spirit and bold,
              comforting flavours of a traditional Punjabi kitchen to the hills. From our
              much-loved, slow-simmered Butter Chicken and smoky tandoor breads to fragrant biryanis
              and Indo-Chinese favourites, every dish is cooked fresh to order.
            </p>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              We take pride in offering a clean, relaxed and welcoming dining environment paired
              with attentive, professional service — whether you are stopping in for a hearty family
              meal after exploring Shimla or craving piping-hot parathas and curry late into the
              night.
            </p>
          </div>

          {/* 3 Icon Stats */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-cream/85 border border-wood-light/70">
              <div className="w-12 h-12 rounded-xl bg-turmeric/20 text-maroon flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <div>
                <p className="font-heading text-xl font-bold text-charcoal">
                  {BUSINESS_DETAILS.rating} ★ Rating
                </p>
                <p className="text-xs text-charcoal-muted">
                  Trusted across {BUSINESS_DETAILS.reviewCount} Google reviews
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-cream/85 border border-wood-light/70">
              <div className="w-12 h-12 rounded-xl bg-maroon/10 text-maroon flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6"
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
                <p className="font-heading text-xl font-bold text-charcoal">Open till 2 AM</p>
                <p className="text-xs text-charcoal-muted">
                  Serving fresh meals daily, lunch to late night
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-cream/85 border border-wood-light/70">
              <div className="w-12 h-12 rounded-xl bg-wood/15 text-wood-dark flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
                  />
                </svg>
              </div>
              <div>
                <p className="font-heading text-xl font-bold text-charcoal">
                  Pure Punjabi Flavours
                </p>
                <p className="text-xs text-charcoal-muted">
                  Authentic spices, tandoor &amp; Mughlai recipes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
