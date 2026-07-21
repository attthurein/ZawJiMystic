export function renderFamilySection(data) {
  if (!data) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '🏡 မိသားစု (Family)';
  section.appendChild(title);

  const parents = document.createElement('div');
  parents.className = 'detail-text-block';
  parents.innerHTML = `<div class="detail-text-block__label">👨‍👩‍👧 မိဘဆက်ဆံရေး</div><p>${data.parents}</p>`;
  section.appendChild(parents);

  const siblings = document.createElement('div');
  siblings.className = 'detail-text-block';
  siblings.innerHTML = `<div class="detail-text-block__label">👫 ညီအစ်ကိုမောင်နှမ</div><p>${data.siblings}</p>`;
  section.appendChild(siblings);

  const relatives = document.createElement('div');
  relatives.className = 'detail-text-block';
  relatives.innerHTML = `<div class="detail-text-block__label">👪 ဆွေမျိုးဆက်ဆံရေး</div><p>${data.relatives}</p>`;
  section.appendChild(relatives);

  return section;
}
