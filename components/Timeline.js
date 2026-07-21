/**
 * components/Timeline.js
 * Daily fortune timeline — Morning / Afternoon / Evening / Night
 */

import { renderStars } from './Score.js';

const SLOTS = [
  { key: 'morning', icon: '🌅', label: 'မနက်ပိုင်း' },
  { key: 'afternoon', icon: '☀️', label: 'နေ့လယ်ပိုင်း' },
  { key: 'evening', icon: '🌇', label: 'ညနေပိုင်း' },
  { key: 'night', icon: '🌙', label: 'ညပိုင်း' },
];

export function renderTimelineSection(timeline) {
  if (!timeline) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '🕐 တစ်နေ့တာ ကံဇာတာ အချိန်ဇယား';
  section.appendChild(title);

  const list = document.createElement('div');
  list.className = 'timeline-list';

  SLOTS.forEach(({ key, icon, label }) => {
    const count = timeline[key] || 3;
    const row = document.createElement('div');
    row.className = 'timeline-row';
    row.innerHTML = `
      <span class="timeline-row__label"><span>${icon}</span> ${label}</span>
      <span class="timeline-row__stars">${renderStars(count)}</span>
    `;
    list.appendChild(row);
  });

  section.appendChild(list);
  return section;
}
