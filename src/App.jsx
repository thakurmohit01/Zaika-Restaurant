import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PhulkariDivider from './components/PhulkariDivider';
import SignatureDishes from './components/SignatureDishes';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import BookingSection from './components/BookingSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import VisitSection from './components/VisitSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-turmeric focus:text-charcoal focus:px-4 focus:py-3 focus:rounded-lg focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div className="phulkari-top-trim" aria-hidden="true" />

      {/* 1. Sticky Navbar */}
      <Navbar />

      <main id="main-content">
        {/* 2. Hero */}
        <Hero />

        <PhulkariDivider className="my-2" />

        {/* 3. Signature Dishes */}
        <SignatureDishes />

        <PhulkariDivider />

        {/* 4. Interactive Menu */}
        <MenuSection />

        <PhulkariDivider />

        {/* 5. About */}
        <AboutSection />

        <PhulkariDivider />

        {/* 6. Book a Table */}
        <BookingSection />

        <PhulkariDivider className="mt-2" />

        {/* 7. Gallery with Lightbox */}
        <GallerySection />

        <PhulkariDivider />

        {/* 8. Guest Reviews */}
        <ReviewsSection />

        <PhulkariDivider />

        {/* 9. Visit Us & Embedded Map */}
        <VisitSection />
      </main>

      {/* 10. Footer + Floating WhatsApp & Sticky Mobile Call */}
      <Footer />
      <FloatingActions />
    </>
  );
}
