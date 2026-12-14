import { SIGNATURE_DISHES } from '../data/restaurantData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import VegDot from './VegDot';

export default function SignatureDishes() {
  const revealRef = useScrollReveal();

  return (
    <section
      ref={revealRef}
      className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-on-scroll"
      aria-labelledby="signature-heading"
    >
      <div className="text-center max-w-2xl mx-auto mb-11">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
          From Our Kitchen
        </span>
        <h2
          id="signature-heading"
          className="font-heading text-3xl sm:text-4xl font-bold text-charcoal mt-2"
        >
          Signature Dishes
        </h2>
        <p className="text-sm sm:text-base text-charcoal-muted mt-3">
          Hearty North Indian classics crafted with freshly ground spices, rich dairy and
          traditional tandoor heat.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SIGNATURE_DISHES.map((dish) => (
          <article
            key={dish.id}
            className="group bg-cream-card rounded-2xl overflow-hidden border border-wood-light/70 shadow-dhaba hover:shadow-dhabaHover transition-all duration-300 flex flex-col"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-wood-dark/10">
              {/* REPLACE IMAGE: Update SIGNATURE_DISHES in src/data/restaurantData.js with Zaika Shimla's own photos (with owner's permission) */}
              <img
                src={dish.image}
                alt={dish.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span
                className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide shadow ${dish.badgeStyle}`}
              >
                {dish.badge}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="font-heading text-xl font-bold text-charcoal">{dish.name}</h3>
                  <VegDot veg={dish.veg} />
                </div>
                <p className="text-sm text-charcoal-muted leading-relaxed">{dish.description}</p>
              </div>

              {/* REPLACE PRICE: Sample price placeholder — confirm exact menu price with owner */}
              <div className="mt-4 pt-3.5 border-t border-wood-light/50 flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-wood font-medium">
                  Sample Price
                </span>
                <span className="text-lg font-bold text-maroon">₹{dish.price}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
