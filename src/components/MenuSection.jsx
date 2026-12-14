import { useMemo, useState } from 'react';
import { BUSINESS_DETAILS, MENU_CATEGORIES, MENU_ITEMS } from '../data/restaurantData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import VegDot from './VegDot';

const DIET_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg', veg: true },
  { id: 'nonveg', label: 'Non-Veg', veg: false },
];

export default function MenuSection() {
  const revealRef = useScrollReveal();
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0]);
  const [activeDiet, setActiveDiet] = useState('all');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (item.category !== activeCategory) return false;
      if (activeDiet === 'veg') return item.veg === true;
      if (activeDiet === 'nonveg') return item.veg === false;
      return true;
    });
  }, [activeCategory, activeDiet]);

  return (
    <section
      id="menu"
      ref={revealRef}
      className="py-14 sm:py-20 bg-cream-warm/55 border-y border-wood-light/50 reveal-on-scroll"
      aria-labelledby="menu-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
            Explore Our Offerings
          </span>
          <h2
            id="menu-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-charcoal mt-2"
          >
            Our Menu
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted mt-2.5">
            Punjabi, Mughlai, Chinese &amp; Biryani favourites · Average meal{' '}
            <strong className="text-charcoal">{BUSINESS_DETAILS.priceRange}</strong>
          </p>
        </div>

        {/* Category Tabs + Veg / Non-Veg Dietary Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={
                    isSelected
                      ? 'shrink-0 min-h-[44px] px-5 py-2.5 rounded-xl bg-maroon text-cream font-semibold text-sm shadow-sm transition-all'
                      : 'shrink-0 min-h-[44px] px-5 py-2.5 rounded-xl bg-cream-card border border-wood-light/80 text-charcoal font-medium text-sm hover:bg-cream-warm transition-all'
                  }
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-start lg:justify-end">
            <div
              className="inline-flex items-center p-1 rounded-xl bg-cream-card border border-wood-light/80 shadow-sm"
              role="group"
              aria-label="Dietary filter"
            >
              {DIET_OPTIONS.map((opt) => {
                const selected = activeDiet === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveDiet(opt.id)}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm transition-colors inline-flex items-center gap-1.5 ${
                      selected
                        ? 'bg-charcoal text-cream font-semibold'
                        : 'text-charcoal font-medium hover:bg-cream-warm'
                    }`}
                  >
                    {typeof opt.veg === 'boolean' && <VegDot veg={opt.veg} size="sm" />}
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5" aria-live="polite">
          {filteredItems.length === 0 ? (
            <div className="md:col-span-2 bg-cream-card rounded-2xl border border-wood-light/70 p-8 text-center">
              <p className="font-heading text-lg font-bold text-charcoal">
                No {activeDiet === 'nonveg' ? 'Non-Veg' : 'Veg'} items in {activeCategory}
              </p>
              <p className="text-sm text-charcoal-muted mt-1">
                Switch filter to &ldquo;All&rdquo; or explore another category.
              </p>
            </div>
          ) : (
            filteredItems.map((item) => (
              <article
                key={item.id}
                className="bg-cream-card rounded-2xl border border-wood-light/75 p-4 sm:p-5 shadow-sm hover:shadow-dhaba transition-shadow flex items-start justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center flex-wrap gap-2 mb-1">
                    <VegDot veg={item.veg} />
                    <h3 className="font-heading text-lg font-bold text-charcoal leading-snug">
                      {item.name}
                    </h3>
                    {item.tag && (
                      <span className="px-2 py-0.5 rounded-md bg-turmeric/25 text-wood-dark text-[11px] font-semibold">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed mt-1">
                    {item.description}
                  </p>
                </div>
                <div className="font-bold text-base sm:text-lg text-maroon shrink-0 pt-0.5">
                  ₹{item.price}
                </div>
              </article>
            ))
          )}
        </div>

        <p className="text-center text-xs text-charcoal-muted mt-8">
          * Sample menu &amp; prices shown for preview. Ask our team about daily specials and spice
          customization.
        </p>
      </div>
    </section>
  );
}
