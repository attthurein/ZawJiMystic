/**
 * engine/detailedReading.js
 * Detailed life-domain readings per life path, with Personal Day modifiers
 * loaded from data/pd_modifiers.json (no more inline text in JS).
 */

import { loadJson } from './utils.js';

const DEFAULT_PERSONALITY = {
  strengths: ['မိမိကိုယ်ကို ယုံကြည်မှုရှိခြင်း'],
  weaknesses: ['သတိထားရန် လိုအပ်ခြင်း'],
  temperament: 'ဟန်ချက်ညီသော စိတ်နေစိတ်ထားရှိသည်။',
  decision_style: 'သေချာစဉ်းစားပြီးမှ ဆုံးဖြတ်တတ်သည်။',
};

const DEFAULT_FORTUNE = {
  overall: 'သင့်ဘဝသည် ဟန်ချက်ညီစွာ ရှေ့ဆက်နေသည်။',
  upcoming_changes: 'လာမည့်ကာလတွင် အပြောင်းအလဲများ ဖြစ်ပေါ်နိုင်သည်။',
  caution_periods: 'သတိထားရန် လိုအပ်သောကာလများရှိသည်။',
};

const DEFAULT_BUSINESS = {
  suitable_business: ['ဝန်ဆောင်မှုလုပ်ငန်း'],
  investment: 'ရင်းနှီးမြှုပ်နှံမှုတွင် သေချာစဉ်းစားရန် လိုအပ်သည်။',
  partnership: 'မိတ်ဖက်များကို သေချာရွေးချယ်သင့်သည်။',
};

const DEFAULT_MARRIAGE = {
  marriage_timing: 'သင့်တော်သောအချိန်တွင် အိမ်ထောင်ကျနိုင်သည်။',
  spouse_traits: 'နားလည်မှုရှိသော အိမ်ထောင်ဖက်ဖြစ်သင့်သည်။',
  children_luck: 'သားသမီးကံ အလယ်အလတ်ရှိသည်။',
};

const DEFAULT_FAMILY = {
  parents: 'မိဘများနှင့် ဆက်ဆံရေး ကောင်းမွန်သည်။',
  siblings: 'မောင်နှမများနှင့် အဆင်ပြေသည်။',
  relatives: 'ဆွေမျိုးများနှင့် ဆက်ဆံရေး သာယာသည်။',
};

const DEFAULT_EDUCATION = {
  exam_luck: 'စာမေးပွဲများတွင် ကံကောင်းနိုင်သည်။',
  foreign_study: 'နိုင်ငံခြားပညာရေးအတွက် သင့်တော်သည်။',
  training: 'သင်တန်းများတက်ရောက်ရန် သင့်တော်သည်။',
};

const DEFAULT_TRAVEL = {
  travel_luck: 'ခရီးသွားခြင်းတွင် ကံကောင်းသည်။',
  foreign_luck: 'နိုင်ငံခြားကံကောင်းသည်။',
  pr_visa: 'PR နှင့် Visa ကိစ္စများ အဆင်ပြေနိုင်သည်။',
};

const DEFAULT_PROPERTY = {
  house: 'အိမ်ပိုင်ဆိုင်ရန် ကံကောင်းသည်။',
  land: 'မြေယာပိုင်ဆိုင်မှုတွင် ကံကောင်းသည်။',
  car: 'ကားပိုင်ဆိုင်ရန် ကံကောင်းသည်။',
  inheritance: 'အမွေဆက်ခံမှုတွင် ကံကောင်းသည်။',
};

const DEFAULT_LEGAL = {
  general: 'ဥပဒေရေးရာကိစ္စများတွင် သတိထားရန် လိုအပ်သည်။',
  litigation: 'တရားစွဲဆိုမှုများကို ရှောင်ရှားသင့်သည်။',
  contract: 'စာချုပ်စာတမ်းများကို သေချာဖတ်သင့်သည်။',
};

const DEFAULT_FRIENDS = {
  trustworthy: 'ယုံကြည်ရသော မိတ်ဆွေများရှိသည်။',
  beware: 'သတိထားရန် လိုအပ်သောသူများရှိသည်။',
  coworker: 'လုပ်ဖော်ကိုင်ဖက်များနှင့် အဆင်ပြေသည်။',
};

const DEFAULT_OPPORTUNITIES = {
  opportunities: 'လာမည့်ကာလတွင် အခွင့်အရေးများ ရရှိနိုင်သည်။',
  risks: 'သတိထားရန် လိုအပ်သော အန္တရာယ်များရှိသည်။',
  danger_periods: 'သတိထားရမည့်ကာလများရှိသည်။',
};

const DEFAULT_FAQ = {
  q1: '', q2: '', q3: '', q4: '', q5: '',
  q6: '', q7: '', q8: '', q9: '', q10: '',
};

/* ─── Personal Day modifiers loaded from data/pd_modifiers.json ─── */
let _pdModifiers = null;

async function getPdModifiers() {
  if (_pdModifiers) return _pdModifiers;
  const data = await loadJson('data/pd_modifiers.json');
  _pdModifiers = data?.personal_day_modifiers || {};
  return _pdModifiers;
}

const VALID_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '11', '22', '33'];

function getLifePathKey(lifePath) {
  const key = String(lifePath);
  return VALID_KEYS.includes(key) ? key : '1';
}

function getPdKey(personalDay) {
  const key = String(personalDay);
  return VALID_KEYS.includes(key) ? key : '1';
}

/* ─── Generic section loader ─── */
async function getSection(lifePath, dailyOpts, cfg) {
  const [data, pdMods] = await Promise.all([
    loadJson(cfg.file),
    getPdModifiers(),
  ]);
  // Spread to avoid mutating the cached JSON object
  const base = { ...(data?.[cfg.dataKey]?.[getLifePathKey(lifePath)] || cfg.default) };
  const pdKey = getPdKey(dailyOpts?.personalDay);
  const note = pdMods[pdKey]?.[cfg.modifierKey];
  if (!note) return base;
  if (cfg.appendField) {
    base[cfg.appendField] = (base[cfg.appendField] || '') + ' ' + note;
    return base;
  }
  return { ...base, daily_note: note };
}

export async function getPersonality(lifePath, dailyOpts) {
  return getSection(lifePath, dailyOpts, { file: 'data/personality.json', dataKey: 'personality', default: DEFAULT_PERSONALITY, modifierKey: 'personality' });
}

export async function getFortune(lifePath, dailyOpts) {
  return getSection(lifePath, dailyOpts, { file: 'data/fortune.json', dataKey: 'fortune', default: DEFAULT_FORTUNE, modifierKey: 'fortune', appendField: 'overall' });
}

export async function getBusiness(lifePath, dailyOpts) {
  return getSection(lifePath, dailyOpts, { file: 'data/business.json', dataKey: 'business', default: DEFAULT_BUSINESS, modifierKey: 'business', appendField: 'investment' });
}

export async function getMarriage(lifePath, dailyOpts) {
  return getSection(lifePath, dailyOpts, { file: 'data/marriage.json', dataKey: 'marriage', default: DEFAULT_MARRIAGE, modifierKey: 'marriage', appendField: 'marriage_timing' });
}

export async function getFamily(lifePath, dailyOpts) {
  return getSection(lifePath, dailyOpts, { file: 'data/family.json', dataKey: 'family', default: DEFAULT_FAMILY, modifierKey: 'family', appendField: 'parents' });
}

export async function getEducation(lifePath, dailyOpts) {
  return getSection(lifePath, dailyOpts, { file: 'data/education.json', dataKey: 'education', default: DEFAULT_EDUCATION, modifierKey: 'education', appendField: 'exam_luck' });
}

export async function getTravel(lifePath, dailyOpts) {
  return getSection(lifePath, dailyOpts, { file: 'data/travel.json', dataKey: 'travel', default: DEFAULT_TRAVEL, modifierKey: 'travel', appendField: 'travel_luck' });
}

export async function getProperty(lifePath, dailyOpts) {
  return getSection(lifePath, dailyOpts, { file: 'data/property.json', dataKey: 'property', default: DEFAULT_PROPERTY, modifierKey: 'property', appendField: 'house' });
}

export async function getLegal(lifePath, dailyOpts) {
  return getSection(lifePath, dailyOpts, { file: 'data/legal.json', dataKey: 'legal', default: DEFAULT_LEGAL, modifierKey: 'legal', appendField: 'general' });
}

export async function getFriends(lifePath, dailyOpts) {
  return getSection(lifePath, dailyOpts, { file: 'data/friends.json', dataKey: 'friends', default: DEFAULT_FRIENDS, modifierKey: 'friends', appendField: 'trustworthy' });
}

export async function getOpportunities(lifePath, dailyOpts) {
  return getSection(lifePath, dailyOpts, { file: 'data/opportunities.json', dataKey: 'opportunities', default: DEFAULT_OPPORTUNITIES, modifierKey: 'opportunities', appendField: 'opportunities' });
}

export async function getFaq(lifePath, dailyOpts) {
  const [data, pdMods] = await Promise.all([
    loadJson('data/faq.json'),
    getPdModifiers(),
  ]);
  const base = data?.faq?.[getLifePathKey(lifePath)] || DEFAULT_FAQ;
  const pdKey = getPdKey(dailyOpts?.personalDay);
  // FAQ does not use a daily modifier — remove _dailyNote
  return { ...base };
}
