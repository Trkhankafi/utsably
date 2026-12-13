import { describe, expect, it } from 'vitest';
import { formatBdt, formatBnDate, formatBnDateTime, formatBnTime, fromBnDigits, toBnDigits } from '@/lib/localization/bn';

describe('Bengali localization', () => {
  it('converts digits both ways', () => {
    expect(toBnDigits('2027-01-15')).toBe('২০২৭-০১-১৫');
    expect(fromBnDigits('২০২৭')).toBe('2027');
  });

  it('formats calendar dates without timezone drift', () => {
    expect(formatBnDate('2027-01-15')).toBe('শুক্রবার, ১৫ জানুয়ারি ২০২৭');
    expect(formatBnDate('2027-01-15', { weekday: false })).toBe('১৫ জানুয়ারি ২০২৭');
    expect(formatBnDate('not-a-date')).toBe('not-a-date');
  });

  it('formats times with Bangladeshi day periods', () => {
    expect(formatBnTime('19:00')).toBe('সন্ধ্যা ৭টা');
    expect(formatBnTime('19:30')).toBe('সন্ধ্যা ৭টা ৩০ মিনিট');
    expect(formatBnTime('12:00')).toBe('দুপুর ১২টা');
    expect(formatBnTime('09:15')).toBe('সকাল ৯টা ১৫ মিনিট');
    expect(formatBnTime('21:00')).toBe('রাত ৯টা');
    expect(formatBnTime('19:05', '24h')).toBe('১৯:০৫');
  });

  it('converts UTC timestamps to Dhaka time', () => {
    // 13:00 UTC = 19:00 in Dhaka (UTC+6)
    expect(formatBnDateTime('2027-01-15T13:00:00Z')).toBe('শুক্রবার, ১৫ জানুয়ারি ২০২৭, সন্ধ্যা ৭টা');
  });

  it('formats BDT with lakh grouping', () => {
    expect(formatBdt(125000)).toBe('৳১,২৫,০০০');
    expect(formatBdt(499)).toBe('৳৪৯৯');
    expect(formatBdt(0)).toBe('বিনামূল্যে');
  });
});
