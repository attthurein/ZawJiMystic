import { describe, it, expect } from 'vitest';
import {
  reduceToSingleDigit,
  getLifePathNumber,
  getTodayNumber,
  getPersonalDay,
} from '../engine/numerology.js';

describe('reduceToSingleDigit', () => {
  it('returns master numbers as-is', () => {
    expect(reduceToSingleDigit(11)).toBe(11);
    expect(reduceToSingleDigit(22)).toBe(22);
    expect(reduceToSingleDigit(33)).toBe(33);
  });

  it('returns single digits as-is', () => {
    for (let i = 1; i <= 9; i++) {
      expect(reduceToSingleDigit(i)).toBe(i);
    }
  });

  it('reduces multi-digit numbers', () => {
    expect(reduceToSingleDigit(15)).toBe(6);
    expect(reduceToSingleDigit(99)).toBe(9);
    expect(reduceToSingleDigit(2025)).toBe(9);
    expect(reduceToSingleDigit(100)).toBe(1);
  });

  it('handles 0', () => {
    expect(reduceToSingleDigit(0)).toBe(0);
  });

  it('reduces master number sums correctly', () => {
    // 11+0 = 11 (not reduced further)
    expect(reduceToSingleDigit(11)).toBe(11);
    // 10 → 1
    expect(reduceToSingleDigit(10)).toBe(1);
  });
});

describe('getLifePathNumber', () => {
  it('calculates known life paths', () => {
    // 1+5+8+1+9+9+0 = 33 (master number)
    expect(getLifePathNumber(15, 8, 1990)).toBe(33);
    // 1+1+2+0+0+0 = 4
    expect(getLifePathNumber(1, 1, 2000)).toBe(4);
    // 2+5+1+2+1+9+8+8 = 36 → 9
    expect(getLifePathNumber(25, 12, 1988)).toBe(9);
  });
});

describe('getTodayNumber', () => {
  it('returns a valid numerological number', () => {
    const result = getTodayNumber();
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33]).toContain(result);
  });
});

describe('getPersonalDay', () => {
  it('adds lifePath and todayNumber and reduces', () => {
    expect(getPersonalDay(5, 3)).toBe(8);
    expect(getPersonalDay(1, 1)).toBe(2);
    expect(getPersonalDay(9, 9)).toBe(9);
  });
});
