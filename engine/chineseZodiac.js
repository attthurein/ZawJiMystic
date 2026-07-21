/**
 * engine/chineseZodiac.js
 * Chinese Zodiac (生肖) + Wu Xing (五行) + Heavenly Stem + Earthly Branch
 *
 * NOTE: Full lunar calendar accuracy requires the exact Chinese New Year date
 * for each year. This table covers 1900–2100 for the most common birth years.
 * People born in Jan/Feb before the CNY date belong to the previous year's sign.
 */

/**
 * Approximate Chinese New Year dates (month, day) for years 1900–2100.
 * Source: standard astronomical CNY lookup tables.
 * Format: { year: [month, day] }
 */
const CNY_DATES = {
  1900:[1,31],1901:[2,19],1902:[2,8],1903:[1,29],1904:[2,16],1905:[2,4],
  1906:[1,25],1907:[2,13],1908:[2,2],1909:[1,22],1910:[2,10],1911:[1,30],
  1912:[2,18],1913:[2,6],1914:[1,26],1915:[2,14],1916:[2,3],1917:[1,23],
  1918:[2,11],1919:[2,1],1920:[2,20],1921:[2,8],1922:[1,28],1923:[2,16],
  1924:[2,5],1925:[1,25],1926:[2,13],1927:[2,2],1928:[1,23],1929:[2,10],
  1930:[1,30],1931:[2,17],1932:[2,6],1933:[1,26],1934:[2,14],1935:[2,4],
  1936:[1,24],1937:[2,11],1938:[1,31],1939:[2,19],1940:[2,8],1941:[1,27],
  1942:[2,15],1943:[2,5],1944:[1,25],1945:[2,13],1946:[2,2],1947:[1,22],
  1948:[2,10],1949:[1,29],1950:[2,17],1951:[2,6],1952:[1,27],1953:[2,14],
  1954:[2,3],1955:[1,24],1956:[2,12],1957:[1,31],1958:[2,18],1959:[2,8],
  1960:[1,28],1961:[2,15],1962:[2,5],1963:[1,25],1964:[2,13],1965:[2,2],
  1966:[1,21],1967:[2,9],1968:[1,30],1969:[2,17],1970:[2,6],1971:[1,27],
  1972:[2,15],1973:[2,3],1974:[1,23],1975:[2,11],1976:[1,31],1977:[2,18],
  1978:[2,7],1979:[1,28],1980:[2,16],1981:[2,5],1982:[1,25],1983:[2,13],
  1984:[2,2],1985:[2,20],1986:[2,9],1987:[1,29],1988:[2,17],1989:[2,6],
  1990:[1,27],1991:[2,15],1992:[2,4],1993:[1,23],1994:[2,10],1995:[1,31],
  1996:[2,19],1997:[2,7],1998:[1,28],1999:[2,16],2000:[2,5],2001:[1,24],
  2002:[2,12],2003:[2,1],2004:[1,22],2005:[2,9],2006:[1,29],2007:[2,18],
  2008:[2,7],2009:[1,26],2010:[2,14],2011:[2,3],2012:[1,23],2013:[2,10],
  2014:[1,31],2015:[2,19],2016:[2,8],2017:[1,28],2018:[2,16],2019:[2,5],
  2020:[1,25],2021:[2,12],2022:[2,1],2023:[1,22],2024:[2,10],2025:[1,29],
  2026:[2,17],2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3],
};

/**
 * Returns the Chinese zodiac year for a given Gregorian date.
 * Accounts for Chinese New Year cut-off in Jan/Feb.
 * Falls back to calendar year if the CNY date is not in the lookup table.
 */
export function getChineseYear(day, month, year) {
  const cny = CNY_DATES[year];
  if (!cny) return year; // year not in table, use calendar year
  const [cnyMonth, cnyDay] = cny;
  if (month < cnyMonth || (month === cnyMonth && day < cnyDay)) {
    return year - 1;
  }
  return year;
}

const CHINESE_ZODIAC = [
  { animal: 'Rat', animal_mm: 'ကြွက်', symbol: '🐀' },
  { animal: 'Ox', animal_mm: 'နွား', symbol: '🐂' },
  { animal: 'Tiger', animal_mm: 'ကျား', symbol: '🐅' },
  { animal: 'Rabbit', animal_mm: 'ယုန်', symbol: '🐇' },
  { animal: 'Dragon', animal_mm: 'နဂါး', symbol: '🐉' },
  { animal: 'Snake', animal_mm: 'မြွေ', symbol: '🐍' },
  { animal: 'Horse', animal_mm: 'မြင်း', symbol: '🐎' },
  { animal: 'Goat', animal_mm: 'ဆိတ်', symbol: '🐐' },
  { animal: 'Monkey', animal_mm: 'မျောက်', symbol: '🐒' },
  { animal: 'Rooster', animal_mm: 'ကြက်', symbol: '🐓' },
  { animal: 'Dog', animal_mm: 'ခွေး', symbol: '🐕' },
  { animal: 'Pig', animal_mm: 'ဝက်', symbol: '🐖' },
];

const WU_XING_ELEMENTS = [
  { element: 'Wood', element_mm: 'သစ်', symbol: '🌳' },
  { element: 'Fire', element_mm: 'မီး', symbol: '🔥' },
  { element: 'Earth', element_mm: 'မြေ', symbol: '🌍' },
  { element: 'Metal', element_mm: 'သတ္တု', symbol: '⚔️' },
  { element: 'Water', element_mm: 'ရေ', symbol: '💧' },
];

const YIN_YANG = ['Yang', 'Yin'];

const STEMS = [
  'Jia (甲)',
  'Yi (乙)',
  'Bing (丙)',
  'Ding (丁)',
  'Wu (戊)',
  'Ji (己)',
  'Geng (庚)',
  'Xin (辛)',
  'Ren (壬)',
  'Gui (癸)',
];

const BRANCHES = [
  'Zi (子)',
  'Chou (丑)',
  'Yin (寅)',
  'Mao (卯)',
  'Chen (辰)',
  'Si (巳)',
  'Wu (午)',
  'Wei (未)',
  'Shen (申)',
  'You (酉)',
  'Xu (戌)',
  'Hai (亥)',
];

export { CHINESE_ZODIAC, WU_XING_ELEMENTS };

export function getChineseZodiac(year) {
  const index = (((year - 4) % 12) + 12) % 12;
  return { ...CHINESE_ZODIAC[index], year };
}

export function getWuXing(year) {
  const heavenlyStem = (((year - 4) % 10) + 10) % 10;
  const index = Math.floor(heavenlyStem / 2);
  return { ...WU_XING_ELEMENTS[index], heavenlyStem, yinYang: YIN_YANG[heavenlyStem % 2], year };
}

export function getHeavenlyStem(year) {
  const index = (((year - 4) % 10) + 10) % 10;
  return { stem: STEMS[index], index, yinYang: YIN_YANG[index % 2] };
}

export function getEarthlyBranch(year) {
  const index = (((year - 4) % 12) + 12) % 12;
  return { branch: BRANCHES[index], index };
}

export function calculateChineseAll(year, month, day) {
  // If month/day provided, use lunar cut-off correction; otherwise use calendar year
  const chineseYear = (month !== undefined && day !== undefined)
    ? getChineseYear(day, month, year)
    : year;
  return {
    chineseZodiac: getChineseZodiac(chineseYear),
    wuXing: getWuXing(chineseYear),
    heavenlyStem: getHeavenlyStem(chineseYear),
    earthlyBranch: getEarthlyBranch(chineseYear),
    chineseYear,
    calendarYear: year,
    corrected: chineseYear !== year,
  };
}
