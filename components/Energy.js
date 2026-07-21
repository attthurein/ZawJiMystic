/**
 * components/Energy.js
 * Energy meter — visual bar rendering of Love/Career/Money/Health/Luck scores
 */

const CATEGORIES = [
  { key: 'love', icon: '❤️', label: 'အချစ်ရေး' },
  { key: 'career', icon: '💼', label: 'အလုပ်အကိုင်' },
  { key: 'money', icon: '💰', label: 'ငွေကြေး' },
  { key: 'health', icon: '💚', label: 'ကျန်းမာရေး' },
  { key: 'luck', icon: '🍀', label: 'ကံကောင်းခြင်း' },
];

export function renderEnergySection(scores) {
  if (!scores) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '⚡ စွမ်းအင် မီတာ';
  section.appendChild(title);

  const list = document.createElement('div');
  list.className = 'energy-list';

  CATEGORIES.forEach(({ key, icon, label }) => {
    const count = scores[key] || 3;
    const percent = (count / 5) * 100;

    const row = document.createElement('div');
    row.className = 'energy-row';
    row.innerHTML = `
      <span class="energy-row__label"><span>${icon}</span> ${label}</span>
      <div class="energy-bar" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
        <div class="energy-bar__fill" data-pct="${percent / 100}"></div>
      </div>
      <span class="energy-row__percent">${percent}%</span>
    `;
    list.appendChild(row);
  });

  section.appendChild(list);
  return section;
}
