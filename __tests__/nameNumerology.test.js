import { describe, it, expect } from 'vitest';
import {
  getLetterValue,
  getExpressionNumber,
  getSoulUrgeNumber,
  getPersonalityNumber,
  getNameNumber,
  calculateNameNumerology,
} from '../engine/nameNumerology.js';

describe('getLetterValue', () => {
  it('maps A to 1 and Z to 8', () => {
    expect(getLetterValue('A')).toBe(1);
    expect(getLetterValue('Z')).toBe(8);
  });

  it('handles lowercase', () => {
    expect(getLetterValue('a')).toBe(1);
    expect(getLetterValue('z')).toBe(8);
  });

  it('returns 0 for non-letters', () => {
    expect(getLetterValue('1')).toBe(0);
    expect(getLetterValue('-')).toBe(0);
    expect(getLetterValue(' ')).toBe(0);
  });
});

describe('getExpressionNumber', () => {
  it('calculates for "JOHN"', () => {
    expect(getExpressionNumber('JOHN')).toBe(2);
  });

  it('handles spaces and lower case', () => {
    // J+O+H+N+D+O+E = 1+6+8+5+4+6+5 = 35 → 8
    expect(getExpressionNumber('john doe')).toBe(8);
  });

  it('returns 0 for empty string', () => {
    expect(getExpressionNumber('')).toBe(0);
  });

  it('handles single letter', () => {
    expect(getExpressionNumber('A')).toBe(1);
  });
});

describe('getSoulUrgeNumber', () => {
  it('calculates vowels only', () => {
    expect(getSoulUrgeNumber('JOHN')).toBe(6);
  });
});

describe('getPersonalityNumber', () => {
  it('calculates consonants only', () => {
    expect(getPersonalityNumber('JOHN')).toBe(5);
  });
});

describe('getNameNumber', () => {
  it('uses only first name', () => {
    expect(getNameNumber('JOHN DOE')).toBe(2);
  });

  it('handles single name', () => {
    expect(getNameNumber('JOHN')).toBe(2);
  });

  it('handles leading/trailing spaces without returning 0', () => {
    expect(getNameNumber('  JOHN  ')).toBe(2);
  });
});

describe('calculateNameNumerology', () => {
  it('returns all four components', () => {
    const result = calculateNameNumerology('JOHN DOE');
    expect(result).toHaveProperty('expression');
    expect(result).toHaveProperty('soulUrge');
    expect(result).toHaveProperty('personality');
    expect(result).toHaveProperty('nameNumber');
    // J+O+H+N+D+O+E = 35 → 8
    expect(result.expression).toBe(8);
  });

  it('handles empty name gracefully', () => {
    const result = calculateNameNumerology('');
    expect(result.expression).toBe(0);
    expect(result.soulUrge).toBe(0);
    expect(result.personality).toBe(0);
    expect(result.nameNumber).toBe(0);
  });
});
