import { BUSINESS_DETAILS, SAMPLE_REVIEWS } from '../data/restaurantData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const REVIEW_HIGHLIGHTS = [
  '✨ Great Flavour',
  '🍛 Popular Butter Chicken',
  '🤝 Professional Service',
  '🌿 Clean Environment',
];

export default function ReviewsSection() {
  const revealRef = useScrollReveal();

  return (
    <section
      id="reviews"
      ref={revealRef}
      className="py-14 sm:py-20 bg-cream-warm/50 border-y border-wood-light/50 reveal-on-scroll"
      aria-labelledby="reviews-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
            Guest Feedback
          </span>
          <h2
            id="reviews-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-charcoal mt-2"
          >
            What Guests Love About Zaika
          </h2>
        </div>

        {/* Rating Summary Card */}
        <div className="bg-cream-card rounded-3xl border border-wood-light/80 shadow-dhaba p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="px-6 py-4 rounded-2xl bg-maroon text-cream flex flex-col items-center justify-center min-w-[120px]">
              <span className="font-heading text-4xl font-bold leading-none">
                {BUSINESS_DETAILS.rating}
              </span>
              <div
                className="flex items-center gap-0.5 text-turmeric mt-2"
                aria-label={`${BUSINESS_DETAILS.rating} out of 5 stars`}
              >
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span className="opacity-50">★</span>
              </div>
            </div>
            <div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-charcoal">
                {BUSINESS_DETAILS.reviewCount} Google Reviews
              </h3>
              <p className="text-sm text-charcoal-muted mt-1 max-w-md">
                Guests consistently highlight our authentic North Indian flavours, popular butter
                chicken, clean dining space and professional service.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center md:justify-end gap-2 max-w-md">
            {REVIEW_HIGHLIGHTS.map((pill) => (
              <span
                key={pill}
                className="px-3.5 py-1.5 rounded-full bg-cream border border-wood-light text-xs font-semibold text-charcoal"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* PLACEHOLDER REVIEWS: Update SAMPLE_REVIEWS in src/data/restaurantData.js with real Google reviews before going live */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAMPLE_REVIEWS.map((rev) => {
            const stars = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);
            return (
              <article
                key={rev.id}
                className="bg-cream-card rounded-2xl border border-wood-light/80 p-6 shadow-dhaba flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="text-turmeric-dark text-base tracking-wider"
                      aria-label={`${rev.rating} out of 5 stars`}
                    >
                      {stars}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-cream-warm text-wood-dark text-[11px] font-semibold">
                      {rev.tag}
                    </span>
                  </div>
                  <p className="text-sm text-charcoal/90 leading-relaxed">{rev.comment}</p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-wood-light/50 flex items-center justify-between text-xs text-charcoal-muted">
                  <span className="font-semibold text-charcoal">{rev.reviewer}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
