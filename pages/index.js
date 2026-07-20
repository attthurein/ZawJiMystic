/**
 * pages/index.js
 * Home page + Input form logic
 *
 * Responsibilities:
 *  - "စတင်မည်" button → input section show
 *  - Form submit → validate → loading overlay → sessionStorage → result.html navigate
 *  - Minimum 1.2s loading display, navigate as soon as data is saved (no arbitrary fixed delay)
 */

import { initForm } from '../components/Form.js';
import { initAnalytics, trackEvent } from '../assets/js/analytics.js';

function getTodayDateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function safeSetStorage(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.warn('sessionStorage unavailable:', e);
    return false;
  }
}

function isCacheExpired(data) {
  return !data || data.dateKey !== getTodayDateKey();
}

function clearExpiredCache() {
  try {
    const raw = sessionStorage.getItem('userData');
    if (raw) {
      const data = JSON.parse(raw);
      if (isCacheExpired(data)) sessionStorage.removeItem('userData');
    }
  } catch { /* ignore */ }
}

function showLoading() {
  const overlay = document.getElementById('loading-overlay');
  overlay.classList.add('visible');
  overlay.setAttribute('aria-hidden', 'false');
  document
    .querySelectorAll('#reading-form input, #reading-form select, #reading-form button')
    .forEach((el) => { el.disabled = true; });
  // Move focus to loading overlay for screen readers
  const loadingText = overlay.querySelector('.loading-text');
  if (loadingText) loadingText.focus();
}

function startCalculation(userData) {
  // Dismiss mobile keyboard
  if (document.activeElement && typeof document.activeElement.blur === 'function') {
    document.activeElement.blur();
  }
  showLoading();
  const MIN_DISPLAY_MS = 1200; // minimum loading animation time (UX feel)
  const startTime = Date.now();

  const stored = safeSetStorage('userData', { ...userData, dateKey: getTodayDateKey(), timestamp: Date.now() });
  if (!stored) {
    // sessionStorage failed — show error and re-enable form
    const banner = document.getElementById('form-error-banner');
    if (banner) {
      banner.textContent = 'ဘရောင်ဇာ သိမ်းဆည်းမှု မရနိုင်ပါ။ ကိုယ်ရေးကိုယ်တာမုဒ်ဖြင့် ဖွင့်ထားပါက ပုံမှန်စနစ်ဖြင့် ကြိုးစားပါ။';
      banner.hidden = false;
    }
    document
      .querySelectorAll('#reading-form input, #reading-form select, #reading-form button')
      .forEach((el) => { el.disabled = false; });
    const overlay = document.getElementById('loading-overlay');
    overlay.classList.remove('visible');
    overlay.setAttribute('aria-hidden', 'true');
    return;
  }

  trackEvent('daily_reading_generate', {
    has_english_name: Boolean(userData.englishName),
    has_gender: Boolean(userData.gender),
  });

  const elapsed = Date.now() - startTime;
  const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
  setTimeout(() => {
    window.location.href = 'result.html';
  }, remaining);
}

function prefillFormFromStorage() {
  try {
    clearExpiredCache();
    const raw = sessionStorage.getItem('userData');
    if (!raw) return;
    const data = JSON.parse(raw);
    const nameField = document.getElementById('myanmar-name');
    const englishField = document.getElementById('english-name');
    const dayField = document.getElementById('dob-day');
    const monthField = document.getElementById('dob-month');
    const yearField = document.getElementById('dob-year');
    const genderField = document.getElementById('gender');

    if (nameField && data.myanmarName) nameField.value = data.myanmarName;
    if (englishField && data.englishName) englishField.value = data.englishName;
    if (dayField && data.day) dayField.value = data.day;
    if (monthField && data.month) monthField.value = data.month;
    if (yearField && data.year) yearField.value = data.year;
    if (genderField && data.gender) genderField.value = data.gender;
  } catch (e) {
    // ignore
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initAnalytics();
  trackEvent('screen_view', { screen_name: 'home' });

  const startBtn = document.getElementById('start-btn');
  const heroSection = document.getElementById('hero-section');
  const inputSection = document.getElementById('input-section');
  const form = document.getElementById('reading-form');

  startBtn.addEventListener('click', () => {
    heroSection.hidden = true;
    inputSection.hidden = false;
    inputSection.scrollIntoView({ behavior: 'smooth' });
    trackEvent('screen_view', { screen_name: 'input_form' });
  });

  prefillFormFromStorage();

  initForm(form, startCalculation);
});
