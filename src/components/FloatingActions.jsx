import { BUSINESS_DETAILS } from '../data/restaurantData';
import { buildWhatsAppUrl } from '../utils/bookingUtils';

export default function FloatingActions() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_DETAILS.name}! I have a query about dining / table booking.`
  );

  return (
    <>
      {/* Floating WhatsApp Button (Positioned safely above mobile sticky Call bar) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${BUSINESS_DETAILS.name} on WhatsApp`}
        className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 inline-flex items-center gap-2.5 min-h-[52px] px-4 sm:px-5 rounded-full bg-[#1E7E34] text-white font-semibold text-sm shadow-xl hover:bg-[#19692B] hover:scale-[1.03] active:scale-95 transition-all"
      >
        <svg className="w-6 h-6 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
        </svg>
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>

      {/* Sticky Mobile "Call" Bar (Visible on mobile screens only) */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-cream-card/95 backdrop-blur-md border-t border-wood-light px-4 py-2.5 shadow-[0_-4px_16px_rgba(43,38,35,0.12)]">
        <a
          href={`tel:${BUSINESS_DETAILS.phoneTel}`}
          className="w-full min-h-[46px] rounded-xl bg-maroon text-cream font-semibold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-[0.99]"
        >
          <svg
            className="w-4 h-4 text-turmeric"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          <span>Call Zaika · {BUSINESS_DETAILS.phoneDisplay}</span>
        </a>
      </div>
    </>
  );
}
