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

import { loadJson, clearExpiredCache } from '../engine/utils.js';
import { getLifePathNumber, getTodayNumber, getPersonalDay } from '../engine/numerology.js';
import { calculateNameNumerology } from '../engine/nameNumerology.js';
import { loadTarotData, drawCard } from '../engine/tarot.js';
import { getBirthdayWeekday, getAstrologyData } from '../engine/astrology.js';
import { calculateScores, calculateOverallScore, calculateTimeline } from '../engine/score.js';
import {
  generateReading,
  getSummary,
  getCategoryPredictions,
  getActivities,
} from '../engine/reading.js';
import { renderScoreSection } from '../components/Score.js';
import { renderLuckySection } from '../components/Lucky.js';
import { renderTarotSection } from '../components/Tarot.js';
import { renderSummarySection } from '../components/Summary.js';
import { renderPredictionSection } from '../components/Prediction.js';
import { renderActivitiesSection } from '../components/Activities.js';
import { renderEnergySection } from '../components/Energy.js';
import { renderTimelineSection } from '../components/Timeline.js';
import {
  getPersonality, getFortune, getBusiness, getMarriage, getFamily,
  getEducation, getTravel, getProperty, getLegal, getFriends,
  getOpportunities, getFaq,
} from '../engine/detailedReading.js';
import { renderPersonalitySection } from '../components/Personality.js';
import { renderFortuneSection } from '../components/Fortune.js';
import { renderBusinessSection } from '../components/Business.js';
import { renderMarriageSection } from '../components/Marriage.js';
import { renderFamilySection } from '../components/Family.js';
import { renderEducationSection } from '../components/Education.js';
import { renderTravelSection } from '../components/Travel.js';
import { renderPropertySection } from '../components/Property.js';
import { renderLegalSection } from '../components/Legal.js';
import { renderFriendsSection } from '../components/Friends.js';
import { renderOpportunitiesSection } from '../components/Opportunities.js';
import { renderFaqSection } from '../components/Faq.js';
import { initAnalytics, grantConsent, hasConsent, trackEvent } from '../assets/js/analytics.js';
import { calculateAll } from '../engine/westernAstrology.js';
import { calculateChineseAll } from '../engine/chineseZodiac.js';

const STORAGE_KEY = 'userData';

const MM_MONTHS = [
  'ဇန်နဝါရီ',
  'ဖေဖော်ဝါရီ',
  'မတ်',
  'ဧပြီ',
  'မေ',
  'ဇွန်',
  'ဇူလိုင်',
  'သြဂုတ်',
  'စက်တင်ဘာ',
  'အောက်တိုဘာ',
  'နိုဝင်ဘာ',
  'ဒီဇင်ဘာ',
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

function showLoading(show) {
  const overlay = document.getElementById('result-loading');
  const container = document.getElementById('result-container');
  if (overlay) {
    overlay.setAttribute('aria-hidden', String(!show));
    if (show) overlay.classList.add('visible');
    else overlay.classList.remove('visible');
  }
  if (container) container.setAttribute('aria-busy', String(show));
}

function showErrorBanner(show = true) {
  const banner = document.getElementById('error-banner');
  if (banner) banner.hidden = !show;
}

function showToast(message, duration = 2500) {
  const toast = document.getElementById('toast');
  if (!toast) return;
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
      h: userData.hour ?? 12,
      i: userData.minute ?? 0,
      la: userData.latitude ?? 16.8661,
      lo: userData.longitude ?? 96.1951,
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
      day: Number(obj.d),
      month: Number(obj.m),
      year: Number(obj.y),
      gender: obj.g || null,
      hour: obj.h ?? 12,
      minute: obj.i ?? 0,
      latitude: obj.la ?? 16.8661,
      longitude: obj.lo ?? 96.1951,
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
    trackEvent('reading_share', { method: 'copy_link' });
    showToast('လင့်ခ်ကို ကော်ပီကူးယူပြီးပါပြီ ✓');
  } catch (e) {
    const base = window.location.href.split('?')[0];
    window.prompt('လင့်ခ်ကို ကူးယူပါ:', base);
  }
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
  title.textContent = '🔢 ဂဏန်းဗေဒင်';

  const grid = document.createElement('div');
  grid.className = 'numerology-grid';
  grid.innerHTML = `
    <div class="numerology-item">
      <div class="numerology-item__label">ဘဝလမ်းကြောင်း</div>
      <div class="numerology-item__value">${numerology.lifePath}</div>
    </div>
    <div class="numerology-item">
      <div class="numerology-item__label">ယနေ့ဂဏန်း</div>
      <div class="numerology-item__value">${numerology.todayNumber}</div>
    </div>
    <div class="numerology-item">
      <div class="numerology-item__label">ကိုယ်ပိုင်နေ့ကိန်း</div>
      <div class="numerology-item__value">${numerology.personalDay}</div>
    </div>
  `;

  section.appendChild(title);
  section.appendChild(grid);
}

function renderNameNumerology(nameNumerology, meanings) {
  const section = document.getElementById('section-name-numerology');
  if (!nameNumerology) {
    section.hidden = true;
    return;
  }
  section.hidden = false;

  const title = document.createElement('h2');
  title.className = 'section-title';
  title.textContent = '✍️ နာမည်တွက်ကိန်း';

  const grid = document.createElement('div');
  grid.className = 'name-numerology-grid';

  const items = [
    { label: 'ထုတ်ဖော်ကိန်း', value: nameNumerology.expression, meaning: meanings?.expression },
    { label: 'စိတ်ဆန္ဒကိန်း', value: nameNumerology.soulUrge, meaning: meanings?.soul_urge },
    { label: 'ပင်ကိုယ်ကိန်း', value: nameNumerology.personality, meaning: meanings?.personality },
    { label: 'အမည်ကိန်း', value: nameNumerology.nameNumber, meaning: meanings?.name },
  ];

  items.forEach(({ label, value, meaning }) => {
    const div = document.createElement('div');
    div.className = 'name-numerology-item';
    div.innerHTML = `
      <div class="name-numerology-item__label">${label}</div>
      <div class="name-numerology-item__value">${value}</div>
      ${meaning ? `<div class="name-numerology-item__meaning">${meaning}</div>` : ''}
    `;
    grid.appendChild(div);
  });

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
  title.textContent = '📖 ယနေ့တစ်နေ့တာ ဟောချက်';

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

  buttons
    .querySelector('.share-btn--facebook')
    .addEventListener('click', () => trackEvent('reading_share', { method: 'facebook' }));
  buttons
    .querySelector('.share-btn--telegram')
    .addEventListener('click', () => trackEvent('reading_share', { method: 'telegram' }));
  document.getElementById('copy-link-btn').addEventListener('click', () => copyLink(userData));
}

function renderWesternAstrology(result) {
  if (!result) {
    const section = document.getElementById('section-western-astrology');
    if (section) section.hidden = true;
    return;
  }
  const section = document.getElementById('section-western-astrology');
  section.hidden = false;
  const h2 = document.createElement('h2');
  h2.className = 'section-title';
  h2.textContent = '♄ အနောက်တိုင်း ဗေဒင်';
  section.appendChild(h2);

  const pivot = document.createElement('div');
  pivot.className = 'western-pivot';
  pivot.innerHTML = `
    <div class="western-pivot__item"><span class="western-pivot__label">☀ နေ (Sun)</span><span class="western-pivot__value">${result.sunSign.symbol} ${result.sunSign.name_mm}</span></div>
    <div class="western-pivot__item"><span class="western-pivot__label">☽ လ (Moon)</span><span class="western-pivot__value">${result.moonSign.symbol} ${result.moonSign.name_mm}</span></div>
    <div class="western-pivot__item"><span class="western-pivot__label">↑ ထွက်ရာ (Rising)</span><span class="western-pivot__value">${result.risingSign.symbol} ${result.risingSign.name_mm}</span></div>
  `;
  section.appendChild(pivot);

  const details = document.createElement('details');
  details.className = 'western-details';
  const summary = document.createElement('summary');
  summary.textContent = 'အသေးစိတ် ဂြိုဟ်ဇယားများ';
  details.appendChild(summary);

  const planetsSection = document.createElement('div');
  planetsSection.className = 'western-subsection';
  const pTitle = document.createElement('h3');
  pTitle.textContent = 'ဂြိုဟ်များ၏ တည်နေရာ';
  planetsSection.appendChild(pTitle);
  const pGrid = document.createElement('div');
  pGrid.className = 'western-planet-grid';
  result.natalPlanets.forEach((p) => {
    const item = document.createElement('div');
    item.className = 'western-planet-item';
    item.innerHTML = `
      <div class="western-planet-item__symbol">${p.symbol}</div>
      <div class="western-planet-item__name">${p.name_mm}</div>
      <div class="western-planet-item__sign">${p.sign.symbol} ${p.sign.name_mm} ${p.sign.degreeStr}</div>
      ${p.retrograde ? '<div class="western-planet-item__rx">℞</div>' : ''}
    `;
    pGrid.appendChild(item);
  });
  planetsSection.appendChild(pGrid);
  details.appendChild(planetsSection);

  if (result.aspects.length > 0) {
    const aSection = document.createElement('div');
    aSection.className = 'western-subsection';
    const aTitle = document.createElement('h3');
    aTitle.textContent = 'ဂြိုဟ်ဆက်သွယ်ချက်များ';
    aSection.appendChild(aTitle);
    const aList = document.createElement('div');
    aList.className = 'western-aspect-list';
    result.aspects.forEach((a) => {
      if (a.exact || a.orb <= 3) {
        const item = document.createElement('div');
        item.className = 'western-aspect-item';
        item.innerHTML = `<span>${a.p1Symbol} ${a.aspectName_mm} ${a.p2Symbol}</span><span class="western-aspect-item__orb">${a.symbol} ${a.angle}°</span>`;
        aList.appendChild(item);
      }
    });
    aSection.appendChild(aList);
    details.appendChild(aSection);
  }

  if (result.transits.length > 0) {
    const tSection = document.createElement('div');
    tSection.className = 'western-subsection';
    const tTitle = document.createElement('h3');
    tTitle.textContent = 'ယနေ့ ဂြိုဟ်ရွေ့လျားမှု';
    tSection.appendChild(tTitle);
    const tList = document.createElement('div');
    tList.className = 'western-aspect-list';
    result.transits.forEach((t) => {
      const item = document.createElement('div');
      item.className = 'western-aspect-item';
      item.innerHTML = `<span>${t.transitPlanetSymbol} ${t.aspect.aspectName_mm}</span><span class="western-aspect-item__orb">${t.transitSign.name_mm} (${t.aspect.symbol})</span>`;
      tList.appendChild(item);
    });
    tSection.appendChild(tList);
    details.appendChild(tSection);
  }

  if (result.houses.length > 0) {
    const hSection = document.createElement('div');
    hSection.className = 'western-subsection';
    const hTitle = document.createElement('h3');
    hTitle.textContent = 'အိမ်များ — ပထမအိမ် = ထွက်ရာ';
    hSection.appendChild(hTitle);
    const hGrid = document.createElement('div');
    hGrid.className = 'western-houses-grid';
    result.houses.forEach((h) => {
      const item = document.createElement('div');
      item.className = 'western-house-item';
      item.innerHTML = `<div class="western-house-item__num">${h.num}</div><div class="western-house-item__sign">${h.sign.symbol} ${h.sign.name_mm}</div><div class="western-house-item__name">${h.name_mm}</div>`;
      hGrid.appendChild(item);
    });
    hSection.appendChild(hGrid);
    details.appendChild(hSection);
  }

  section.appendChild(details);
}

function renderChineseZodiac(result) {
  const section = document.getElementById('section-chinese-zodiac');
  section.hidden = false;
  const h2 = document.createElement('h2');
  h2.className = 'section-title';
  h2.textContent = '🐉 တရုတ်ဗေဒင် (Chinese Zodiac)';
  section.appendChild(h2);

  const grid = document.createElement('div');
  grid.className = 'chinese-grid';
  grid.innerHTML = `
    <div class="chinese-item">
      <div class="chinese-item__label">ရာသီခွင်ကောင်</div>
      <div class="chinese-item__value">${result.chineseZodiac.symbol} ${result.chineseZodiac.animal_mm} (${result.chineseZodiac.animal})</div>
    </div>
    <div class="chinese-item">
      <div class="chinese-item__label">၀တ္ထုဓာတ် (Wu Xing)</div>
      <div class="chinese-item__value">${result.wuXing.symbol} ${result.wuXing.element_mm} (${result.wuXing.element}) — ${result.wuXing.yinYang}</div>
    </div>
    <div class="chinese-item">
      <div class="chinese-item__label">Heavenly Stem</div>
      <div class="chinese-item__value">${result.heavenlyStem.stem}</div>
    </div>
    <div class="chinese-item">
      <div class="chinese-item__label">Earthly Branch</div>
      <div class="chinese-item__value">${result.earthlyBranch.branch}</div>
    </div>
  `;
  section.appendChild(grid);
}

function safeRender(id, renderFn) {
  const el = document.getElementById(id);
  if (!el) return;
  try {
    const child = renderFn();
    if (child) el.appendChild(child);
  } catch (e) {
    console.warn(`Failed to render #${id}:`, e);
    const err = document.createElement('p');
    err.className = 'error-msg';
    err.textContent = 'ဤအပိုင်းကို ဖတ်ရှု၍မရပါ';
    el.appendChild(err);
  }
}

async function initResultPage(userData) {
  showLoading(true);
  showErrorBanner(false);

  try {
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

    let nameMeanings = null;
    if (nameNumerology) {
      try {
        const nnData = await loadJson('data/nameNumerology.json');
        nameMeanings = nnData?.number_meanings?.[String(nameNumerology.expression)] || null;
      } catch (e) {
        console.warn('nameNumerology meanings fetch failed:', e);
      }
    }

    const reading = await generateReading({
      lifePath,
      todayNumber,
      personalDay,
      tarotCard,
      astrologyData,
      expressionNumber: nameNumerology ? nameNumerology.expression : null,
    });

    let westernResult = null;
    try {
      westernResult = await calculateAll({
        year: userData.year,
        month: userData.month,
        day: userData.day,
        hour: userData.hour ?? 12,
        minute: userData.minute ?? 0,
        latitude: userData.latitude ?? 16.8661,
        longitude: userData.longitude ?? 96.1951,
      });
    } catch (e) {
      console.warn('Western Astrology failed:', e);
    }

    renderHeader(userData);
    safeRender('section-summary', () =>
      renderSummarySection({
        overallScore,
        theme: summary.theme,
        mood: summary.mood,
        energy: summary.energy,
      }),
    );
    safeRender('section-scores', () => renderScoreSection(scores));
    safeRender('section-energy', () => renderEnergySection(scores));
    safeRender('section-timeline', () => renderTimelineSection(timeline));
    safeRender('section-lucky', () =>
      renderLuckySection({
        number: astrologyData.luckyNumber,
        color: astrologyData.luckyColor,
        colorHex: astrologyData.luckyColorHex,
        time: astrologyData.luckyTime,
        direction: astrologyData.direction,
        element: astrologyData.element,
        flower: astrologyData.flower,
        gemstone: astrologyData.gemstone,
        gemstoneImage: astrologyData.gemstoneImage,
      }),
    );
    safeRender('section-tarot', () => renderTarotSection(tarotCard));
    safeRender('section-prediction', () => renderPredictionSection(predictions));
    safeRender('section-activities', () => renderActivitiesSection(activities));
    renderNumerology({ lifePath, todayNumber, personalDay });
    renderNameNumerology(nameNumerology, nameMeanings);
    renderAstrology(astrologyData);
    let chineseResult = null;
    try {
      chineseResult = calculateChineseAll(userData.year, userData.month, userData.day);
    } catch (e) {
      console.warn('Chinese Astrology failed:', e);
    }
    if (westernResult) renderWesternAstrology(westernResult);
    if (chineseResult) renderChineseZodiac(chineseResult);
    renderReading(reading.paragraph);
    renderAdvice(reading.advice);
    renderQuote(reading.quote);

    const dailyOpts = { personalDay, tarotCard, astrologyData };

    const [personality, fortune, business, marriage, family, education, travel, property, legal, friends, opportunities, faq] = await Promise.all([
      getPersonality(lifePath, dailyOpts),
      getFortune(lifePath, dailyOpts),
      getBusiness(lifePath, dailyOpts),
      getMarriage(lifePath, dailyOpts),
      getFamily(lifePath, dailyOpts),
      getEducation(lifePath, dailyOpts),
      getTravel(lifePath, dailyOpts),
      getProperty(lifePath, dailyOpts),
      getLegal(lifePath, dailyOpts),
      getFriends(lifePath, dailyOpts),
      getOpportunities(lifePath, dailyOpts),
      getFaq(lifePath, dailyOpts),
    ]);

    safeRender('section-personality', () => renderPersonalitySection(personality));
    safeRender('section-fortune', () => renderFortuneSection(fortune));
    safeRender('section-business', () => renderBusinessSection(business));
    safeRender('section-marriage', () => renderMarriageSection(marriage));
    safeRender('section-family', () => renderFamilySection(family));
    safeRender('section-education', () => renderEducationSection(education));
    safeRender('section-travel', () => renderTravelSection(travel));
    safeRender('section-property', () => renderPropertySection(property));
    safeRender('section-legal', () => renderLegalSection(legal));
    safeRender('section-friends', () => renderFriendsSection(friends));
    safeRender('section-opportunities', () => renderOpportunitiesSection(opportunities));
    safeRender('section-faq', () => renderFaqSection(faq));

    renderShare(userData);

    trackEvent('reading_complete', {
      life_path: lifePath,
      weekday: astrologyData.weekday,
      tarot_card: tarotCard.name_mm,
      tarot_arcana: tarotCard.arcana,
      overall_score: overallScore,
    });

    const breakdown = document.getElementById('section-breakdown');
    if (breakdown) {
      breakdown.addEventListener('toggle', () => {
        if (breakdown.open) trackEvent('feature_view', { screen_name: 'breakdown' });
      });
    }

    showLoading(false);
  } catch (error) {
    console.warn('Failed to render result page:', error);
    showLoading(false);
    showErrorBanner(true);
  }
}

window.addEventListener('error', (event) => {
  console.warn('Global error:', event.error || event.message);
  showLoading(false);
  showErrorBanner(true);
});

document.getElementById('retry-btn')?.addEventListener('click', () => {
  const userData = safeGetStorage(STORAGE_KEY) || decodeUserDataFromUrl();
  if (userData) initResultPage(userData);
  else window.location.replace('index.html');
});

document.addEventListener('DOMContentLoaded', () => {
  // Hide cookie banner if consent already given
  if (hasConsent()) {
    const banner = document.getElementById('cookie-banner');
    if (banner) banner.hidden = true;
  }

  // Clear expired cache (previous day's data)
  clearExpiredCache(STORAGE_KEY);

  // 1. Try sessionStorage first (normal flow from index.html form)
  let userData = safeGetStorage(STORAGE_KEY);

  // 2. Fallback: try URL param ?r=<base64> (shared link flow)
  if (!userData) {
    userData = decodeUserDataFromUrl();
  }

  // 3. Neither exists — send back to form
  if (!userData) {
    window.location.replace('index.html');
    return;
  }

  // Cookie consent handler
  const cookieBtn = document.getElementById('cookie-accept');
  if (cookieBtn) {
    cookieBtn.addEventListener('click', () => {
      grantConsent();
      document.getElementById('cookie-banner').hidden = true;
      initAnalytics();
    });
  }

  // Only init analytics + fire screen_view if consent has been granted
  if (hasConsent()) {
    initAnalytics();
    trackEvent('screen_view', { screen_name: 'result' });
  }

  initResultPage(userData).catch((error) => {
    console.warn('Failed to render result page:', error);
    showErrorBanner();
  });
});
