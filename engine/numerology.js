/**
 * engine/numerology.js
 * Life Path Number, Today's Number, Personal Day တွက်ချက်ခြင်း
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

export function getTodayNumber() {
  const today = new Date();
  const dd = today.getUTCDate();
  const mm = today.getUTCMonth() + 1;
  const yyyy = today.getUTCFullYear();
  return getLifePathNumber(dd, mm, yyyy);
}

export function getPersonalDay(lifePath, todayNum) {
  return reduceToSingleDigit(lifePath + todayNum);
}
