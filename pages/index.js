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

function safeSetStorage(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.warn('sessionStorage unavailable:', e);
    return false;
  }
}

function showLoading() {
  const overlay = document.getElementById('loading-overlay');
  overlay.classList.add('visible');
  overlay.setAttribute('aria-hidden', 'false');
  document
    .querySelectorAll('#reading-form input, #reading-form select, #reading-form button')
    .forEach((el) => { el.disabled = true; });
}

function startCalculation(userData) {
  showLoading();
  const MIN_DISPLAY_MS = 1200; // minimum loading animation time (UX feel)
  const startTime = Date.now();

  const stored = safeSetStorage('userData', { ...userData, timestamp: Date.now() });
  if (!stored) {
    // sessionStorage failed — show error and re-enable form
    const banner = document.getElementById('form-error-banner');
    if (banner) {
      banner.textContent = 'Browser storage မရနိုင်ပါ။ Private mode ဖြင့် ဖွင့်ထားပါက ပုံမှန် mode ဖြင့် ကြိုးစားပါ။';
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

  initForm(form, startCalculation);
});
