/**
 * components/Card.js
 * Tarot card visual display element
 */

export function renderCard(tarotCard) {
  const art = document.createElement('div');
  art.className = 'tarot-card-art';

  if (tarotCard.image) {
    const img = document.createElement('img');
    img.className = 'tarot-card-art__img';
    img.src = tarotCard.image;
    img.alt = `${tarotCard.name} — ${tarotCard.name_mm}`;
    img.loading = 'lazy';
    img.onerror = () => {
      art.innerHTML = `
        <span class="tarot-card-art__emoji">🃏</span>
        <span>${tarotCard.name_mm}</span>
      `;
    };
    art.appendChild(img);
  } else {
    art.innerHTML = `
      <span class="tarot-card-art__emoji">🃏</span>
      <span>${tarotCard.name_mm}</span>
    `;
  }

  return art;
}
