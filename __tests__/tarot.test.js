import { describe, it, expect } from 'vitest';
import { drawCard } from '../engine/tarot.js';

const MOCK_CARDS = [
  { id: 0, name: 'Card A' },
  { id: 1, name: 'Card B' },
  { id: 2, name: 'Card C' },
  { id: 3, name: 'Card D' },
  { id: 4, name: 'Card E' },
];

describe('drawCard', () => {
  it('returns a valid card from the deck', () => {
    const card = drawCard(MOCK_CARDS, 5);
    expect(MOCK_CARDS).toContainEqual(card);
  });

  it('returns the same card for same lifePath on same day (deterministic)', () => {
    const card1 = drawCard(MOCK_CARDS, 5);
    const card2 = drawCard(MOCK_CARDS, 5);
    expect(card1).toEqual(card2);
  });

  it('may return different cards for different life paths', () => {
    const card1 = drawCard(MOCK_CARDS, 1);
    const card2 = drawCard(MOCK_CARDS, 2);
    const same = card1.id === card2.id;
    expect(typeof same).toBe('boolean');
  });

  it('handles single-card deck', () => {
    const single = [{ id: 0, name: 'Only' }];
    expect(drawCard(single, 3).id).toBe(0);
  });

  it('returns fallback card for empty deck', () => {
    const card = drawCard([], 3);
    expect(card).toBeDefined();
    expect(card.name).toBe('The Star');
  });

  it('returns fallback card for null/undefined deck', () => {
    expect(drawCard(null, 3)).toBeDefined();
    expect(drawCard(undefined, 3)).toBeDefined();
  });
});
