/**
 * components/Summary.js
 * Overall Summary card renderer — score, theme, mood, energy
 */

import { renderStars } from './Score.js';

export function renderSummarySection({ overallScore, theme, mood, energy } = {}) {
  const section = document.createElement('div');

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '🔮 ယနေ့တစ်နေ့တာ ကံဇာတာ အနှစ်ချုပ်';
  section.appendChild(title);

  const overallStars = Math.max(1, Math.min(5, Math.round(overallScore / 20)));

  const scoreRow = document.createElement('div');
  scoreRow.className = 'summary-score';
  scoreRow.innerHTML = `
    <span class="summary-score__stars">${renderStars(overallStars)}</span>
    <span class="summary-score__value">${overallScore}/100</span>
  `;
  section.appendChild(scoreRow);

  const themeEl = document.createElement('p');
  themeEl.className = 'summary-theme';
  themeEl.textContent = theme;
  section.appendChild(themeEl);

  const meta = document.createElement('div');
  meta.className = 'summary-meta';
  meta.innerHTML = `
    <div class="summary-meta__item">
      <span class="summary-meta__label">စိတ်ခံစားမှု</span>
      <span class="summary-meta__value">${mood}</span>
    </div>
    <div class="summary-meta__item">
      <span class="summary-meta__label">စွမ်းအင်</span>
      <span class="summary-meta__value">${energy}</span>
    </div>
  `;
  section.appendChild(meta);

  return section;
}
