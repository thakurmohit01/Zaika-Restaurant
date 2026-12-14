import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BUSINESS_DETAILS,
  OCCASION_OPTIONS,
  SCRIPT_URL,
} from '../data/restaurantData';
import {
  TIME_SLOTS,
  buildBookingWhatsAppMessage,
  buildWhatsAppUrl,
  formatFriendlyDate,
  formatLocalYYYYMMDD,
  getDateBounds,
  isSlotPastForToday,
  normalizeAndValidateIndianPhone,
  sanitizeInput,
} from '../utils/bookingUtils';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function BookingSection() {
  const revealRef = useScrollReveal();
  const { minDate, maxDate } = useMemo(() => getDateBounds(), []);

  const getInitialTime = (targetDate) => {
    const todayStr = formatLocalYYYYMMDD(new Date());
    const isToday = targetDate === todayStr;
    const firstValid = TIME_SLOTS.find((slot) => !(isToday && isSlotPastForToday(slot)));
    return firstValid ? firstValid.value : '';
  };

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(minDate);
  const [time, setTime] = useState(() => getInitialTime(minDate));
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState('None');
  const [notes, setNotes] = useState('');
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [fallbackState, setFallbackState] = useState(null); // { isOffline, booking }

  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const dateRef = useRef(null);
  const timeRef = useRef(null);
  const decGuestsRef = useRef(null);
  const notesRef = useRef(null);
  const confirmCardRef = useRef(null);

  const isSelectedDateToday = date === formatLocalYYYYMMDD(new Date());

  // Keep selected time slot valid whenever date changes
  useEffect(() => {
    const todayStr = formatLocalYYYYMMDD(new Date());
    const isToday = date === todayStr;
    const currentSlot = TIME_SLOTS.find((s) => s.value === time);
    if (!currentSlot || (isToday && isSlotPastForToday(currentSlot))) {
      const nextAvailable = TIME_SLOTS.find((s) => !(isToday && isSlotPastForToday(s)));
      setTime(nextAvailable ? nextAvailable.value : '');
    }
  }, [date, time]);

  useEffect(() => {
    if (confirmedBooking && confirmCardRef.current) {
      confirmCardRef.current.focus();
    }
  }, [confirmedBooking]);

  const clearError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Honeypot spam protection: silently ignore if filled
    if (websiteHoneypot.trim() !== '') {
      return;
    }

    setFallbackState(null);
    const bounds = getDateBounds();

    const cleanName = sanitizeInput(name);
    const rawPhone = sanitizeInput(phone);
    const cleanDate = sanitizeInput(date);
    const cleanTime = sanitizeInput(time);
    const guestsNum = Number(guests);
    const cleanOccasion = sanitizeInput(occasion) || 'None';
    const cleanNotes = sanitizeInput(notes).slice(0, 200);

    const newErrors = {};
    let firstInvalidRef = null;

    if (cleanName.length < 2) {
      newErrors.name = 'Please enter your full name (at least 2 characters).';
      firstInvalidRef = firstInvalidRef || nameRef;
    }

    const formattedPhone = normalizeAndValidateIndianPhone(rawPhone);
    if (!formattedPhone) {
      newErrors.phone =
        'Enter a valid 10-digit Indian mobile number (e.g. 9876543210 or +91 98765 43210).';
      firstInvalidRef = firstInvalidRef || phoneRef;
    }

    if (!cleanDate || cleanDate < bounds.minDate || cleanDate > bounds.maxDate) {
      newErrors.date = 'Please select a valid date between today and 60 days ahead.';
      firstInvalidRef = firstInvalidRef || dateRef;
    }

    const matchedSlot = TIME_SLOTS.find((s) => s.value === cleanTime);
    const isToday = cleanDate === formatLocalYYYYMMDD(new Date());
    if (!matchedSlot) {
      newErrors.time = 'Please select a preferred time slot.';
      firstInvalidRef = firstInvalidRef || timeRef;
    } else if (isToday && isSlotPastForToday(matchedSlot)) {
      newErrors.time = 'That time slot has already passed today. Please pick an upcoming time.';
      firstInvalidRef = firstInvalidRef || timeRef;
    }

    if (!Number.isInteger(guestsNum) || guestsNum < 1 || guestsNum > 12) {
      newErrors.guests = 'Please choose between 1 and 12 guests.';
      firstInvalidRef = firstInvalidRef || decGuestsRef;
    }

    if (notes.trim().length > 200) {
      newErrors.notes = 'Special requests must be 200 characters or fewer.';
      firstInvalidRef = firstInvalidRef || notesRef;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLiveMessage('Please check the highlighted form fields and try again.');
      if (firstInvalidRef && firstInvalidRef.current) {
        firstInvalidRef.current.focus();
      }
      return;
    }

    setErrors({});

    const payload = {
      name: cleanName,
      phone: formattedPhone,
      date: cleanDate,
      time: cleanTime,
      guests: guestsNum,
      occasion: cleanOccasion,
      notes: cleanNotes,
      source: 'website',
    };

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setFallbackState({ isOffline: true, booking: payload });
      setLiveMessage(
        'You appear to be offline. Use the Book via WhatsApp button to send your booking details.'
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const isPlaceholderUrl =
        !SCRIPT_URL ||
        SCRIPT_URL.trim() === '' ||
        SCRIPT_URL === 'PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';

      if (isPlaceholderUrl) {
        console.warn(
          '[Zaika Shimla Demo Mode] SCRIPT_URL is still set to the placeholder constant in src/data/restaurantData.js. Running booking confirmation flow in demo mode.'
        );
        await new Promise((resolve) => setTimeout(resolve, 650));
        setConfirmedBooking(payload);
        setLiveMessage(
          `Booking request received for ${payload.name} on ${formatFriendlyDate(payload.date)} at ${payload.time}.`
        );
      } else {
        await fetch(SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(payload),
        });
        // With mode: "no-cors" for Google Apps Script, a resolved fetch without throwing is treated as success
        setConfirmedBooking(payload);
        setLiveMessage(
          `Booking request received for ${payload.name} on ${formatFriendlyDate(payload.date)} at ${payload.time}.`
        );
      }
    } catch {
      setFallbackState({ isOffline: false, booking: payload });
      setLiveMessage(
        "We couldn't submit your booking online. Use the Book via WhatsApp button to complete your booking."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetBooking = () => {
    const bounds = getDateBounds();
    setName('');
    setPhone('');
    setDate(bounds.minDate);
    setTime(getInitialTime(bounds.minDate));
    setGuests(2);
    setOccasion('None');
    setNotes('');
    setWebsiteHoneypot('');
    setErrors({});
    setFallbackState(null);
    setConfirmedBooking(null);
    setLiveMessage('');
    setTimeout(() => {
      if (nameRef.current) nameRef.current.focus();
    }, 0);
  };

  const inputClass = (hasError) =>
    `w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-cream/60 border text-charcoal placeholder:text-charcoal-muted/60 text-base focus:bg-white focus:border-maroon transition-colors ${
      hasError ? 'border-maroon ring-1 ring-maroon' : 'border-wood-light'
    }`;

  return (
    <section
      id="booking"
      ref={revealRef}
      className="py-14 sm:py-20 bg-maroon text-cream relative overflow-hidden reveal-on-scroll"
      aria-labelledby="booking-heading"
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#E8A317 1.25px, transparent 1.25px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-9">
          <span className="inline-block px-3 py-1 rounded-full bg-turmeric/20 border border-turmeric/40 text-turmeric text-xs font-semibold uppercase tracking-[0.18em]">
            Table Reservation
          </span>
          <h2
            id="booking-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-cream mt-3"
          >
            Book a Table at Zaika
          </h2>
          <p className="text-sm sm:text-base text-cream/85 mt-2.5 max-w-xl mx-auto">
            Reserve your spot for family dinners, hill-station getaways or late-night cravings. Open
            every day until 2:00 AM.
          </p>
        </div>

        <div className="bg-cream-card text-charcoal rounded-3xl shadow-2xl border-2 border-turmeric/40 p-6 sm:p-9">
          {/* Screen-reader live region */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {liveMessage}
          </div>

          {/* Offline / Network Failure Fallback Banner */}
          {fallbackState && (
            <div
              className="mb-6 p-4 sm:p-5 rounded-2xl bg-[#FDF2F2] border border-[#E08A8A] text-charcoal"
              role="alert"
            >
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 text-maroon shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <div className="flex-1">
                  <h3 className="font-semibold text-maroon text-base">
                    {fallbackState.isOffline
                      ? 'You appear to be offline'
                      : "We couldn't submit your booking right now"}
                  </h3>
                  <p className="text-sm text-charcoal-muted mt-1">
                    No worries — tap &ldquo;Book via WhatsApp&rdquo; below with your prefilled
                    details so your table request is not lost.
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(buildBookingWhatsAppMessage(fallbackState.booking))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#1E7E34] text-white font-semibold text-sm shadow hover:bg-[#19692B] transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current" />
                      Book via WhatsApp
                    </a>
                    <a
                      href={`tel:${BUSINESS_DETAILS.phoneTel}`}
                      className="inline-flex items-center justify-center min-h-[46px] px-4 py-2.5 rounded-xl border border-wood-light text-charcoal font-semibold text-sm hover:bg-cream-warm transition-colors"
                    >
                      Or Call {BUSINESS_DETAILS.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Confirmation Card vs Booking Form */}
          {confirmedBooking ? (
            <div ref={confirmCardRef} className="text-center py-4 focus:outline-none" tabIndex={-1}>
              <div className="w-16 h-16 rounded-full bg-[#E8F5E9] text-[#1B7F37] mx-auto flex items-center justify-center mb-4 shadow-sm">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-charcoal">
                Booking Request Received!
              </h3>
              <p className="text-sm sm:text-base text-maroon font-medium mt-2">
                We&rsquo;ll confirm your table by call or WhatsApp shortly.
              </p>

              {/* Summary Box */}
              <div className="mt-6 bg-cream rounded-2xl border border-wood-light/80 p-5 text-left max-w-md mx-auto space-y-2.5 text-sm">
                <div className="flex justify-between gap-4 border-b border-wood-light/50 pb-2">
                  <span className="text-charcoal-muted">Guest Name</span>
                  <span className="font-semibold text-charcoal text-right">
                    {confirmedBooking.name}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-wood-light/50 pb-2">
                  <span className="text-charcoal-muted">Date</span>
                  <span className="font-semibold text-charcoal text-right">
                    {formatFriendlyDate(confirmedBooking.date)}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-wood-light/50 pb-2">
                  <span className="text-charcoal-muted">Time Slot</span>
                  <span className="font-semibold text-charcoal text-right">
                    {confirmedBooking.time}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-charcoal-muted">Party Size</span>
                  <span className="font-semibold text-charcoal text-right">
                    {confirmedBooking.guests}{' '}
                    {Number(confirmedBooking.guests) === 1 ? 'Guest' : 'Guests'}
                  </span>
                </div>

                {((confirmedBooking.occasion && confirmedBooking.occasion !== 'None') ||
                  confirmedBooking.notes) && (
                  <div className="pt-2 border-t border-wood-light/50 flex justify-between gap-4">
                    <span className="text-charcoal-muted">Details</span>
                    <span className="font-medium text-charcoal text-right">
                      {[
                        confirmedBooking.occasion !== 'None' ? confirmedBooking.occasion : null,
                        confirmedBooking.notes || null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <a
                  href={buildWhatsAppUrl(buildBookingWhatsAppMessage(confirmedBooking))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#1E7E34] text-white font-semibold text-sm sm:text-base shadow hover:bg-[#19692B] transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-current" />
                  Confirm on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={handleResetBooking}
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl border border-wood-light bg-cream text-charcoal font-semibold text-sm sm:text-base hover:bg-cream-warm transition-colors"
                >
                  Make another booking
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Hidden honeypot field */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="booking-website">Website</label>
                <input
                  type="text"
                  id="booking-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteHoneypot}
                  onChange={(e) => setWebsiteHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-semibold text-charcoal mb-1.5"
                  >
                    Full Name <span className="text-maroon" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    type="text"
                    id="booking-name"
                    name="name"
                    required
                    minLength={2}
                    maxLength={80}
                    autoComplete="name"
                    placeholder="e.g. Amanpreet Singh"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearError('name');
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={inputClass(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs font-medium text-maroon" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-sm font-semibold text-charcoal mb-1.5"
                  >
                    Phone Number <span className="text-maroon" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={phoneRef}
                    type="tel"
                    id="booking-phone"
                    name="phone"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="e.g. +91 98765 43210"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearError('phone');
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={inputClass(Boolean(errors.phone))}
                  />
                  {errors.phone && (
                    <p id="error-phone" className="mt-1.5 text-xs font-medium text-maroon" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-semibold text-charcoal mb-1.5"
                  >
                    Date <span className="text-maroon" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={dateRef}
                    type="date"
                    id="booking-date"
                    name="date"
                    required
                    min={minDate}
                    max={maxDate}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      clearError('date');
                      clearError('time');
                    }}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? 'error-date' : undefined}
                    className={inputClass(Boolean(errors.date))}
                  />
                  {errors.date && (
                    <p id="error-date" className="mt-1.5 text-xs font-medium text-maroon" role="alert">
                      {errors.date}
                    </p>
                  )}
                </div>

                {/* Time Slot */}
                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-sm font-semibold text-charcoal mb-1.5"
                  >
                    Time Slot <span className="text-maroon" aria-hidden="true">*</span>
                  </label>
                  <select
                    ref={timeRef}
                    id="booking-time"
                    name="time"
                    required
                    value={time}
                    onChange={(e) => {
                      setTime(e.target.value);
                      clearError('time');
                    }}
                    aria-invalid={Boolean(errors.time)}
                    aria-describedby={errors.time ? 'error-time' : undefined}
                    className={inputClass(Boolean(errors.time))}
                  >
                    <option value="">Select a time slot</option>
                    {TIME_SLOTS.map((slot) => {
                      const disabled = isSelectedDateToday && isSlotPastForToday(slot);
                      return (
                        <option key={slot.value} value={slot.value} disabled={disabled}>
                          {disabled ? `${slot.display} — Passed` : slot.display}
                        </option>
                      );
                    })}
                  </select>
                  {errors.time && (
                    <p id="error-time" className="mt-1.5 text-xs font-medium text-maroon" role="alert">
                      {errors.time}
                    </p>
                  )}
                </div>

                {/* Number of Guests (Stepper 1 to 12) */}
                <div>
                  <label
                    htmlFor="booking-guests"
                    className="block text-sm font-semibold text-charcoal mb-1.5"
                  >
                    Number of Guests <span className="text-maroon" aria-hidden="true">*</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      ref={decGuestsRef}
                      type="button"
                      disabled={guests <= 1}
                      onClick={() => {
                        setGuests((g) => Math.max(1, g - 1));
                        clearError('guests');
                      }}
                      className="min-w-[48px] min-h-[48px] rounded-xl bg-cream border border-wood-light text-charcoal font-bold text-xl hover:bg-cream-warm active:scale-95 transition-all flex items-center justify-center disabled:opacity-40"
                      aria-label="Decrease number of guests"
                    >
                      &minus;
                    </button>
                    <input
                      type="number"
                      id="booking-guests"
                      name="guests"
                      required
                      min={1}
                      max={12}
                      readOnly
                      value={guests}
                      aria-describedby="guests-note"
                      className="w-full min-h-[48px] text-center font-semibold px-3 py-2.5 rounded-xl bg-cream/60 border border-wood-light text-charcoal text-base"
                    />
                    <button
                      type="button"
                      disabled={guests >= 12}
                      onClick={() => {
                        setGuests((g) => Math.min(12, g + 1));
                        clearError('guests');
                      }}
                      className="min-w-[48px] min-h-[48px] rounded-xl bg-cream border border-wood-light text-charcoal font-bold text-xl hover:bg-cream-warm active:scale-95 transition-all flex items-center justify-center disabled:opacity-40"
                      aria-label="Increase number of guests"
                    >
                      +
                    </button>
                  </div>
                  <p id="guests-note" className="mt-1.5 text-xs text-charcoal-muted">
                    12+ guests?{' '}
                    <a
                      href={`tel:${BUSINESS_DETAILS.phoneTel}`}
                      className="font-semibold text-maroon underline"
                    >
                      Call us directly
                    </a>{' '}
                    for group seating.
                  </p>
                  {errors.guests && (
                    <p className="mt-1 text-xs font-medium text-maroon" role="alert">
                      {errors.guests}
                    </p>
                  )}
                </div>

                {/* Occasion (Optional) */}
                <div>
                  <label
                    htmlFor="booking-occasion"
                    className="block text-sm font-semibold text-charcoal mb-1.5"
                  >
                    Occasion{' '}
                    <span className="text-xs font-normal text-charcoal-muted">(Optional)</span>
                  </label>
                  <select
                    id="booking-occasion"
                    name="occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className={inputClass(false)}
                  >
                    {OCCASION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Special Requests (Optional, Max 200 chars) */}
                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="booking-notes"
                      className="block text-sm font-semibold text-charcoal"
                    >
                      Special Requests{' '}
                      <span className="text-xs font-normal text-charcoal-muted">(Optional)</span>
                    </label>
                    <span className="text-xs text-charcoal-muted">{notes.length} / 200</span>
                  </div>
                  <textarea
                    ref={notesRef}
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    maxLength={200}
                    placeholder="High chair, mild spice preference, corner table, cake arrangement..."
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      clearError('notes');
                    }}
                    aria-invalid={Boolean(errors.notes)}
                    aria-describedby={errors.notes ? 'error-notes' : undefined}
                    className={`w-full min-h-[84px] px-4 py-3 rounded-xl bg-cream/60 border text-charcoal placeholder:text-charcoal-muted/60 text-base focus:bg-white focus:border-maroon transition-colors resize-y ${
                      errors.notes ? 'border-maroon ring-1 ring-maroon' : 'border-wood-light'
                    }`}
                  />
                  {errors.notes && (
                    <p id="error-notes" className="mt-1.5 text-xs font-medium text-maroon" role="alert">
                      {errors.notes}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-7">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-turmeric text-charcoal font-bold text-base sm:text-lg shadow-md hover:bg-turmeric-light transition-all flex items-center justify-center gap-2.5 disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {isSubmitting && (
                    <svg
                      className="animate-spin h-5 w-5 text-charcoal"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  )}
                  <span>
                    {isSubmitting ? 'Sending Booking Request...' : 'Request Table Booking'}
                  </span>
                </button>
                <p className="text-center text-xs text-charcoal-muted mt-3">
                  No advance payment required · Instant confirmation request
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
    </svg>
  );
}
