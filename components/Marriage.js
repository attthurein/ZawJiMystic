export function renderMarriageSection(data) {
  if (!data) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '💑 အိမ်ထောင်ရေး (Marriage)';
  section.appendChild(title);

  const timing = document.createElement('div');
  timing.className = 'detail-text-block';
  timing.innerHTML = `<div class="detail-text-block__label">💍 အိမ်ထောင်ကျချိန်</div><p>${data.marriage_timing}</p>`;
  section.appendChild(timing);

  const spouse = document.createElement('div');
  spouse.className = 'detail-text-block';
  spouse.innerHTML = `<div class="detail-text-block__label">👤 အိမ်ထောင်ဖက်လက္ခဏာ</div><p>${data.spouse_traits}</p>`;
  section.appendChild(spouse);

  const children = document.createElement('div');
  children.className = 'detail-text-block';
  children.innerHTML = `<div class="detail-text-block__label">👶 သားသမီးကံ</div><p>${data.children_luck}</p>`;
  section.appendChild(children);

  return section;
}
