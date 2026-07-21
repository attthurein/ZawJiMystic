/**
 * components/Score.js
 * Star rating section renderer
 */

const CATEGORIES = [
  { key: 'love', icon: '❤️', label: 'အချစ်ရေး (Love)' },
  { key: 'career', icon: '💼', label: 'အလုပ်အကိုင် (Career)' },
  { key: 'money', icon: '💰', label: 'ငွေကြေး (Money)' },
  { key: 'health', icon: '💚', label: 'ကျန်းမာရေး (Health)' },
  { key: 'luck', icon: '🍀', label: 'ကံကောင်းခြင်း (Luck)' },
];

export function renderStars(count) {
  const filled = '★'.repeat(count);
  const empty = '☆'.repeat(5 - count);
  return filled + empty;
}

export function renderScoreSection(scores) {
  if (!scores) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '⭐ ယနေ့တစ်နေ့တာ ကံဇာတာရမှတ်';
  section.appendChild(title);

  const list = document.createElement('div');
  list.className = 'score-list';

  CATEGORIES.forEach(({ key, icon, label }) => {
    const row = document.createElement('div');
    row.className = 'score-row';

    const labelEl = document.createElement('span');
    labelEl.className = 'score-label';
    labelEl.innerHTML = `<span class="score-label__icon">${icon}</span> ${label}`;

    const starsEl = document.createElement('span');
    starsEl.className = 'score-stars';
    const count = scores[key] || 3;
    starsEl.innerHTML =
      '<span class="star-filled">' +
      '★'.repeat(count) +
      '</span>' +
      '<span class="star-empty">' +
      '☆'.repeat(5 - count) +
      '</span>';

    row.appendChild(labelEl);
    row.appendChild(starsEl);
    list.appendChild(row);
  });

  section.appendChild(list);
  return section;
}
