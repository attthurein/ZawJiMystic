const FAQ_QUESTIONS = [
  { key: 'q1', icon: '💼' },
  { key: 'q2', icon: '📈' },
  { key: 'q3', icon: '❤️' },
  { key: 'q4', icon: '💰' },
  { key: 'q5', icon: '💚' },
  { key: 'q6', icon: '✈️' },
  { key: 'q7', icon: '📊' },
  { key: 'q8', icon: '🏡' },
  { key: 'q9', icon: '💍' },
  { key: 'q10', icon: '⚠️' },
];

export function renderFaqSection(data) {
  if (!data) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '❓ အမေးများသောမေးခွန်း ၁၀ ခု (FAQ)';
  section.appendChild(title);

  // _dailyNote was removed — getFaq no longer returns it (was incorrectly using fortune modifier)

  const list = document.createElement('div');
  list.className = 'faq-list';

  FAQ_QUESTIONS.forEach(({ key, icon }) => {
    const item = data[key];
    if (!item || !item.q) return;
    const details = document.createElement('details');
    details.className = 'faq-item';
    const summary = document.createElement('summary');
    summary.className = 'faq-item__question';
    summary.textContent = `${icon} ${item.q}`;
    details.appendChild(summary);
    const answer = document.createElement('div');
    answer.className = 'faq-item__answer';
    answer.textContent = item.a;
    details.appendChild(answer);
    list.appendChild(details);
  });

  section.appendChild(list);
  return section;
}
