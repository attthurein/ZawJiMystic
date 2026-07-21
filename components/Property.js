export function renderPropertySection(data) {
  if (!data) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '🏠 ပိုင်ဆိုင်မှု (Property)';
  section.appendChild(title);

  const grid = document.createElement('div');
  grid.className = 'detail-grid';

  const house = document.createElement('div');
  house.className = 'detail-card';
  house.innerHTML = `<div class="detail-card__header">🏡 အိမ်</div><p class="detail-card__text">${data.house}</p>`;
  grid.appendChild(house);

  const land = document.createElement('div');
  land.className = 'detail-card';
  land.innerHTML = `<div class="detail-card__header">🌾 မြေ</div><p class="detail-card__text">${data.land}</p>`;
  grid.appendChild(land);

  const car = document.createElement('div');
  car.className = 'detail-card';
  car.innerHTML = `<div class="detail-card__header">🚗 ကား</div><p class="detail-card__text">${data.car}</p>`;
  grid.appendChild(car);

  const inheritance = document.createElement('div');
  inheritance.className = 'detail-card';
  inheritance.innerHTML = `<div class="detail-card__header">📜 အမွေ</div><p class="detail-card__text">${data.inheritance}</p>`;
  grid.appendChild(inheritance);

  section.appendChild(grid);
  return section;
}
