import { describe, it, expect } from 'vitest';
import {
  getChineseZodiac,
  getWuXing,
  getHeavenlyStem,
  getEarthlyBranch,
  calculateChineseAll,
  getChineseYear,
} from '../engine/chineseZodiac.js';

describe('getChineseZodiac', () => {
  it('returns Rat for year 2020', () => {
    expect(getChineseZodiac(2020).animal).toBe('Rat');
  });

  it('returns Ox for year 2021', () => {
    expect(getChineseZodiac(2021).animal).toBe('Ox');
  });

  it('returns Dragon for year 2024', () => {
    expect(getChineseZodiac(2024).animal).toBe('Dragon');
  });

  it('cycles correctly over 12 years', () => {
    const a1 = getChineseZodiac(2000).animal;
    const a2 = getChineseZodiac(2012).animal;
    expect(a1).toBe(a2);
  });

  it('handles negative years correctly (no NaN)', () => {
    const result = getChineseZodiac(-4);
    expect(result.animal).toBeDefined();
  });

  it('includes myanmar animal name', () => {
    const result = getChineseZodiac(2020);
    expect(result.animal_mm).toBe('ကြွက်');
  });
});

describe('getWuXing', () => {
  it('returns Metal for year 2020', () => {
    expect(getWuXing(2020).element).toBe('Metal');
  });

  it('returns Water for year 2022', () => {
    expect(getWuXing(2022).element).toBe('Water');
  });

  it('returns a valid yin/yang polarity', () => {
    const result = getWuXing(2020);
    expect(['Yin', 'Yang']).toContain(result.yinYang);
  });

  it('includes myanmar element name', () => {
    const result = getWuXing(2020);
    expect(result.element_mm).toBeDefined();
  });
});

describe('getHeavenlyStem', () => {
  it('returns Geng for year 2020', () => {
    expect(getHeavenlyStem(2020).stem).toContain('Geng');
  });

  it('returns a valid yin/yang polarity', () => {
    const result = getHeavenlyStem(2021);
    expect(['Yin', 'Yang']).toContain(result.yinYang);
  });

  it('stem index is between 0 and 9', () => {
    for (let y = 2000; y <= 2030; y++) {
      expect(getHeavenlyStem(y).index).toBeGreaterThanOrEqual(0);
      expect(getHeavenlyStem(y).index).toBeLessThanOrEqual(9);
    }
  });
});

describe('getEarthlyBranch', () => {
  it('returns Zi (子) for year 2020 (Rat year)', () => {
    expect(getEarthlyBranch(2020).branch).toContain('Zi');
  });

  it('branch index is between 0 and 11', () => {
    for (let y = 2000; y <= 2030; y++) {
      expect(getEarthlyBranch(y).index).toBeGreaterThanOrEqual(0);
      expect(getEarthlyBranch(y).index).toBeLessThanOrEqual(11);
    }
  });
});

describe('calculateChineseAll', () => {
  it('returns all four components', () => {
    const result = calculateChineseAll(2024);
    expect(result).toHaveProperty('chineseZodiac');
    expect(result).toHaveProperty('wuXing');
    expect(result).toHaveProperty('heavenlyStem');
    expect(result).toHaveProperty('earthlyBranch');
  });

  it('zodiac and earthlyBranch share the same 12-year cycle position', () => {
    const result = calculateChineseAll(2020);
    expect(result.chineseZodiac.animal).toBe('Rat');
    expect(result.earthlyBranch.branch).toContain('Zi');
  });
});

describe('getChineseYear (CNY lunar correction)', () => {
  it('Jan birth before CNY belongs to previous year', () => {
    // CNY 2020 = Jan 25. Jan 20 2020 → still 2019 (Pig year)
    expect(getChineseYear(20, 1, 2020)).toBe(2019);
  });

  it('Jan birth on CNY day belongs to current year', () => {
    // CNY 2020 = Jan 25. Jan 25 2020 → 2020 (Rat year)
    expect(getChineseYear(25, 1, 2020)).toBe(2020);
  });

  it('Feb birth before CNY belongs to previous year', () => {
    // CNY 2021 = Feb 12. Feb 10 2021 → still 2020 (Rat year)
    expect(getChineseYear(10, 2, 2021)).toBe(2020);
  });

  it('Feb birth after CNY belongs to current year', () => {
    // CNY 2021 = Feb 12. Feb 14 2021 → 2021 (Ox year)
    expect(getChineseYear(14, 2, 2021)).toBe(2021);
  });

  it('March birth always belongs to current year', () => {
    expect(getChineseYear(15, 3, 2020)).toBe(2020);
  });

  it('calculateChineseAll with date applies correction', () => {
    // Jan 20 2020 → corrected to Pig year (2019), not Rat (2020)
    const result = calculateChineseAll(2020, 1, 20);
    expect(result.corrected).toBe(true);
    expect(result.chineseZodiac.animal).toBe('Pig');
    expect(result.chineseYear).toBe(2019);
    expect(result.calendarYear).toBe(2020);
  });

  it('calculateChineseAll without date uses calendar year', () => {
    const result = calculateChineseAll(2020);
    expect(result.corrected).toBe(false);
    expect(result.chineseZodiac.animal).toBe('Rat');
  });
});
