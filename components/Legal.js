export function renderLegalSection(data) {
  if (!data) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '⚖️ ဥပဒေရေးရာ (Legal Matters)';
  section.appendChild(title);

  const general = document.createElement('div');
  general.className = 'detail-text-block';
  general.innerHTML = `<p>${data.general}</p>`;
  section.appendChild(general);

  const litigation = document.createElement('div');
  litigation.className = 'detail-text-block';
  litigation.innerHTML = `<div class="detail-text-block__label">🏛 တရားစွဲဆိုမှု</div><p>${data.litigation}</p>`;
  section.appendChild(litigation);

  const contract = document.createElement('div');
  contract.className = 'detail-text-block';
  contract.innerHTML = `<div class="detail-text-block__label">📄 စာချုပ်စာတမ်း</div><p>${data.contract}</p>`;
  section.appendChild(contract);

  return section;
}
