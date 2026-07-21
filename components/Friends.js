export function renderFriendsSection(data) {
  if (!data) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '🤝 မိတ်ဆွေ / လုပ်ဖော်ကိုင်ဖက် (Friends & Coworkers)';
  section.appendChild(title);

  const grid = document.createElement('div');
  grid.className = 'detail-grid';

  const trustworthy = document.createElement('div');
  trustworthy.className = 'detail-card detail-card--strength';
  trustworthy.innerHTML = `<div class="detail-card__header">✅ ယုံကြည်ရသူများ</div><p class="detail-card__text">${data.trustworthy}</p>`;
  grid.appendChild(trustworthy);

  const beware = document.createElement('div');
  beware.className = 'detail-card detail-card--weakness';
  beware.innerHTML = `<div class="detail-card__header">⚠️ သတိထားရသူများ</div><p class="detail-card__text">${data.beware}</p>`;
  grid.appendChild(beware);

  section.appendChild(grid);

  const coworker = document.createElement('div');
  coworker.className = 'detail-text-block';
  coworker.innerHTML = `<div class="detail-text-block__label">🏢 လုပ်ဖော်ကိုင်ဖက်များ</div><p>${data.coworker}</p>`;
  section.appendChild(coworker);

  return section;
}
