import { describe, it, expect } from 'vitest';
import {
  calculateOverallScore,
  calculateTimeline,
} from '../engine/score.js';

describe('calculateOverallScore', () => {
  it('returns 0-100 range', () => {
    expect(calculateOverallScore({ love: 3, career: 3, money: 3, health: 3, luck: 3 })).toBe(60);
  });

  it('returns 100 for max scores', () => {
    expect(calculateOverallScore({ love: 5, career: 5, money: 5, health: 5, luck: 5 })).toBe(100);
  });

  it('returns 20 for min scores', () => {
    expect(calculateOverallScore({ love: 1, career: 1, money: 1, health: 1, luck: 1 })).toBe(20);
  });

  it('handles partial scores with defaults', () => {
    const result = calculateOverallScore({ love: 5 });
    expect(result).toBeGreaterThanOrEqual(20);
    expect(result).toBeLessThanOrEqual(100);
  });
});

describe('calculateTimeline', () => {
  it('returns all four time slots', () => {
    const timeline = calculateTimeline(5, 3);
    expect(timeline).toHaveProperty('morning');
    expect(timeline).toHaveProperty('afternoon');
    expect(timeline).toHaveProperty('evening');
    expect(timeline).toHaveProperty('night');
  });

  it('clamps values between 1 and 5', () => {
    const timeline = calculateTimeline(5, 3);
    for (const key of ['morning', 'afternoon', 'evening', 'night']) {
      expect(timeline[key]).toBeGreaterThanOrEqual(1);
      expect(timeline[key]).toBeLessThanOrEqual(5);
    }
  });

  it('produces different values for different life paths', () => {
    const t1 = calculateTimeline(1, 1);
    const t2 = calculateTimeline(2, 1);
    expect(t1).not.toEqual(t2);
  });
});
