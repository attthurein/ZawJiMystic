/**
 * engine/westernAstrology.js
 * Western Astrology engine: planets, signs, houses, aspects, retrograde, transit
 *
 * astronomy-engine is loaded lazily from jsDelivr CDN on first use.
 * The CDN URL is already whitelisted in result.html CSP (script-src + connect-src).
 *
 * Default birth coordinates: Yangon (16.8661°N, 96.1951°E).
 * Default birth hour: 12:00 UTC (noon) when no time is provided — Moon position
 * will be approximate (±6°) for unknown birth times.
 */

const CDN_URL =
  'https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/esm/astronomy.js';

let _Astro = null;

/**
 * Lazily import astronomy-engine from CDN.
 * Cached after first successful load — subsequent calls are instant.
 * Throws a user-readable Myanmar error if CDN is unreachable.
 */
async function loadAstronomy() {
  if (_Astro) return _Astro;
  try {
    _Astro = await import(/* @vite-ignore */ CDN_URL);
    return _Astro;
  } catch (e) {
    throw new Error(
      'Western Astrology feature ကို အသုံးပြုရန် internet connection လိုအပ်ပါသည်။ ' +
        'ချိတ်ဆက်မှု စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။',
    );
  }
}

const SIGNS = [
  {
    id: 'aries',
    name: 'Aries',
    name_mm: 'မိဿ',
    symbol: '♈',
    element: 'Fire',
    element_mm: 'မီး',
    quality: 'Cardinal',
    ruler: 'Mars',
    start: 0,
  },
  {
    id: 'taurus',
    name: 'Taurus',
    name_mm: 'ပြိဿ',
    symbol: '♉',
    element: 'Earth',
    element_mm: 'မြေ',
    quality: 'Fixed',
    ruler: 'Venus',
    start: 30,
  },
  {
    id: 'gemini',
    name: 'Gemini',
    name_mm: 'မေထုန်',
    symbol: '♊',
    element: 'Air',
    element_mm: 'လေ',
    quality: 'Mutable',
    ruler: 'Mercury',
    start: 60,
  },
  {
    id: 'cancer',
    name: 'Cancer',
    name_mm: 'ကရကဋ်',
    symbol: '♋',
    element: 'Water',
    element_mm: 'ရေ',
    quality: 'Cardinal',
    ruler: 'Moon',
    start: 90,
  },
  {
    id: 'leo',
    name: 'Leo',
    name_mm: 'သိဟ်',
    symbol: '♌',
    element: 'Fire',
    element_mm: 'မီး',
    quality: 'Fixed',
    ruler: 'Sun',
    start: 120,
  },
  {
    id: 'virgo',
    name: 'Virgo',
    name_mm: 'ကန်',
    symbol: '♍',
    element: 'Earth',
    element_mm: 'မြေ',
    quality: 'Mutable',
    ruler: 'Mercury',
    start: 150,
  },
  {
    id: 'libra',
    name: 'Libra',
    name_mm: 'တူ',
    symbol: '♎',
    element: 'Air',
    element_mm: 'လေ',
    quality: 'Cardinal',
    ruler: 'Venus',
    start: 180,
  },
  {
    id: 'scorpio',
    name: 'Scorpio',
    name_mm: 'ဗြိစ္ဆာ',
    symbol: '♏',
    element: 'Water',
    element_mm: 'ရေ',
    quality: 'Fixed',
    ruler: 'Pluto',
    start: 210,
  },
  {
    id: 'sagittarius',
    name: 'Sagittarius',
    name_mm: 'ဓနု',
    symbol: '♐',
    element: 'Fire',
    element_mm: 'မီး',
    quality: 'Mutable',
    ruler: 'Jupiter',
    start: 240,
  },
  {
    id: 'capricorn',
    name: 'Capricorn',
    name_mm: 'မကာရ',
    symbol: '♑',
    element: 'Earth',
    element_mm: 'မြေ',
    quality: 'Cardinal',
    ruler: 'Saturn',
    start: 270,
  },
  {
    id: 'aquarius',
    name: 'Aquarius',
    name_mm: 'ကုံ',
    symbol: '♒',
    element: 'Air',
    element_mm: 'လေ',
    quality: 'Fixed',
    ruler: 'Uranus',
    start: 300,
  },
  {
    id: 'pisces',
    name: 'Pisces',
    name_mm: 'မိန်',
    symbol: '♓',
    element: 'Water',
    element_mm: 'ရေ',
    quality: 'Mutable',
    ruler: 'Neptune',
    start: 330,
  },
];

const PLANET_LIST = [
  { key: 'Sun', name: 'Sun', name_mm: 'နေ', symbol: '☉' },
  { key: 'Moon', name: 'Moon', name_mm: 'လ', symbol: '☽' },
  { key: 'Mercury', name: 'Mercury', name_mm: 'ဗုဒ္ဓဟူး', symbol: '☿' },
  { key: 'Venus', name: 'Venus', name_mm: 'သောကြာ', symbol: '♀' },
  { key: 'Mars', name: 'Mars', name_mm: 'အင်္ဂါ', symbol: '♂' },
  { key: 'Jupiter', name: 'Jupiter', name_mm: 'ကြာသပတေး', symbol: '♃' },
  { key: 'Saturn', name: 'Saturn', name_mm: 'စနေ', symbol: '♄' },
  { key: 'Uranus', name: 'Uranus', name_mm: 'ယူရေနပ်', symbol: '♅' },
  { key: 'Neptune', name: 'Neptune', name_mm: 'နက်ပကျွန်း', symbol: '♆' },
  { key: 'Pluto', name: 'Pluto', name_mm: 'ပလူတို', symbol: '♇' },
];

const ASPECT_DEFS = [
  { key: 'conjunction', name: 'Conjunction', name_mm: 'တူညီခြင်း', symbol: '☌', angle: 0, orb: 8 },
  { key: 'sextile', name: 'Sextile', name_mm: 'ဆဌမမြောက်', symbol: '⚹', angle: 60, orb: 6 },
  { key: 'square', name: 'Square', name_mm: 'လေးထောင့်', symbol: '□', angle: 90, orb: 8 },
  { key: 'trine', name: 'Trine', name_mm: 'သုံးထောင့်', symbol: '△', angle: 120, orb: 8 },
  {
    key: 'opposition',
    name: 'Opposition',
    name_mm: 'တစ်ဖက်တစ်လှမ်း',
    symbol: '☍',
    angle: 180,
    orb: 8,
  },
  { key: 'quincunx', name: 'Quincunx', name_mm: 'ငါးထောင့်', symbol: '⚻', angle: 150, orb: 3 },
  { key: 'semisextile', name: 'Semisextile', name_mm: 'တစ်ဝက်ဆဌမ', symbol: '⚺', angle: 30, orb: 3 },
  {
    key: 'semisquare',
    name: 'Semisquare',
    name_mm: 'တစ်ဝက်လေးထောင့်',
    symbol: '∠',
    angle: 45,
    orb: 3,
  },
];

const HOUSES = [
  { num: 1, name: '1st — Self', name_mm: '၁ — ကိုယ်ကိုယ်' },
  { num: 2, name: '2nd — Money', name_mm: '၂ — ငွေကြေး' },
  { num: 3, name: '3rd — Communication', name_mm: '၃ — ဆက်သွယ်' },
  { num: 4, name: '4th — Home', name_mm: '၄ — အိမ်' },
  { num: 5, name: '5th — Pleasure', name_mm: '၅ — ပျော်ရွှင်' },
  { num: 6, name: '6th — Health', name_mm: '၆ — ကျန်းမာ' },
  { num: 7, name: '7th — Partnership', name_mm: '၇ — ပူးပေါင်း' },
  { num: 8, name: '8th — Transform', name_mm: '၈ — ပြောင်းလဲ' },
  { num: 9, name: '9th — Philosophy', name_mm: '၉ — အတွေးအခေါ်' },
  { num: 10, name: '10th — Career', name_mm: '၁၀ — အလုပ်' },
  { num: 11, name: '11th — Friends', name_mm: '၁၁ — မိတ်ဆွေ' },
  { num: 12, name: '12th — Subconscious', name_mm: '၁၂ — မသိစိတ်' },
];

export { SIGNS, PLANET_LIST, ASPECT_DEFS, HOUSES };

export function getZodiacInfo(longitude) {
  const norm = ((longitude % 360) + 360) % 360;
  for (let i = SIGNS.length - 1; i >= 0; i--) {
    if (norm >= SIGNS[i].start) {
      const deg = norm - SIGNS[i].start;
      const d = Math.floor(deg);
      const m = Math.round((deg - d) * 60);
      return {
        ...SIGNS[i],
        index: i,
        degree: deg,
        degreeStr: `${d}°${String(m).padStart(2, '0')}'`,
      };
    }
  }
  // Fallback to Aries (norm < 30 and loop exhausted — should not occur for valid input)
  return { ...SIGNS[0], index: 0, degree: norm, degreeStr: `${Math.floor(norm)}°00'` };
}

export async function calculatePlanetPositions(date) {
  const A = await loadAstronomy();
  const time = new A.AstroTime(date);
  const bodies = {
    Sun: A.Body.Sun,
    Moon: A.Body.Moon,
    Mercury: A.Body.Mercury,
    Venus: A.Body.Venus,
    Mars: A.Body.Mars,
    Jupiter: A.Body.Jupiter,
    Saturn: A.Body.Saturn,
    Uranus: A.Body.Uranus,
    Neptune: A.Body.Neptune,
    Pluto: A.Body.Pluto,
  };
  return await Promise.all(
    PLANET_LIST.map(async (p) => {
      const body = bodies[p.key];
      let lon;
      if (p.key === 'Sun') {
        const earthLon = A.EclipticLongitude(A.Body.Earth, time);
        lon = ((earthLon + 180) % 360 + 360) % 360;
      } else {
        lon = A.EclipticLongitude(body, time);
      }
      const normLon = ((lon % 360) + 360) % 360;
      const sign = getZodiacInfo(normLon);
      const retrograde = isBodyRetrograde(body, date, A);
      return {
        key: p.key,
        name: p.name,
        name_mm: p.name_mm,
        symbol: p.symbol,
        longitude: normLon,
        sign,
        retrograde,
      };
    }),
  );
}

export function isBodyRetrograde(body, date, A) {
  if (body === A.Body.Sun || body === A.Body.Moon) return false;
  const dayMs = 86400000;
  const d1 = new Date(date.getTime() - dayMs);
  const t1 = new A.AstroTime(d1);
  const t2 = new A.AstroTime(date);
  const lon1 = A.EclipticLongitude(body, t1);
  const lon2 = A.EclipticLongitude(body, t2);
  let diff = lon2 - lon1;
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  return diff < 0;
}

function toJulianDate(date) {
  const y = date.getUTCFullYear();
  let m = date.getUTCMonth() + 1;
  const d =
    date.getUTCDate() +
    date.getUTCHours() / 24 +
    date.getUTCMinutes() / 1440 +
    date.getUTCSeconds() / 86400;
  let yy = y,
    mm = m;
  if (mm <= 2) {
    yy--;
    mm += 12;
  }
  const A = Math.floor(yy / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (yy + 4716)) + Math.floor(30.6001 * (mm + 1)) + d + B - 1524.5;
}

export function calculateAscendant(date, latDeg, lngDeg) {
  const jd = toJulianDate(date);
  const T = (jd - 2451545.0) / 36525.0;
  let gmst =
    280.46061837 +
    360.98564736629 * (jd - 2451545.0) +
    0.000387933 * T * T -
    (T * T * T) / 38710000.0;
  gmst = ((gmst % 360) + 360) % 360;
  const lmst = gmst + lngDeg;
  const ramc = ((lmst % 360) + 360) % 360;
  const eps = ((23.439291 - 0.0130042 * T - 1.7e-7 * T * T + 5.075e-7 * T * T * T) * Math.PI) / 180;
  const latRad = (latDeg * Math.PI) / 180;
  const ramcRad = (ramc * Math.PI) / 180;
  const num = -Math.cos(ramcRad);
  const den = Math.sin(eps) * Math.tan(latRad) + Math.cos(eps) * Math.sin(ramcRad);
  let ascDeg = (Math.atan2(num, den) * 180) / Math.PI;
  ascDeg = ((ascDeg % 360) + 360) % 360;
  return { degree: Math.round(ascDeg * 100) / 100, sign: getZodiacInfo(ascDeg) };
}

export function calculateEqualHouses(ascendantDeg) {
  return HOUSES.map((h, i) => {
    const cusp = (((ascendantDeg + i * 30) % 360) + 360) % 360;
    return { ...h, cuspDegree: Math.round(cusp * 100) / 100, sign: getZodiacInfo(cusp) };
  });
}

export function calculateAspects(planetPositions) {
  const aspects = [];
  for (let i = 0; i < planetPositions.length; i++) {
    for (let j = i + 1; j < planetPositions.length; j++) {
      const p1 = planetPositions[i];
      const p2 = planetPositions[j];
      let diff = Math.abs(p1.longitude - p2.longitude);
      if (diff > 180) diff = 360 - diff;
      for (const asp of ASPECT_DEFS) {
        if (Math.abs(diff - asp.angle) <= asp.orb) {
          aspects.push({
            planet1: p1.key,
            planet2: p2.key,
            p1Symbol: p1.symbol,
            p2Symbol: p2.symbol,
            p1Sign: p1.sign,
            p2Sign: p2.sign,
            p1Retrograde: p1.retrograde,
            p2Retrograde: p2.retrograde,
            aspect: asp.key,
            aspectName: asp.name,
            aspectName_mm: asp.name_mm,
            symbol: asp.symbol,
            angle: Math.round(diff * 10) / 10,
            orb: Math.round(Math.abs(diff - asp.angle) * 10) / 10,
            exact: Math.abs(diff - asp.angle) < 1,
          });
          break;
        }
      }
    }
  }
  return aspects;
}

/**
 * Cross-planet transit calculation.
 * Compares each transit planet against ALL natal planets (not just its own natal).
 * Only returns orbs within 8° for major aspects (conjunction, sextile, square, trine, opposition).
 */
export function calculateTransit(natalPlanets, transitPlanets) {
  const TRANSIT_ORB = 8;
  const majorAngles = [0, 60, 90, 120, 180];
  const transits = [];

  for (const tp of transitPlanets) {
    for (const np of natalPlanets) {
      let diff = Math.abs(tp.longitude - np.longitude);
      if (diff > 180) diff = 360 - diff;

      for (const angle of majorAngles) {
        if (Math.abs(diff - angle) <= TRANSIT_ORB) {
          const aspDef = ASPECT_DEFS.find((a) => a.angle === angle);
          transits.push({
            transitPlanet: tp.key,
            transitPlanetName: tp.name,
            transitPlanetSymbol: tp.symbol,
            transitSign: tp.sign,
            transitRetrograde: tp.retrograde,
            natalPlanet: np.key,
            natalPlanetName: np.name,
            natalSign: np.sign,
            aspect: aspDef,
            orb: Math.round(Math.abs(diff - angle) * 10) / 10,
            exact: Math.abs(diff - angle) < 1,
          });
          break;
        }
      }
    }
  }

  // Sort by orb (tightest first)
  return transits.sort((a, b) => a.orb - b.orb);
}

export async function calculateAll({
  year,
  month,
  day,
  hour = 12,
  minute = 0,
  latitude = 16.8661,  // Default: Yangon
  longitude = 96.1951, // Default: Yangon
}) {
  const birthDate = new Date(Date.UTC(year, month - 1, day, hour, minute));
  const now = new Date();

  const [natalPlanets, transitPlanets] = await Promise.all([
    calculatePlanetPositions(birthDate),
    calculatePlanetPositions(now),
  ]);
  const ascendant = calculateAscendant(birthDate, latitude, longitude);
  const houses = calculateEqualHouses(ascendant.degree);
  const aspects = calculateAspects(natalPlanets);
  const transits = calculateTransit(natalPlanets, transitPlanets);

  return {
    natalPlanets,
    transitPlanets,
    ascendant,
    houses,
    aspects,
    transits,
    sunSign: natalPlanets.find((p) => p.key === 'Sun')?.sign || null,
    moonSign: natalPlanets.find((p) => p.key === 'Moon')?.sign || null,
    risingSign: ascendant.sign,
  };
}
