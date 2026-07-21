export function renderPersonalitySection(data) {
  if (!data) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '🧠 ကိုယ်ရည်ကိုယ်သွေး (Personality)';
  section.appendChild(title);

  const grid = document.createElement('div');
  grid.className = 'detail-grid';

  const strengths = document.createElement('div');
  strengths.className = 'detail-card detail-card--strength';
  strengths.innerHTML = `<div class="detail-card__header">✅ အားသာချက်များ</div><ul class="detail-list">${data.strengths.map(s => `<li>${s}</li>`).join('')}</ul>`;
  grid.appendChild(strengths);

  const weaknesses = document.createElement('div');
  weaknesses.className = 'detail-card detail-card--weakness';
  weaknesses.innerHTML = `<div class="detail-card__header">⚠️ အားနည်းချက်များ</div><ul class="detail-list">${data.weaknesses.map(w => `<li>${w}</li>`).join('')}</ul>`;
  grid.appendChild(weaknesses);

  section.appendChild(grid);

  const temperament = document.createElement('div');
  temperament.className = 'detail-text-block';
  temperament.innerHTML = `<div class="detail-text-block__label">🎭 စိတ်နေစိတ်ထား</div><p>${data.temperament}</p>`;
  section.appendChild(temperament);

  const decision = document.createElement('div');
  decision.className = 'detail-text-block';
  decision.innerHTML = `<div class="detail-text-block__label">🔍 ဆုံးဖြတ်ချက်ချပုံ</div><p>${data.decision_style}</p>`;
  section.appendChild(decision);

  if (data.daily_note) {
    const daily = document.createElement('div');
    daily.className = 'detail-text-block caution-block';
    daily.innerHTML = `<div class="detail-text-block__label">📅 ယနေ့အတွက် အထူးသတိပြုရန်</div><p>${data.daily_note}</p>`;
    section.appendChild(daily);
  }

  return section;
}
