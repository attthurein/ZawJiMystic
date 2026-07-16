/**
 * engine/score.js
 * Love / Career / Money / Health / Luck star score calculation (1–5)
 */

const CATEGORIES = ['love', 'career', 'money', 'health', 'luck'];

const DEFAULT_SCORES = { love: 3, career: 3, money: 3, health: 3, luck: 3 };

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function calculateOverallScore(scores) {
  const values = CATEGORIES.map((key) => scores[key] || 3);
  const average = values.reduce((sum, v) => sum + v, 0) / values.length;
  return clamp(Math.round(average * 20), 0, 100);
}

export function calculateTimeline(lifePath, personalDay) {
  // Each time slot uses a different prime-based offset to avoid clustering
  // All results are clamped to 1-5
  const base = personalDay;
  const lp = lifePath;
  return {
    morning:   clamp(((base + lp)     % 5) + 1, 1, 5),
    afternoon: clamp(((base + lp * 2) % 5) + 1, 1, 5),
    evening:   clamp(((base * 2 + lp) % 5) + 1, 1, 5),
    night:     clamp(((base + lp + 3) % 5) + 1, 1, 5),
  };
}

export async function calculateScores(lifePath, todayNumber, tarotCard, mahabote) {
  let numerologyData;
  try {
    const response = await fetch('data/numerology.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    numerologyData = await response.json();
  } catch (error) {
    console.error('Failed to load data/numerology.json:', error);
    return { ...DEFAULT_SCORES };
  }

  try {
    const baseScores = numerologyData.life_path_scores[String(lifePath)] || DEFAULT_SCORES;
    const todayModifier = numerologyData.today_number_modifier[String(todayNumber)] || {};
    // Major Arcana (id 0-21) = +1 bonus, Minor Arcana = 0
    // This avoids penalising the 56 minor arcana cards
    const tarotBonus = tarotCard && tarotCard.arcana === 'major' ? 1 : 0;
    const mahaboteModifier = numerologyData.mahabote_modifier[mahabote] || {};

    const scores = {};
    for (const category of CATEGORIES) {
      const rawScore =
        (baseScores[category] || 3) +
        (todayModifier[category] || 0) +
        tarotBonus +
        (mahaboteModifier[category] || 0);
      scores[category] = clamp(Math.round(rawScore), 1, 5);
    }
    return scores;
  } catch (error) {
    console.error('Score calculation error:', error);
    return { ...DEFAULT_SCORES };
  }
}
