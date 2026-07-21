/**
 * components/Lucky.js
 * Lucky info grid (number, color, time, direction)
 */

export function renderLuckySection(luckyData) {
  const section = document.createElement('div');

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '✨ ယနေ့အတွက် ကံကောင်းစေမည့် အချက်များ';
  section.appendChild(title);

  const grid = document.createElement('div');
  grid.className = 'lucky-grid';
  grid.innerHTML = `
    <div class="lucky-item">
      <span class="lucky-item__icon">🔢</span>
      <span class="lucky-item__label">ကံကိန်း</span>
      <span class="lucky-item__value">${luckyData.number}</span>
    </div>
    <div class="lucky-item">
      <span class="lucky-item__icon">🎨</span>
      <span class="lucky-item__label">ကံရောင်</span>
      <span class="lucky-item__value" style="color:${luckyData.colorHex}">${luckyData.color}</span>
    </div>
    <div class="lucky-item">
      <span class="lucky-item__icon">⏰</span>
      <span class="lucky-item__label">ကံချိန်</span>
      <span class="lucky-item__value">${luckyData.time}</span>
    </div>
    <div class="lucky-item">
      <span class="lucky-item__icon">🧭</span>
      <span class="lucky-item__label">မျက်နှာမူ</span>
      <span class="lucky-item__value">${luckyData.direction}</span>
    </div>
    <div class="lucky-item">
      <span class="lucky-item__icon">🌪️</span>
      <span class="lucky-item__label">ဓာတ်</span>
      <span class="lucky-item__value">${luckyData.element}</span>
    </div>
    <div class="lucky-item">
      <span class="lucky-item__icon">🌸</span>
      <span class="lucky-item__label">ပန်း</span>
      <span class="lucky-item__value">${luckyData.flower}</span>
    </div>
    <div class="lucky-item lucky-item--gemstone">
      <span class="lucky-item__icon">💎</span>
      <span class="lucky-item__label">ကျောက်မျက်</span>
      <span class="lucky-item__value">${luckyData.gemstone}</span>
    </div>
  `;
  if (luckyData.gemstoneImage) {
    const gemstoneItem = grid.querySelector('.lucky-item--gemstone');
    const thumb = document.createElement('img');
    thumb.className = 'lucky-item__thumb';
    thumb.src = luckyData.gemstoneImage;
    thumb.alt = luckyData.gemstone;
    thumb.loading = 'lazy';
    thumb.addEventListener('error', () => thumb.remove());
    gemstoneItem.prepend(thumb);
  }
  section.appendChild(grid);
  return section;
}
