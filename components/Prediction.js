/**
 * components/Prediction.js
 * Category-based prediction cards — Love / Career / Money / Health
 */

const CATEGORIES = [
  { key: 'love', icon: '❤️', label: 'အချစ်ရေး' },
  { key: 'career', icon: '💼', label: 'အလုပ်အကိုင်' },
  { key: 'money', icon: '💰', label: 'ငွေကြေး' },
  { key: 'health', icon: '💚', label: 'ကျန်းမာရေး' },
];

export function renderPredictionSection(predictions) {
  if (!predictions) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '📋 အမျိုးအစားအလိုက် ဟောကိန်းများ';
  section.appendChild(title);

  const grid = document.createElement('div');
  grid.className = 'prediction-grid';

  CATEGORIES.forEach(({ key, icon, label }) => {
    const card = document.createElement('div');
    card.className = 'prediction-card';
    card.innerHTML = `
      <div class="prediction-card__header">
        <span class="prediction-card__icon">${icon}</span>
        <span class="prediction-card__label">${label}</span>
      </div>
      <p class="prediction-card__text">${predictions[key] || ''}</p>
    `;
    grid.appendChild(card);
  });

  section.appendChild(grid);
  return section;
}
