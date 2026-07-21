export function renderEducationSection(data) {
  if (!data) {
    const fallback = document.createElement('div');
    fallback.hidden = true;
    return fallback;
  }
  const section = document.createElement('div');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '📚 ပညာရေး (Education)';
  section.appendChild(title);

  const exam = document.createElement('div');
  exam.className = 'detail-text-block';
  exam.innerHTML = `<div class="detail-text-block__label">📝 စာမေးပွဲကံ</div><p>${data.exam_luck}</p>`;
  section.appendChild(exam);

  const foreign = document.createElement('div');
  foreign.className = 'detail-text-block';
  foreign.innerHTML = `<div class="detail-text-block__label">🌍 နိုင်ငံခြားပညာရေး</div><p>${data.foreign_study}</p>`;
  section.appendChild(foreign);

  const training = document.createElement('div');
  training.className = 'detail-text-block';
  training.innerHTML = `<div class="detail-text-block__label">🎓 သင်တန်းများ</div><p>${data.training}</p>`;
  section.appendChild(training);

  return section;
}
