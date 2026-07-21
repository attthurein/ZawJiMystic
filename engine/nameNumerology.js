/**
 * engine/nameNumerology.js
 * Pythagorean Name Numerology — Expression, Soul Urge, Personality, Name Number
 */

import { reduceToSingleDigit } from './numerology.js';

const PYTHAGOREAN_CHART = {
  A: 1,
  B: 2,
  C: 3,
  D: 4,
  E: 5,
  F: 6,
  G: 7,
  H: 8,
  I: 9,
  J: 1,
  K: 2,
  L: 3,
  M: 4,
  N: 5,
  O: 6,
  P: 7,
  Q: 8,
  R: 9,
  S: 1,
  T: 2,
  U: 3,
  V: 4,
  W: 5,
  X: 6,
  Y: 7,
  Z: 8,
};

const VOWELS = ['A', 'E', 'I', 'O', 'U'];

export function getLetterValue(char) {
  const upperChar = char.toUpperCase();
  return PYTHAGOREAN_CHART[upperChar] || 0;
}

function sumLetters(letters) {
  return letters.split('').reduce((sum, l) => sum + getLetterValue(l), 0);
}

function onlyLetters(fullName) {
  return fullName.toUpperCase().replace(/[^A-Z]/g, '');
}

export function getExpressionNumber(fullName) {
  const letters = onlyLetters(fullName);
  return reduceToSingleDigit(sumLetters(letters));
}

export function getSoulUrgeNumber(fullName) {
  const letters = onlyLetters(fullName);
  const vowelLetters = letters
    .split('')
    .filter((l) => VOWELS.includes(l))
    .join('');
  return reduceToSingleDigit(sumLetters(vowelLetters));
}

export function getPersonalityNumber(fullName) {
  const letters = onlyLetters(fullName);
  const consonants = letters
    .split('')
    .filter((l) => !VOWELS.includes(l))
    .join('');
  return reduceToSingleDigit(sumLetters(consonants));
}

export function getNameNumber(fullName) {
  const firstName = fullName.trim().split(/\s+/).filter(Boolean)[0] || '';
  return getExpressionNumber(firstName);
}

export function calculateNameNumerology(fullName) {
  return {
    expression: getExpressionNumber(fullName),
    soulUrge: getSoulUrgeNumber(fullName),
    personality: getPersonalityNumber(fullName),
    nameNumber: getNameNumber(fullName),
  };
}
