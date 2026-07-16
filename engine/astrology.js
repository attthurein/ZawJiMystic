/**
 * engine/astrology.js
 * UTC-safe birthday weekday calculation + Myanmar Astrology lookup
 */

function pad(n, width) {
  return String(n).padStart(width, '0');
}

export function getBirthdayWeekday(day, month, year) {
  const dateStr = `${year}-${pad(month, 2)}-${pad(day, 2)}`;
  const date = new Date(`${dateStr}T00:00:00Z`);
  return date.getUTCDay();
}

const DEFAULT_ASTROLOGY = {
  weekdayIndex: 0,
  weekday: 'တနင်္ဂနွေ',
  planet: 'နေ',
  planet_en: 'Sun',
  mahabote: 'ကရုဏာ',
  direction: 'အနောက်',
  luckyColor: 'အနီရောင်',
  luckyColorHex: '#FF4444',
  luckyNumber: 1,
  luckyTime: 'နံနက် ၆နာရီ - ၇နာရီ',
  symbol: '☀️',
  element: 'မီး',
  flower: 'နေကြာပန်း',
  gemstone: 'ပတ္တမြား (Ruby)',
  gemstoneImage: 'assets/images/gemstones/ruby.jpg',
};

export async function getAstrologyData(weekdayIndex) {
  try {
    const response = await fetch('data/astrology.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const entry = data.weekdays.find((w) => w.index === weekdayIndex);
    if (!entry) throw new Error(`No weekday entry for index ${weekdayIndex}`);

    return {
      weekdayIndex: entry.index,
      weekday: entry.day_mm,
      planet: entry.planet,
      planet_en: entry.planet_en,
      mahabote: entry.mahabote,
      direction: entry.direction,
      luckyColor: entry.lucky_color,
      luckyColorHex: entry.lucky_color_hex,
      luckyNumber: entry.lucky_number,
      luckyTime: entry.lucky_time,
      symbol: entry.symbol,
      element: entry.element,
      flower: entry.flower,
      gemstone: entry.gemstone,
      gemstoneImage: entry.gemstone_image,
    };
  } catch (error) {
    console.error('Failed to load data/astrology.json:', error);
    return DEFAULT_ASTROLOGY;
  }
}
