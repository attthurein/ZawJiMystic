/**
 * engine/reading.js
 * Myanmar reading paragraph + deterministic advice + quote generation
 */

const DEFAULT_ADVICE = [
  'ဒီနေ့ ကိုယ်တိုင်ဦးဆောင်၍ ဆောင်ရွက်ပါ',
  'သတိထား၍ တစ်ဆင့်ချင်း ဆောင်ရွက်ပါ',
  'ယနေ့အား ကျေးဇူးတင်စိတ်ဖြင့် ကုန်ဆုံးပါစေ',
];

const DEFAULT_QUOTE = {
  text: 'ယုံကြည်ချက်ဖြင့် ကြိုးစားသောသူသည် ဘယ်တော့မှ မရှုံးနိုင်ပေ',
  author: 'မြန်မာ့ဆိုရိုးစကား',
};

const PERSONAL_DAY_MEANINGS = {
  1: 'အသစ်စတင်ရန် သင့်တော်သောနေ့ဖြစ်သည်',
  2: 'သည်းခံပြီး ပူးပေါင်းဆောင်ရွက်ရန် သင့်တော်သောနေ့ဖြစ်သည်',
  3: 'ဖန်တီးမှုနှင့် ဆက်သွယ်ရေးအတွက် ကောင်းသောနေ့ဖြစ်သည်',
  4: 'စနစ်တကျ လုပ်ငန်းများ ပြီးမြောက်စေရန် သင့်တော်သောနေ့ဖြစ်သည်',
  5: 'ပြောင်းလဲမှုနှင့် အခွင့်အရေးသစ်များ ရှာဖွေရန် ကောင်းသောနေ့ဖြစ်သည်',
  6: 'မိသားစုနှင့် ချစ်ခြင်းမေတ္တာအတွက် အထူးကောင်းသောနေ့ဖြစ်သည်',
  7: 'တွေးခေါ်ဆင်ခြင်ပြီး အနားယူရန် သင့်တော်သောနေ့ဖြစ်သည်',
  8: 'စီးပွားရေးနှင့် ငွေကြေးကိစ္စများအတွက် ကောင်းသောနေ့ဖြစ်သည်',
  9: 'ပြီးမြောက်မှုနှင့် အဆုံးသတ်ရန် သင့်တော်သောနေ့ဖြစ်သည်',
  11: 'အာရုံခံနိုင်စွမ်းမြင့်မား၍ ဉာဏ်ပညာဖြင့် ဆုံးဖြတ်ရန် ကောင်းသောနေ့ဖြစ်သည်',
  22: 'ကြီးမားသောစီမံကိန်းများအတွက် တည်ဆောက်ရန် သင့်တော်သောနေ့ဖြစ်သည်',
  33: 'ကရုဏာစိတ်ဖြင့် အခြားသူများကို ကူညီရန် ကောင်းသောနေ့ဖြစ်သည်',
};

export async function getAdvice(lifePath, weekdayIndex) {
  try {
    const response = await fetch('data/advice.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();

    // Master Numbers use their own keys (11, 22, 33) if present,
    // otherwise fall back to their reduced digit equivalent.
    const masterFallback = { 11: '2', 22: '4', 33: '6' };
    let lpKey = String(lifePath);
    if (!data.advice?.[lpKey]) {
      lpKey = masterFallback[lifePath] || String(lifePath % 9 === 0 ? 9 : lifePath % 9);
    }
    const wdKey = String(weekdayIndex);

    const adviceList = data.advice?.[lpKey]?.[wdKey] || data.advice?.['1']?.['0'];
    return adviceList || DEFAULT_ADVICE;
  } catch (error) {
    console.error('Failed to load data/advice.json:', error);
    return DEFAULT_ADVICE;
  }
}

export async function getQuote(lifePath, weekdayIndex) {
  try {
    const response = await fetch('data/quotes.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const quotes = data.quotes;
    if (!quotes || quotes.length === 0) throw new Error('Empty quotes list');
    const index = (lifePath + weekdayIndex) % quotes.length;
    return quotes[index];
  } catch (error) {
    console.error('Failed to load data/quotes.json:', error);
    return DEFAULT_QUOTE;
  }
}

function getPersonalDayMeaning(personalDay) {
  return PERSONAL_DAY_MEANINGS[personalDay] || '';
}

const DEFAULT_SUMMARY = {
  theme: 'ယနေ့သည် ဟန်ချက်ညီစွာနှင့် တည်ငြိမ်စွာ ဖြတ်သန်းသင့်သောနေ့ ဖြစ်သည်။',
  mood: 'ဆင်ခြင်တုံတရားရှိ (Balanced)',
  energy: 'အလယ်အလတ် (Medium)',
};

function scoreBand(overallScore) {
  if (overallScore >= 70) return 'high';
  if (overallScore >= 45) return 'medium';
  return 'low';
}

const CATEGORIES = ['love', 'career', 'money', 'health'];

const DEFAULT_PREDICTIONS = {
  love: 'ဆက်ဆံရေးများတွင် နားလည်မှုနှင့် သည်းခံမှုကို ဦးစားပေးပါ။',
  career: 'ယနေ့ လုပ်ငန်းတာဝန်များကို အာရုံစိုက်ဆောင်ရွက်ပါ။',
  money: 'ငွေကြေးကိစ္စများကို သတိထား၍ စီမံဆောင်ရွက်ပါ။',
  health: 'ကိုယ်ခန္ဓာကို အနားပေးရန်လည်း မမေ့ပါနှင့်။',
};

export async function getCategoryPredictions(lifePath, tarotCard) {
  let lifePathPredictions;
  try {
    const response = await fetch('data/predictions.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    lifePathPredictions = data.life_path_predictions?.[String(lifePath)] || DEFAULT_PREDICTIONS;
  } catch (error) {
    console.error('Failed to load data/predictions.json:', error);
    lifePathPredictions = DEFAULT_PREDICTIONS;
  }

  const predictions = {};
  for (const category of CATEGORIES) {
    const base = lifePathPredictions[category] || DEFAULT_PREDICTIONS[category];
    const tarotLine = tarotCard && tarotCard[category] ? ` ${tarotCard[category]}` : '';
    predictions[category] = base + tarotLine;
  }
  return predictions;
}

const DEFAULT_ACTIVITIES = {
  good: ['ယနေ့တာဝန်များကို အာရုံစိုက်ဆောင်ရွက်ခြင်း'],
  avoid: ['အလျင်စလို ဆုံးဖြတ်ချက်များ ချမှတ်ခြင်း'],
};

export async function getActivities(personalDay) {
  try {
    const response = await fetch('data/activities.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const activities = data.personal_day_activities?.[String(personalDay)];
    return activities || DEFAULT_ACTIVITIES;
  } catch (error) {
    console.error('Failed to load data/activities.json:', error);
    return { ...DEFAULT_ACTIVITIES };
  }
}

export async function getSummary(lifePath, overallScore) {
  try {
    const response = await fetch('data/themes.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();

    const band = scoreBand(overallScore);
    const theme = data.life_path_themes?.[String(lifePath)] || DEFAULT_SUMMARY.theme;
    const mood = data.mood_by_score?.[band] || DEFAULT_SUMMARY.mood;
    const energy = data.energy_by_score?.[band] || DEFAULT_SUMMARY.energy;

    return { theme, mood, energy };
  } catch (error) {
    console.error('Failed to load data/themes.json:', error);
    return { ...DEFAULT_SUMMARY };
  }
}

// ─── Life Path personality tones ──────────────────────────────────────────
const LIFE_PATH_TONE = {
  1:  'ဦးဆောင်မှုစွမ်းရည်နှင့် ရဲရင့်ခြင်းသည် သင်၏အဓိကအားသာချက်ဖြစ်သည်',
  2:  'ပူးပေါင်းဆောင်ရွက်မှုနှင့် သည်းခံခြင်းသည် သင့်ဘဝ၏ အဓိကအားဖြစ်သည်',
  3:  'ဖန်တီးမှုစွမ်းရည်နှင့် ဆက်သွယ်ပြောဆိုနိုင်မှုသည် သင့်ကို ထူးခြားစေသည်',
  4:  'စနစ်ကျပြီး မြဲမြံစွာ ကြိုးပမ်းခြင်းသည် သင်၏ခိုင်မာသောအခြေခံဖြစ်သည်',
  5:  'လွတ်လပ်မှုနှင့် ပြောင်းလဲမှုကို ကြိုဆိုသော သင်သည် ဘဝ၏နယ်ပယ်သစ်များကို ဖွင့်လှစ်တတ်သည်',
  6:  'မိသားစုနှင့် ချစ်ခြင်းမေတ္တာကို ဦးစားပေးသော သင်သည် ဆက်ဆံရေးတွင် ထူးချွန်သည်',
  7:  'တွေးခေါ်ဆင်ခြင်မှုနှင့် ဝိညာဉ်ရေးရှာဖွေမှုသည် သင်၏ကိုယ်ရည်ကိုယ်သွေးကို ပုံဖော်ပေးသည်',
  8:  'အာဏာနှင့် ဘဏ္ဍာရေးဦးဆောင်မှုသည် သင်၏ဘဝဦးတည်ချက်ဖြစ်သည်',
  9:  'ကရုဏာတရားနှင့် လူသားချင်းစာနာမှုသည် သင်ယူရမည့်ဘဝသင်ခန်းစာဖြစ်သည်',
  11: 'မြင့်မားသောဩဇာနှင့် ဝိညာဉ်ရေးအလင်းကိုမြင်နိုင်မှုသည် သင်၏ထူးခြားသောစွမ်းရည်ဖြစ်သည်',
  22: 'ကြီးမားသောစီမံကိန်းများကို လက်တွေ့အကောင်အထည်ဖော်သော သင်သည် မာစတာတည်ဆောက်သူ (Master Builder) ဖြစ်သည်',
  33: 'ကရုဏာတရား၏သခင် (Master Teacher) အဖြစ် အခြားသူများ ကောင်းကျိုးအတွက် ဦးဆောင်ကူညီသော သင်သည် ဘဝ၏စစ်မှန်သောဆရာဖြစ်သည်',
};

// ─── Tarot arcana opening tone ─────────────────────────────────────────────
function getTarotTone(tarotCard) {
  if (tarotCard.arcana === 'major') {
    return `Major Arcana မှ "${tarotCard.name_mm}" သည် ယနေ့ ကြီးမားသောလွှမ်းမိုးမှု ရှိနေပြီး ${tarotCard.meaning} ဟူသောနိမိတ်ကို ဆောင်ကြဉ်းပေးနေသည်`;
  }
  const suitMap = {
    'Wands':     'မီးဓာတ်နှင့် လုပ်ငန်းဆောင်ရွက်မှု',
    'Cups':      'ခံစားချက်နှင့် ဆက်ဆံရေး',
    'Swords':    'ဉာဏ်ပညာနှင့် ဆုံးဖြတ်ချက်',
    'Pentacles': 'ပစ္စည်းဥစ္စာနှင့် ဘဏ္ဍာရေး',
  };
  const suitKey = Object.keys(suitMap).find(s => tarotCard.name.includes(s)) || '';
  const suitDesc = suitMap[suitKey] || 'နေ့စဉ်ဘဝ';
  return `Minor Arcana မှ "${tarotCard.name_mm}" ကတ်သည် ယနေ့ ${suitDesc} နယ်ပယ်တွင် ${tarotCard.meaning} ဟူသောနိမိတ်ဖြင့် လမ်းညွှန်နေသည်`;
}

// ─── Mahabote energy description ──────────────────────────────────────────
const MAHABOTE_DESC = {
  'ကရုဏာ':    'ကရုဏာနှင့် ချစ်ကြည်မှုစွမ်းအင်',
  'တာဝတိံသာ': 'နှောင်ဖွဲ့မှုနှင့် ဆက်သွယ်ရေးစွမ်းအင်',
  'မနောဓာတ်':  'အတွင်းသဘောနှင့် ဖိစီးမှု ပြောင်းလဲနိုင်သောစွမ်းအင်',
  'ဝိညာဉ်':   'ဝိညာဉ်ရေးနှင့် ဉာဏ်ထွင်မှုစွမ်းအင်',
  'ကောသလ္လ': 'ကံကောင်းမှုနှင့် ပေါများခြင်းစွမ်းအင်',
  'သုဓမ္မာ':   'ခေါင်းဆောင်မှုနှင့် တည်ငြိမ်သောစွမ်းအင်',
  'အကုသိုလ်': 'ပြောင်းလဲမှုနှင့် မမျှော်လင့်သောဖြစ်ရပ်များဆိုင်ရာ စွမ်းအင်',
};

export async function generateReading(engineOutputs) {
  const {
    lifePath,
    personalDay,
    tarotCard,
    astrologyData,
    expressionNumber,
  } = engineOutputs;

  const { weekday, mahabote, planet, weekdayIndex } = astrologyData;

  const lpTone     = LIFE_PATH_TONE[lifePath] || `ဘဝလမ်းကြောင်း ${lifePath} ၏ ဉာဏ်ပညာဖြင့် ဆောင်ရွက်ပါ`;
  const tarotTone  = getTarotTone(tarotCard);
  const mahaboteDesc = MAHABOTE_DESC[mahabote] || `${mahabote} ဆိုင်ရာ`;
  const pdMeaning  = getPersonalDayMeaning(personalDay);

  // ─── Paragraph 1: Personal identity + Tarot
  let paragraph =
    `${lpTone}။ ` +
    `${tarotTone}။ `;

  // ─── Paragraph 2: Astrology + Personal Day
  paragraph +=
    `ထို့ပြင် သင်မွေးဖွားသည့် ${weekday}နေ့၏ ${planet}ဂြိုဟ်စွမ်းအင်ဖြစ်သော ${mahaboteDesc}သည် ` +
    `ယနေ့၏ ကိုယ်ပိုင်နေ့ကိန်း (Personal Day ${personalDay}) နှင့် ဆက်စပ်နေပြီး ${pdMeaning}`;

  // ─── Paragraph 3: Tarot advice (unique per card)
  if (tarotCard.advice) {
    paragraph += ` ထို့ကြောင့် "${tarotCard.advice}" ဟူသော Tarot ၏ လမ်းညွှန်ချက်ကို နှလုံးသားဖြင့် ခံယူလိုက်ပါ။`;
  }

  // ─── Paragraph 4 (conditional): Name Numerology
  if (expressionNumber) {
    paragraph +=
      ` ထို့ပြင် သင်၏ အမည်ကိန်း (Expression Number ${expressionNumber}) ၏ စွမ်းအင်သည်လည်း ` +
      `ယနေ့ သင့်အပေါ် လွှမ်းမိုးနေပြီး ဘဝဦးတည်ချက်ကို ပိုမိုရှင်းလင်းစေမည်။`;
  }

  const [advice, quote] = await Promise.all([
    getAdvice(lifePath, weekdayIndex),
    getQuote(lifePath, weekdayIndex),
  ]);

  return { paragraph, advice, quote };
}
