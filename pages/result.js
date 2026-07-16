/**
 * pages/result.js
 * Result page logic — sessionStorage restore, engine pipeline, render
 *
 * Responsibilities:
 *  - sessionStorage.getItem('userData') → missing → try URL param → redirect index.html
 *  - Promise.all engine pipeline (numerology + nameNumerology + tarot + astrology)
 *  - Score + Reading generate
 *  - Render all 11 sections
 *  - Share buttons (Facebook, Telegram, Copy Link + toast)
 *  - Global error handler
 */

import { getLifePathNumber, getTodayNumber, getPersonalDay } from '../engine/numerology.js';
import { calculateNameNumerology } from '../engine/nameNumerology.js';
import { loadTarotData, drawCard } from '../engine/tarot.js';
import { getBirthdayWeekday, getAstrologyData } from '../engine/astrology.js';
import { calculateScores, calculateOverallScore, calculateTimeline } from '../engine/score.js';
import { generateReading, getSummary, getCategoryPredictions, getActivities } from '../engine/reading.js';
import { renderScoreSection } from '../components/Score.js';
import { renderLuckySection } from '../components/Lucky.js';
import { renderTarotSection } from '../components/Tarot.js';
import { renderSummarySection } from '../components/Summary.js';
import { renderPredictionSection } from '../components/Prediction.js';
import { renderActivitiesSection } from '../components/Activities.js';
import { renderEnergySection } from '../components/Energy.js';
import { renderTimelineSection } from '../components/Timeline.js';

const MM_MONTHS = [
  'ဇန်နဝါရီ', 'ဖေဖော်ဝါရီ', 'မတ်', 'ဧပြီ', 'မေ', 'ဇွန်',
  'ဇူလိုင်', 'သြဂုတ်', 'စက်တင်ဘာ', 'အောက်တိုဘာ', 'နိုဝင်ဘာ', 'ဒီဇင်ဘာ',
];

function safeGetStorage(key) {
  try {
    const item = sessionStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (e) {
    console.warn('sessionStorage read failed:', e);
    return null;
  }
}

function showErrorBanner() {
  const banner = document.getElementById('error-banner');
  if (banner) banner.hidden = false;
}

function showToast(message, duration = 2500) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/**
 * Encode userData into a URL-safe base64 string.
 * Only stores non-sensitive fields needed to reproduce the reading.
 */
function encodeUserDataToUrl(userData) {
  try {
    const payload = {
      n: userData.myanmarName,
      e: userData.englishName || '',
      d: userData.day,
      m: userData.month,
      y: userData.year,
      g: userData.gender || '',
    };
    return btoa(encodeURIComponent(JSON.stringify(payload)));
  } catch {
    return null;
  }
}

/**
 * Decode userData from URL param ?r=<base64>
 */
function decodeUserDataFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('r');
    if (!raw) return null;
    const obj = JSON.parse(decodeURIComponent(atob(raw)));
    return {
      myanmarName: obj.n || '',
      englishName: obj.e || null,
      day:   Number(obj.d),
      month: Number(obj.m),
      year:  Number(obj.y),
      gender: obj.g || null,
      timestamp: Date.now(),
    };
  } catch {
    return null;
  }
}

async function copyLink(userData) {
  try {
    const encoded = encodeUserDataToUrl(userData);
    const base = window.location.href.split('?')[0];
    const shareUrl = encoded ? `${base}?r=${encoded}` : base;
    await navigator.clipboard.writeText(shareUrl);
    showToast('လင့်ခ်ကို ကော်ပီကူးယူပြီးပါပြီ ✓');
  } catch (e) {
    const base = window.location.href.split('?')[0];
    window.prompt('Link ကို Copy ပါ:', base);
  }
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderHeader(userData) {
  const section = document.getElementById('section-header');
  const today = new Date();
  const dateStr = `${today.getFullYear()} ခုနှစ် ${MM_MONTHS[today.getMonth()]}လ ${today.getDate()} ရက်`;

  const greeting = document.createElement('p');
  greeting.className = 'result-greeting';
  greeting.textContent = 'မင်္ဂလာပါ';

  const name = document.createElement('h1');
  name.className = 'result-name';
  name.textContent = userData.myanmarName; // textContent — XSS safe

  const date = document.createElement('p');
  date.className = 'result-date';
  date.textContent = dateStr;

  section.appendChild(greeting);
  section.appendChild(name);
  section.appendChild(date);
}

function renderNumerology(numerology) {
  const section = document.getElementById('section-numerology');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '🔢 ဂဏန်းဗေဒင် (Numerology)';

  const grid = document.createElement('div');
  grid.className = 'numerology-grid';
  grid.innerHTML = `
    <div class="numerology-item">
      <div class="numerology-item__label">Life Path</div>
      <div class="numerology-item__value">${numerology.lifePath}</div>
    </div>
    <div class="numerology-item">
      <div class="numerology-item__label">Today</div>
      <div class="numerology-item__value">${numerology.todayNumber}</div>
    </div>
    <div class="numerology-item">
      <div class="numerology-item__label">Personal</div>
      <div class="numerology-item__value">${numerology.personalDay}</div>
    </div>
  `;

  section.appendChild(title);
  section.appendChild(grid);
}

function renderNameNumerology(nameNumerology) {
  const section = document.getElementById('section-name-numerology');
  if (!nameNumerology) {
    section.hidden = true;
    return;
  }
  section.hidden = false;

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '✍️ နာမည်တွက်ကိန်း (Name Numerology)';

  const grid = document.createElement('div');
  grid.className = 'name-numerology-grid';
  grid.innerHTML = `
    <div class="name-numerology-item">
      <div class="name-numerology-item__label">Expression</div>
      <div class="name-numerology-item__value">${nameNumerology.expression}</div>
    </div>
    <div class="name-numerology-item">
      <div class="name-numerology-item__label">Soul Urge</div>
      <div class="name-numerology-item__value">${nameNumerology.soulUrge}</div>
    </div>
    <div class="name-numerology-item">
      <div class="name-numerology-item__label">Personality</div>
      <div class="name-numerology-item__value">${nameNumerology.personality}</div>
    </div>
    <div class="name-numerology-item">
      <div class="name-numerology-item__label">Name Number</div>
      <div class="name-numerology-item__value">${nameNumerology.nameNumber}</div>
    </div>
  `;

  section.appendChild(title);
  section.appendChild(grid);
}

function renderAstrology(astrologyData) {
  const section = document.getElementById('section-astrology');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '🌏 မြန်မာ့ဗေဒင် (Myanmar Astrology)';

  const grid = document.createElement('div');
  grid.className = 'astrology-grid';
  grid.innerHTML = `
    <div class="astrology-item">
      <span class="astrology-item__label">မွေးနေ့ (နေ့နံ)</span>
      <span class="astrology-item__value">${astrologyData.symbol} ${astrologyData.weekday}</span>
    </div>
    <div class="astrology-item">
      <span class="astrology-item__label">မဟာဘုတ်</span>
      <span class="astrology-item__value">${astrologyData.mahabote}</span>
    </div>
    <div class="astrology-item">
      <span class="astrology-item__label">ဂြိုဟ်</span>
      <span class="astrology-item__value">${astrologyData.planet}</span>
    </div>
    <div class="astrology-item">
      <span class="astrology-item__label">မျက်နှာမူ</span>
      <span class="astrology-item__value">${astrologyData.direction}</span>
    </div>
  `;

  section.appendChild(title);
  section.appendChild(grid);
}

function renderReading(paragraph) {
  const section = document.getElementById('section-reading');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '📖 ယနေ့တစ်နေ့တာ ဟောတမ်း';

  const p = document.createElement('p');
  p.className = 'reading-paragraph';
  p.textContent = paragraph;

  section.appendChild(title);
  section.appendChild(p);
}

function renderAdvice(advice) {
  const section = document.getElementById('section-advice');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '✅ ယနေ့အတွက် အကြံပြုချက်';

  const list = document.createElement('ul');
  list.className = 'advice-list';
  advice.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'advice-item';
    const check = document.createElement('span');
    check.className = 'advice-item__check';
    check.textContent = '☑';
    const text = document.createElement('span');
    text.textContent = item; // textContent — XSS safe
    li.appendChild(check);
    li.appendChild(text);
    list.appendChild(li);
  });

  section.appendChild(title);
  section.appendChild(list);
}

function renderQuote(quote) {
  const section = document.getElementById('section-quote');

  const text = document.createElement('p');
  text.className = 'quote-text';
  text.textContent = quote.text; // textContent — XSS safe

  const author = document.createElement('p');
  author.className = 'quote-author';
  author.textContent = `— ${quote.author}`; // textContent — XSS safe

  section.appendChild(text);
  section.appendChild(author);
}

function renderShare(userData) {
  const section = document.getElementById('section-share');
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '📤 မျှဝေရန်';

  const buttons = document.createElement('div');
  buttons.className = 'share-buttons';

  // Build shareable URL with encoded user data so recipients see actual results
  const encoded = encodeUserDataToUrl(userData);
  const base = window.location.href.split('?')[0];
  const shareUrl = encoded ? `${base}?r=${encoded}` : base;
  const encodedUrl = encodeURIComponent(shareUrl);

  buttons.innerHTML = `
    <a class="share-btn share-btn--facebook" href="https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}" target="_blank" rel="noopener noreferrer">Facebook</a>
    <a class="share-btn share-btn--telegram" href="https://t.me/share/url?url=${encodedUrl}" target="_blank" rel="noopener noreferrer">Telegram</a>
    <button class="share-btn share-btn--copy" type="button" id="copy-link-btn">လင့်ခ် ကော်ပီကူးရန်</button>
  `;

  section.appendChild(title);
  section.appendChild(buttons);

  document.getElementById('copy-link-btn').addEventListener('click', () => copyLink(userData));
}

async function initResultPage(userData) {
  const weekdayIndex = getBirthdayWeekday(userData.day, userData.month, userData.year);

  const [tarotCards, astrologyData] = await Promise.all([
    loadTarotData(),
    getAstrologyData(weekdayIndex),
  ]);

  const lifePath = getLifePathNumber(userData.day, userData.month, userData.year);
  const todayNumber = getTodayNumber();
  const personalDay = getPersonalDay(lifePath, todayNumber);

  const tarotCard = drawCard(tarotCards, lifePath);

  const nameNumerology = userData.englishName
    ? calculateNameNumerology(userData.englishName)
    : null;

  const scores = await calculateScores(lifePath, todayNumber, tarotCard, astrologyData.mahabote);
  const overallScore = calculateOverallScore(scores);
  const summary = await getSummary(lifePath, overallScore);
  const predictions = await getCategoryPredictions(lifePath, tarotCard);
  const activities = await getActivities(personalDay);
  const timeline = calculateTimeline(lifePath, personalDay);

  const reading = await generateReading({
    lifePath,
    todayNumber,
    personalDay,
    tarotCard,
    astrologyData,
    expressionNumber: nameNumerology ? nameNumerology.expression : null,
  });

  renderHeader(userData);
  document.getElementById('section-summary').appendChild(renderSummarySection({
    overallScore,
    theme: summary.theme,
    mood: summary.mood,
    energy: summary.energy,
  }));
  document.getElementById('section-scores').appendChild(renderScoreSection(scores));
  document.getElementById('section-energy').appendChild(renderEnergySection(scores));
  document.getElementById('section-timeline').appendChild(renderTimelineSection(timeline));
  document.getElementById('section-lucky').appendChild(renderLuckySection({
    number: astrologyData.luckyNumber,
    color: astrologyData.luckyColor,
    colorHex: astrologyData.luckyColorHex,
    time: astrologyData.luckyTime,
    direction: astrologyData.direction,
    element: astrologyData.element,
    flower: astrologyData.flower,
    gemstone: astrologyData.gemstone,
  }));
  document.getElementById('section-tarot').appendChild(renderTarotSection(tarotCard));
  document.getElementById('section-prediction').appendChild(renderPredictionSection(predictions));
  document.getElementById('section-activities').appendChild(renderActivitiesSection(activities));
  renderNumerology({ lifePath, todayNumber, personalDay });
  renderNameNumerology(nameNumerology);
  renderAstrology(astrologyData);
  renderReading(reading.paragraph);
  renderAdvice(reading.advice);
  renderQuote(reading.quote);
  renderShare(userData);
}

window.addEventListener('error', (event) => {
  console.error('Global error:', event.error || event.message);
  showErrorBanner();
});

document.addEventListener('DOMContentLoaded', () => {
  // 1. Try sessionStorage first (normal flow from index.html form)
  let userData = safeGetStorage('userData');

  // 2. Fallback: try URL param ?r=<base64> (shared link flow)
  if (!userData) {
    userData = decodeUserDataFromUrl();
  }

  // 3. Neither exists — send back to form
  if (!userData) {
    window.location.replace('index.html');
    return;
  }

  initResultPage(userData).catch((error) => {
    console.error('Failed to render result page:', error);
    showErrorBanner();
  });
});
