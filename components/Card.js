/**
 * components/Card.js
 * Tarot card visual display element
 */

export function renderCard(tarotCard) {
  const wrap = document.createElement('div');
  wrap.className = 'tarot-card-flip';

  const inner = document.createElement('div');
  inner.className = 'tarot-card-flip__inner';

  /* Card back (shown initially, flips on reveal) */
  const back = document.createElement('div');
  back.className = 'tarot-card-flip__back tarot-card-art';
  back.innerHTML = `
    <span class="tarot-card-art__emoji">🔮</span>
    <span style="font-size: var(--text-xs); color: var(--text-secondary);">ကတ်ဖွင့်ရန်</span>
  `;

  /* Card front (the actual card art) */
  const front = document.createElement('div');
  front.className = 'tarot-card-flip__front';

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

  front.appendChild(art);
  inner.appendChild(back);
  inner.appendChild(front);
  wrap.appendChild(inner);

  /* Flip on click or after a short delay */
  requestAnimationFrame(() => {
    setTimeout(() => wrap.classList.add('tarot-card-flip--revealed'), 600);
  });

  wrap.addEventListener('click', () => {
    wrap.classList.toggle('tarot-card-flip--revealed');
  });

  return wrap;
}
