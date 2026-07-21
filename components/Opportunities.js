export function renderOpportunitiesSection(data) {
  if (!data) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '🎯 အခွင့်အရေးများ / အန္တရာယ်ရှိနိုင်သောကာလ (Opportunities & Risks)';
  section.appendChild(title);

  const opp = document.createElement('div');
  opp.className = 'detail-text-block detail-card--strength';
  opp.innerHTML = `<div class="detail-text-block__label">🌟 အခွင့်အရေးများ</div><p>${data.opportunities}</p>`;
  section.appendChild(opp);

  const risks = document.createElement('div');
  risks.className = 'detail-text-block detail-card--weakness';
  risks.innerHTML = `<div class="detail-text-block__label">⚠️ အန္တရာယ်ရှိနိုင်သောအချက်များ</div><p>${data.risks}</p>`;
  section.appendChild(risks);

  const danger = document.createElement('div');
  danger.className = 'detail-text-block caution-block';
  danger.innerHTML = `<div class="detail-text-block__label">📅 အထူးသတိထားရမည့်ကာလ</div><p>${data.danger_periods}</p>`;
  section.appendChild(danger);

  return section;
}
