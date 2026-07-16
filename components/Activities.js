/**
 * components/Activities.js
 * Good For Today / Things to Avoid list renderer
 */

export function renderActivitiesSection({ good, avoid }) {
  const section = document.createElement('div');

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '📌 ဒီနေ့အတွက် လမ်းညွှန်ချက်';
  section.appendChild(title);

  const grid = document.createElement('div');
  grid.className = 'activities-grid';

  const goodCol = document.createElement('div');
  goodCol.className = 'activities-col activities-col--good';
  goodCol.innerHTML = `<h3 class="activities-col__title">✅ လုပ်သင့်သည်များ</h3>`;
  const goodList = document.createElement('ul');
  goodList.className = 'activities-list';
  (good || []).forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    goodList.appendChild(li);
  });
  goodCol.appendChild(goodList);

  const avoidCol = document.createElement('div');
  avoidCol.className = 'activities-col activities-col--avoid';
  avoidCol.innerHTML = `<h3 class="activities-col__title">⚠️ ရှောင်ကြဉ်သင့်သည်များ</h3>`;
  const avoidList = document.createElement('ul');
  avoidList.className = 'activities-list';
  (avoid || []).forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    avoidList.appendChild(li);
  });
  avoidCol.appendChild(avoidList);

  grid.appendChild(goodCol);
  grid.appendChild(avoidCol);
  section.appendChild(grid);

  return section;
}
