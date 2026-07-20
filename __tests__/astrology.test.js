import { describe, it, expect } from 'vitest';
import { getBirthdayWeekday } from '../engine/astrology.js';

describe('getBirthdayWeekday', () => {
  it('returns 0 for Sunday (known date)', () => {
    expect(getBirthdayWeekday(15, 7, 1990)).toBe(0);
  });

  it('returns 1 for Monday', () => {
    expect(getBirthdayWeekday(16, 7, 1990)).toBe(1);
  });

  it('returns 6 for Saturday', () => {
    expect(getBirthdayWeekday(14, 7, 1990)).toBe(6);
  });

  it('handles leap year dates', () => {
    expect(getBirthdayWeekday(29, 2, 2020)).toBe(6);
  });

  it('handles edge year 1900', () => {
    const result = getBirthdayWeekday(1, 1, 1900);
    expect(result).toBeGreaterThanOrEqual(0);
    expect(result).toBeLessThanOrEqual(6);
  });
});
