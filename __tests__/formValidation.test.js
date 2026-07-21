import { describe, it, expect } from 'vitest';
import { validateForm } from '../components/Form.js';

const VALID_DATA = {
  myanmarName: 'အောင်သူရိန်ထွန်း',
  englishName: 'Aung Thurein Tun',
  day: 15,
  month: 8,
  year: 1990,
  gender: 'male',
};

describe('validateForm', () => {
  it('passes valid data', () => {
    const { valid, errors } = validateForm(VALID_DATA);
    expect(valid).toBe(true);
    expect(Object.keys(errors)).toHaveLength(0);
  });

  it('rejects empty name', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, myanmarName: '' });
    expect(valid).toBe(false);
    expect(errors.myanmarName).toBeDefined();
  });

  it('rejects whitespace-only name', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, myanmarName: '   ' });
    expect(valid).toBe(false);
    expect(errors.myanmarName).toBeDefined();
  });

  it('rejects invalid day', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, day: 0 });
    expect(valid).toBe(false);
    expect(errors.day).toBeDefined();
  });

  it('rejects day > 31', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, day: 32 });
    expect(valid).toBe(false);
    expect(errors.day).toBeDefined();
  });

  it('rejects invalid month', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, month: 0 });
    expect(valid).toBe(false);
    expect(errors.month).toBeDefined();
  });

  it('rejects month > 12', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, month: 13 });
    expect(valid).toBe(false);
    expect(errors.month).toBeDefined();
  });

  it('rejects year < 1900', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, year: 1899 });
    expect(valid).toBe(false);
    expect(errors.year).toBeDefined();
  });

  it('rejects year 0', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, year: 0 });
    expect(valid).toBe(false);
    expect(errors.year).toBeDefined();
  });

  it('rejects negative year', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, year: -500 });
    expect(valid).toBe(false);
    expect(errors.year).toBeDefined();
  });

  it('rejects non-integer year', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, year: 1990.5 });
    expect(valid).toBe(false);
    expect(errors.year).toBeDefined();
  });

  it('rejects invalid date combo (Feb 30)', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, day: 30, month: 2 });
    expect(valid).toBe(false);
    expect(errors.date).toBeDefined();
  });

  it('rejects NaN year', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, year: NaN });
    expect(valid).toBe(false);
    expect(errors.year).toBeDefined();
  });

  it('rejects NaN day', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, day: NaN });
    expect(valid).toBe(false);
    expect(errors.day).toBeDefined();
  });

  it('rejects NaN month', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, month: NaN });
    expect(valid).toBe(false);
    expect(errors.month).toBeDefined();
  });

  it('rejects year > currentYear', () => {
    const futureYear = new Date().getFullYear() + 1;
    const { valid, errors } = validateForm({ ...VALID_DATA, year: futureYear });
    expect(valid).toBe(false);
    expect(errors.year).toBeDefined();
  });

  it('rejects non-integer day', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, day: 15.5 });
    expect(valid).toBe(false);
    expect(errors.day).toBeDefined();
  });

  it('rejects non-integer month', () => {
    const { valid, errors } = validateForm({ ...VALID_DATA, month: 7.5 });
    expect(valid).toBe(false);
    expect(errors.month).toBeDefined();
  });

  it('rejects all errors at once for completely empty data', () => {
    const { valid, errors } = validateForm({
      myanmarName: '',
      englishName: null,
      day: NaN,
      month: NaN,
      year: NaN,
      gender: null,
    });
    expect(valid).toBe(false);
    expect(errors.myanmarName).toBeDefined();
    expect(errors.day).toBeDefined();
    expect(errors.month).toBeDefined();
    expect(errors.year).toBeDefined();
  });
});
