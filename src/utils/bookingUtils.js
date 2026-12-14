import { BUSINESS_DETAILS, WHATSAPP_NUMBER } from '../data/restaurantData';

export function sanitizeInput(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatLocalYYYYMMDD(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDateBounds() {
  const now = new Date();
  const minDate = formatLocalYYYYMMDD(now);
  const maxObj = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 60);
  const maxDate = formatLocalYYYYMMDD(maxObj);
  return { minDate, maxDate };
}

export function formatFriendlyDate(yyyyMmDd) {
  if (!yyyyMmDd) return '';
  const parts = yyyyMmDd.split('-');
  if (parts.length !== 3) return yyyyMmDd;
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Generate 30-minute slots from 12:00 PM (720 mins) through 1:30 AM (1530 mins)
export const TIME_SLOTS = (() => {
  const slots = [];
  for (let mins = 720; mins <= 1530; mins += 30) {
    const normalizedMins = mins % 1440;
    const hrs24 = Math.floor(normalizedMins / 60);
    const m = normalizedMins % 60;
    const period = hrs24 >= 12 ? 'PM' : 'AM';
    const hrs12 = hrs24 % 12 === 0 ? 12 : hrs24 % 12;
    const label = `${hrs12}:${String(m).padStart(2, '0')} ${period}`;
    const display = mins >= 1440 ? `${label} (Late Night)` : label;
    slots.push({
      value: label,
      display,
      serviceMinutes: mins,
      clockMinutes: normalizedMins,
    });
  }
  return slots;
})();

export function isSlotPastForToday(slot) {
  const now = new Date();
  const currentMins = now.getHours() * 60 + now.getMinutes();

  // Early morning before 2:00 AM closing:
  // Past after-midnight slots (12:00 AM–1:30 AM) are disabled, while daytime slots remain open.
  if (currentMins < 120) {
    if (slot.serviceMinutes >= 1440) {
      return slot.clockMinutes <= currentMins;
    }
    return false;
  }

  // Daytime/evening (2:00 AM to 11:59 PM):
  // Slots from 12:00 PM up to current time are past; tonight's 12:00 AM–1:30 AM slots remain ahead.
  return slot.serviceMinutes <= currentMins;
}

export function normalizeAndValidateIndianPhone(raw) {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.replace(/[\s\-().]/g, '');
  // Allow optional +91 prefix followed by a 10-digit Indian mobile number starting with 6–9
  const match = cleaned.match(/^(?:\+91)?([6-9]\d{9})$/);
  if (!match) return null;
  return `+91 ${match[1].slice(0, 5)} ${match[1].slice(5)}`;
}

export function buildWhatsAppUrl(message) {
  const cleanNumber = WHATSAPP_NUMBER.replace(/[^\d]/g, '');
  const target = cleanNumber || WHATSAPP_NUMBER;
  return `https://wa.me/${encodeURIComponent(target)}?text=${encodeURIComponent(message)}`;
}

export function buildBookingWhatsAppMessage(booking) {
  const lines = [
    `Hello ${BUSINESS_DETAILS.name}! I would like to book a table:`,
    `• Name: ${booking.name}`,
    `• Phone: ${booking.phone}`,
    `• Date: ${formatFriendlyDate(booking.date)}`,
    `• Time: ${booking.time}`,
    `• Guests: ${booking.guests}`,
  ];
  if (booking.occasion && booking.occasion !== 'None') {
    lines.push(`• Occasion: ${booking.occasion}`);
  }
  if (booking.notes) {
    lines.push(`• Special requests: ${booking.notes}`);
  }
  lines.push('Please confirm availability. Thank you!');
  return lines.join('\n');
}
