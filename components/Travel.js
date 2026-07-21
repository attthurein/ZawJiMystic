export function renderTravelSection(data) {
  if (!data) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '✈️ ခရီးသွားခြင်း / နိုင်ငံခြားကံ (Travel / Foreign Luck)';
  section.appendChild(title);

  const travel = document.createElement('div');
  travel.className = 'detail-text-block';
  travel.innerHTML = `<div class="detail-text-block__label">🧳 ခရီးသွားကံ</div><p>${data.travel_luck}</p>`;
  section.appendChild(travel);

  const foreign = document.createElement('div');
  foreign.className = 'detail-text-block';
  foreign.innerHTML = `<div class="detail-text-block__label">🌏 နိုင်ငံခြားကံ</div><p>${data.foreign_luck}</p>`;
  section.appendChild(foreign);

  const visa = document.createElement('div');
  visa.className = 'detail-text-block';
  visa.innerHTML = `<div class="detail-text-block__label">🛂 PR / Visa</div><p>${data.pr_visa}</p>`;
  section.appendChild(visa);

  return section;
}
