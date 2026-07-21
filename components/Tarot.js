/**
 * components/Tarot.js
 * Full tarot section (card art + all fields)
 */

import { renderCard } from './Card.js';

const FIELD_META = [
  { key: 'love', icon: '❤️', label: 'အချစ်ရေး' },
  { key: 'career', icon: '💼', label: 'အလုပ်အကိုင်' },
  { key: 'money', icon: '💰', label: 'ငွေကြေး' },
  { key: 'health', icon: '💚', label: 'ကျန်းမာရေး' },
];

export function renderTarotSection(tarotCard) {
  if (!tarotCard) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '🃏 ယနေ့ကျရောက်သော Tarot ကတ်၏ အဓိပ္ပာယ်';
  section.appendChild(title);

  const layout = document.createElement('div');
  layout.className = 'tarot-layout';

  const artWrap = document.createElement('div');
  artWrap.className = 'tarot-card-art-wrap';
  artWrap.appendChild(renderCard(tarotCard));
  const arcanaBadge = document.createElement('span');
  arcanaBadge.className = 'tarot-arcana-badge';
  arcanaBadge.textContent = tarotCard.arcana === 'major' ? 'Major Arcana' : 'Minor Arcana';
  artWrap.appendChild(arcanaBadge);
  layout.appendChild(artWrap);

  const info = document.createElement('div');
  info.className = 'tarot-card-info';

  const header = document.createElement('div');
  header.innerHTML = `
    <div class="tarot-card-name">${tarotCard.name}</div>
    <div class="tarot-card-name-mm">${tarotCard.name_mm}</div>
  `;
  info.appendChild(header);

  const meaning = document.createElement('p');
  meaning.className = 'tarot-meaning';
  meaning.textContent = tarotCard.meaning;
  info.appendChild(meaning);

  const fieldGrid = document.createElement('div');
  fieldGrid.className = 'tarot-field-grid';
  FIELD_META.forEach(({ key, icon, label }) => {
    const field = document.createElement('div');
    field.className = 'tarot-field-card';
    field.innerHTML = `
      <div class="tarot-field-card__header"><span>${icon}</span> ${label}</div>
      <div class="tarot-field-card__text">${tarotCard[key]}</div>
    `;
    fieldGrid.appendChild(field);
  });
  info.appendChild(fieldGrid);

  const advice = document.createElement('div');
  advice.className = 'tarot-advice';
  advice.innerHTML = `<span class="tarot-advice__icon">📝</span> ${tarotCard.advice}`;
  info.appendChild(advice);

  layout.appendChild(info);

  section.appendChild(layout);
  return section;
}
