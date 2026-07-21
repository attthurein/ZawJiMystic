export function renderFortuneSection(data) {
  if (!data) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '🔮 ကံကြမ္မာအခြေအနေ (Overall Fortune)';
  section.appendChild(title);

  const overall = document.createElement('div');
  overall.className = 'detail-text-block';
  overall.innerHTML = `<p>${data.overall}</p>`;
  section.appendChild(overall);

  const upcoming = document.createElement('div');
  upcoming.className = 'detail-text-block';
  upcoming.innerHTML = `<div class="detail-text-block__label">📅 ရှေ့လများ/နှစ်များအတွင်း အပြောင်းအလဲ</div><p>${data.upcoming_changes}</p>`;
  section.appendChild(upcoming);

  const caution = document.createElement('div');
  caution.className = 'detail-text-block caution-block';
  caution.innerHTML = `<div class="detail-text-block__label">⚠️ သတိထားရမည့်ကာလ</div><p>${data.caution_periods}</p>`;
  section.appendChild(caution);

  return section;
}
