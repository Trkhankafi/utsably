/**
 * Bengali localization helpers for UTSABLY.
 * Timestamps are stored in UTC; presentation defaults to Asia/Dhaka.
 */

export const DEFAULT_TIMEZONE = 'Asia/Dhaka';
export const DEFAULT_CURRENCY = 'BDT';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

/** Convert every ASCII digit in a string or number to a Bengali digit. */
export function toBnDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

/** Convert Bengali digits back to ASCII digits (useful for parsing user input). */
export function fromBnDigits(value: string): string {
  return value.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d as (typeof BN_DIGITS)[number])));
}

const BN_MONTHS = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর',
] as const;

const BN_WEEKDAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'] as const;

/**
 * Format a calendar date (YYYY-MM-DD, no timezone shift) in Bengali.
 * Example: 2027-01-15 → "শুক্রবার, ১৫ জানুয়ারি ২০২৭"
 */
export function formatBnDate(isoDate: string, options: { weekday?: boolean } = {}): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const [, y, m, d] = match;
  const year = Number(y);
  const month = Number(m);
  const day = Number(d);
  if (month < 1 || month > 12 || day < 1 || day > 31) return isoDate;
  // Use UTC so the weekday never shifts with the viewer's timezone.
  const weekday = BN_WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  const core = `${toBnDigits(day)} ${BN_MONTHS[month - 1]} ${toBnDigits(year)}`;
  return options.weekday === false ? core : `${weekday}, ${core}`;
}

/** Bangladeshi spoken day period for a 24-hour clock hour. */
export function bnDayPeriod(hour: number): string {
  if (hour >= 4 && hour < 6) return 'ভোর';
  if (hour >= 6 && hour < 12) return 'সকাল';
  if (hour >= 12 && hour < 15) return 'দুপুর';
  if (hour >= 15 && hour < 18) return 'বিকাল';
  if (hour >= 18 && hour < 20) return 'সন্ধ্যা';
  return 'রাত';
}

/**
 * Format a 24-hour time (HH:mm).
 * 12h: "19:30" → "সন্ধ্যা ৭টা ৩০ মিনিট", "19:00" → "সন্ধ্যা ৭টা"
 * 24h: "19:30" → "১৯:৩০"
 */
export function formatBnTime(time24: string, format: '12h' | '24h' = '12h'): string {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time24);
  if (!match) return time24;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour > 23 || minute > 59) return time24;
  if (format === '24h') return toBnDigits(`${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`);
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  const minutes = minute === 0 ? '' : ` ${toBnDigits(minute)} মিনিট`;
  return `${bnDayPeriod(hour)} ${toBnDigits(h12)}টা${minutes}`;
}

/** Format a UTC timestamp for display in Dhaka time. */
export function formatBnDateTime(utc: string | Date, timeZone = DEFAULT_TIMEZONE): string {
  const date = typeof utc === 'string' ? new Date(utc) : utc;
  if (Number.isNaN(date.getTime())) return '';
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${formatBnDate(`${get('year')}-${get('month')}-${get('day')}`)}, ${formatBnTime(`${get('hour')}:${get('minute')}`)}`;
}

/** Format an amount in BDT with Bengali digits and South Asian grouping: ৳১,২৫,০০০ */
export function formatBdt(amount: number): string {
  if (amount === 0) return 'বিনামূল্যে';
  const grouped = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(amount));
  return `৳${toBnDigits(grouped)}`;
}
