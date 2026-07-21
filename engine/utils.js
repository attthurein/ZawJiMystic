/**
 * engine/utils.js
 * Shared JSON fetch cache — all engine files should use loadJson()
 * to avoid duplicate fetches and benefit from in-memory caching.
 *
 * Negative caching: failed fetches are stored as a sentinel symbol so
 * repeated calls for a bad path don't keep retrying on every read.
 */

const _cache = new Map();
const FETCH_FAILED = Symbol('FETCH_FAILED');

export async function loadJson(path) {
  if (_cache.has(path)) {
    const cached = _cache.get(path);
    // Return null for previously-failed fetches without retrying
    return cached === FETCH_FAILED ? null : cached;
  }
  try {
    const r = await fetch(path);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const data = await r.json();
    _cache.set(path, data);
    return data;
  } catch (e) {
    console.warn(`loadJson(${path}):`, e);
    _cache.set(path, FETCH_FAILED);
    return null;
  }
}

export function clearCache() {
  _cache.clear();
}

/** Local-date cache key, e.g. "2026-07-21" — used to expire sessionStorage daily. */
export function getTodayDateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Removes `storageKey` from sessionStorage if its stored dateKey isn't today. */
export function clearExpiredCache(storageKey) {
  try {
    const raw = sessionStorage.getItem(storageKey);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (!data || data.dateKey !== getTodayDateKey()) {
      sessionStorage.removeItem(storageKey);
    }
  } catch (e) {
    console.warn('clearExpiredCache failed:', e);
  }
}
