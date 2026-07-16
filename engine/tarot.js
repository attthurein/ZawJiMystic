/**
 * engine/tarot.js
 * Tarot card data load + deterministic daily draw (seeded by lifePath + today's date)
 */

const FALLBACK_CARD = {
  id: 0,
  name: 'The Star',
  name_mm: 'ကြယ် ကတ်',
  arcana: 'major',
  number: 17,
  meaning: 'မျှော်လင့်ချက်နှင့် ကံကောင်းခြင်း',
  love: 'ကောင်း',
  career: 'ကောင်း',
  money: 'ကောင်း',
  health: 'ကောင်း',
  advice: 'ကြိုးစားဆဲ ဖြစ်ပါ',
};

export async function loadTarotData() {
  try {
    const response = await fetch('data/tarot.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!data.cards || data.cards.length === 0) {
      return [FALLBACK_CARD];
    }
    return data.cards;
  } catch (error) {
    console.error('Failed to load data/tarot.json:', error);
    return [FALLBACK_CARD];
  }
}

/**
 * Deterministic daily draw — same person gets same card all day.
 * Seed = lifePath * 10000 + YYYYMMDD
 * No crypto random — result is reproducible when sharing.
 */
export function drawCard(cards, lifePath) {
  const today = new Date();
  const dateInt =
    today.getFullYear() * 10000 +
    (today.getMonth() + 1) * 100 +
    today.getDate();
  const seed = (lifePath || 1) * 1000000 + dateInt;
  // Simple deterministic hash (mulberry32-inspired, no dependencies)
  let h = seed >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  h = h ^ (h >>> 16);
  const index = (h >>> 0) % cards.length;
  return cards[index];
}
