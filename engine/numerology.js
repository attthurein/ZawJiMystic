/**
 * engine/numerology.js
 * Life Path Number, Today's Number, Personal Day တွက်ချက်ခြင်း
 *
 * Two Life Path calculation methods are provided:
 *
 * getLifePathNumber(day, month, year) — digit-concatenation method:
 *   All digits of day+month+year are concatenated then summed.
 *   Simple and fast but may miss master numbers inside components.
 *
 * getLifePathNumberStandard(day, month, year) — Pythagorean standard method:
 *   Reduces day, month, and year separately before summing.
 *   Catches master numbers (11, 22, 33) within each component.
 *   Example: 14/11/1977 → day=5, month=11(master!), year=6 → sum=22 (master!)
 *   vs concatenation: 1+4+1+1+1+9+7+7=31→4
 *
 * Use getLifePathNumberStandard for numerology-accurate results.
 */

const MASTER_NUMBERS = [11, 22, 33];

export function reduceToSingleDigit(n) {
  if (MASTER_NUMBERS.includes(n)) return n;
  if (n <= 9) return n;

  const digitSum = String(n)
    .split('')
    .reduce((sum, ch) => sum + Number(ch), 0);

  return reduceToSingleDigit(digitSum);
}

export function getLifePathNumber(day, month, year) {
  const digits = `${day}${month}${year}`.split('').map(Number);
  const total = digits.reduce((sum, d) => sum + d, 0);
  return reduceToSingleDigit(total);
}

/**
 * Standard Pythagorean method: reduce day, month, year separately,
 * then sum and reduce — correctly preserves master numbers in each component.
 *
 * Pass the numeric value of each component directly to reduceToSingleDigit.
 * This preserves master numbers (11 → 11, 22 → 22, 33 → 33) within components,
 * unlike digit-concatenation which would split 11 into 1+1=2.
 *
 * Example: 14/11/1977
 *   day   = reduceToSingleDigit(14) = 5
 *   month = reduceToSingleDigit(11) = 11  (master number preserved)
 *   year  = reduceToSingleDigit(1977) → 1+9+7+7=24 → 6
 *   total = 5+11+6 = 22  (master number)
 */
export function getLifePathNumberStandard(day, month, year) {
  const d = reduceToSingleDigit(day);
  const m = reduceToSingleDigit(month);
  const y = reduceToSingleDigit(year);
  return reduceToSingleDigit(d + m + y);
}

export function getTodayNumber() {
  const today = new Date();
  // Use UTC to stay consistent with getBirthdayWeekday in astrology.js
  const dd = today.getUTCDate();
  const mm = today.getUTCMonth() + 1;
  const yyyy = today.getUTCFullYear();
  return getLifePathNumber(dd, mm, yyyy);
}

export function getPersonalDay(lifePath, todayNum) {
  return reduceToSingleDigit(lifePath + todayNum);
}
