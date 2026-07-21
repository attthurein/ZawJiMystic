export function renderBusinessSection(data) {
  if (!data) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '💼 စီးပွားရေး (Business)';
  section.appendChild(title);

  const biz = document.createElement('div');
  biz.className = 'detail-text-block';
  biz.innerHTML = `<div class="detail-text-block__label">🏢 သင့်တော်သော လုပ်ငန်းများ</div><ul class="detail-list">${data.suitable_business.map(b => `<li>${b}</li>`).join('')}</ul>`;
  section.appendChild(biz);

  const invest = document.createElement('div');
  invest.className = 'detail-text-block';
  invest.innerHTML = `<div class="detail-text-block__label">💰 ရင်းနှီးမြှုပ်နှံမှု</div><p>${data.investment}</p>`;
  section.appendChild(invest);

  const partner = document.createElement('div');
  partner.className = 'detail-text-block';
  partner.innerHTML = `<div class="detail-text-block__label">🤝 မိတ်ဖက်လုပ်ငန်း</div><p>${data.partnership}</p>`;
  section.appendChild(partner);

  return section;
}
