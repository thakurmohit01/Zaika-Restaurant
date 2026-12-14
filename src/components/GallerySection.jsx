import { useCallback, useEffect, useRef, useState } from 'react';
import { GALLERY_IMAGES } from '../data/restaurantData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function GallerySection() {
  const revealRef = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const isOpen = activeIndex !== null;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    if (lastTriggerRef.current) {
      lastTriggerRef.current.focus();
    }
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % GALLERY_IMAGES.length));
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    if (closeBtnRef.current) closeBtnRef.current.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeLightbox, showPrev, showNext]);

  const currentItem = isOpen ? GALLERY_IMAGES[activeIndex] : null;

  return (
    <>
      <section
        id="gallery"
        ref={revealRef}
        className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-on-scroll"
        aria-labelledby="gallery-heading"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
            A Feast for the Senses
          </span>
          <h2
            id="gallery-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-charcoal mt-2"
          >
            Gallery
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted mt-2.5">
            Glimpses of our Punjabi plates, tandoor specials and warm dining room. Tap any photo to
            enlarge.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {GALLERY_IMAGES.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget;
                setActiveIndex(idx);
              }}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-wood-dark/10 border border-wood-light/70 shadow-dhaba text-left focus:outline-none"
              aria-label={`Enlarge photo: ${img.caption}`}
            >
              {/* REPLACE IMAGE: Update GALLERY_IMAGES in src/data/restaurantData.js with Zaika Shimla's own photos (with owner's permission) */}
              <img
                src={img.thumb}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-transparent text-cream text-sm font-medium">
                {img.caption}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {isOpen && currentItem && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/95 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 min-w-[48px] min-h-[48px] rounded-full bg-cream/15 text-cream hover:bg-cream/25 flex items-center justify-center transition-colors"
            aria-label="Close photo viewer"
          >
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
          </button>

          <button
            type="button"
            onClick={showPrev}
            className="absolute left-3 sm:left-6 min-w-[48px] min-h-[48px] rounded-full bg-cream/15 text-cream hover:bg-cream/25 flex items-center justify-center transition-colors"
            aria-label="Previous photo"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <figure className="max-w-4xl w-full flex flex-col items-center">
            <img
              src={currentItem.full}
              alt={currentItem.alt}
              loading="lazy"
              className="max-h-[76vh] w-auto rounded-2xl shadow-2xl border border-cream/20 object-contain"
            />
            <figcaption
              id="lightbox-caption"
              className="mt-4 text-center text-sm sm:text-base text-cream font-medium px-6"
            >
              {currentItem.caption} ({activeIndex + 1} / {GALLERY_IMAGES.length})
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={showNext}
            className="absolute right-3 sm:right-6 min-w-[48px] min-h-[48px] rounded-full bg-cream/15 text-cream hover:bg-cream/25 flex items-center justify-center transition-colors"
            aria-label="Next photo"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
