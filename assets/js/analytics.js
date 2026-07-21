/**
 * assets/js/analytics.js
 * GA4 event tracking — no login/DB required, client-side only.
 *
 * Setup: create a free GA4 property at analytics.google.com → Admin →
 * Data Streams → Web → copy the Measurement ID (G-XXXXXXXXXX) below.
 */

const GA_MEASUREMENT_ID = 'G-4W63LF29CR';

const CONSENT_KEY = 'zawji_analytics_consent';

export function hasConsent() {
  if (typeof localStorage === 'undefined') return false;
  return localStorage.getItem(CONSENT_KEY) === 'true';
}

export function grantConsent() {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(CONSENT_KEY, 'true');
}

export function initAnalytics() {
  if (window.__zawjiAnalyticsInit) return;

  if (!hasConsent()) {
    console.info('[analytics] Waiting for consent — GA not loaded.');
    return;
  }

  window.__zawjiAnalyticsInit = true;

  if (!GA_MEASUREMENT_ID || GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') {
    console.warn(
      '[analytics] GA_MEASUREMENT_ID not configured — events will be logged to console only.',
    );
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
}

/**
 * Fire a custom event. `params` must never contain PII
 * (no myanmarName, englishName, day/month/year, gender).
 */
export function trackEvent(name, params = {}) {
  if (!GA_MEASUREMENT_ID || GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') {
    console.info('[analytics:dry-run]', name, params);
    return;
  }
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}
