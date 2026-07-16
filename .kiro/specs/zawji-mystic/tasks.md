# Implementation Tasks

> **Project:** ZawJiMystic — Phase 1 MVP
> **Spec:** requirements.md + design.md အပေါ် အခြေခံသည်

---

## Task 1: Project Folder Structure တည်ဆောက်ခြင်း

**Requirements:** 14 (Folder Structure)

Project folder နှင့် empty files အားလုံး တည်ဆောက်ရမည်။

- [x] `index.html` ဖိုင် တည်ဆောက်ပါ (skeleton HTML)
- [x] `result.html` ဖိုင် တည်ဆောက်ပါ (skeleton HTML)
- [x] `assets/css/main.css` ဖိုင် တည်ဆောက်ပါ
- [x] `assets/css/index.css` ဖိုင် တည်ဆောက်ပါ
- [x] `assets/css/result.css` ဖိုင် တည်ဆောက်ပါ
- [x] `data/` folder ထဲတွင် empty JSON files ၇ ခု တည်ဆောက်ပါ (`tarot.json`, `astrology.json`, `numerology.json`, `nameNumerology.json`, `colors.json`, `advice.json`, `quotes.json`)
- [x] `engine/` folder ထဲတွင် empty JS files ၆ ခု တည်ဆောက်ပါ (`numerology.js`, `nameNumerology.js`, `tarot.js`, `astrology.js`, `score.js`, `reading.js`)
- [x] `components/` folder ထဲတွင် empty JS files ၅ ခု တည်ဆောက်ပါ (`Form.js`, `Card.js`, `Score.js`, `Tarot.js`, `Lucky.js`)
- [x] `pages/` folder ထဲတွင် `index.js` နှင့် `result.js` တည်ဆောက်ပါ

---

## Task 2: Data Files ဖြည့်သွင်းခြင်း

**Requirements:** 7, 8, 9, 10, 13

JSON data files အားလုံးကို design.md မှ schema အတိုင်း ဖြည့်သွင်းရမည်။

- [x] `data/astrology.json` — Weekday 7 ခု (index 0–6) Planet/Mahabote/Direction/Color mapping အပြည့်ဖြည့်ပါ
- [x] `data/numerology.json` — Score weights, life_path_scores (1–9, 11, 22, 33), today_number_modifier, tarot_base_scores, mahabote_modifier ဖြည့်ပါ
- [x] `data/nameNumerology.json` — Pythagorean chart (A–Z mapping), vowels list, number_meanings (1–9, 11, 22, 33) ဖြည့်ပါ
- [x] `data/colors.json` — Lucky colors ၇ ခု (hex, meaning, avoid) ဖြည့်ပါ
- [x] `data/advice.json` — Life Path (1–9) × Weekday (0–6) = 63 combinations, advice items 3 ခုစီ Myanmar ဘာသာဖြင့် ဖြည့်ပါ
- [x] `data/quotes.json` — Myanmar quotes အနည်းဆုံး 20 ခု (text + author) ဖြည့်ပါ
- [x] `data/tarot.json` — Major Arcana 22 ကတ် + Minor Arcana 56 ကတ် = 78 ကတ် Myanmar meaning/love/career/money/health/advice ဖြင့် ဖြည့်ပါ

---

## Task 3: CSS Design System တည်ဆောက်ခြင်း

**Requirements:** 15 (Dark theme, Mobile-first, Myanmar font)

- [x] `assets/css/main.css` — CSS custom properties (color palette, typography, spacing, shadows) design.md section 6.1 အတိုင်း implement လုပ်ပါ
- [x] Myanmar Unicode font (Noto Sans Myanmar) Google Fonts link ထည့်ပါ
- [x] Mobile-first responsive base styles (320px–1440px) ရေးပါ
- [x] Shared component styles (card, button, section heading, loading overlay) ရေးပါ
- [x] CSS animation — loading spinner (🔮 rotate keyframe) ရေးပါ
- [x] Toast notification style ရေးပါ

---

## Task 4: Numerology Engine implement လုပ်ခြင်း

**Requirements:** 5 (Life Path, Today Number, Personal Day, Master Numbers)

`engine/numerology.js` ကို design.md section 4.1 algorithm အတိုင်း implement လုပ်ရမည်။

- [x] `reduceToSingleDigit(n)` — Master Numbers (11, 22, 33) preserve လုပ်သော recursive digit sum function ရေးပါ
- [x] `getLifePathNumber(day, month, year)` — DD+MM+YYYY ဂဏန်းတစ်ခုစီ ခွဲ၍ sum → reduce ရေးပါ
- [x] `getTodayNumber()` — UTC date မှ today number တွက်ပါ
- [x] `getPersonalDay(lifePath, todayNum)` — ပေါင်းပြီး reduce ပါ
- [x] ES6 export ဖြင့် function တွေ export လုပ်ပါ

---

## Task 5: Name Numerology Engine implement လုပ်ခြင်း

**Requirements:** 6 (Pythagorean, Expression, Soul Urge, Personality, Name Number)

`engine/nameNumerology.js` ကို design.md section 4.2 algorithm အတိုင်း implement လုပ်ရမည်။

- [x] Pythagorean chart constant (A=1 … Z=8) define လုပ်ပါ
- [x] `getLetterValue(char)` — case-insensitive, non-alpha → 0 ရေးပါ
- [x] `getExpressionNumber(fullName)` — full name letters sum ရေးပါ
- [x] `getSoulUrgeNumber(fullName)` — vowels only sum ရေးပါ
- [x] `getPersonalityNumber(fullName)` — consonants only sum ရေးပါ
- [x] `getNameNumber(fullName)` — first name only sum ရေးပါ
- [x] `calculateNameNumerology(fullName)` — ၄ ခုလုံး တစ်ကြိမ်တည်း return ပါ
- [x] ES6 export လုပ်ပါ

---

## Task 6: Tarot Engine implement လုပ်ခြင်း

**Requirements:** 7 (78 cards, crypto-safe random draw)

`engine/tarot.js` ကို implement လုပ်ရမည်။

- [x] `loadTarotData()` — `data/tarot.json` fetch, error handling (fallback card) ပါဝင်ရမည်
- [x] `drawCard(cards)` — `crypto.getRandomValues()` ဖြင့် random card draw ရေးပါ
- [x] ES6 export လုပ်ပါ

---

## Task 7: Myanmar Astrology Engine implement လုပ်ခြင်း

**Requirements:** 8 (UTC-safe weekday, planet/mahabote/direction lookup)

`engine/astrology.js` ကို design.md section 4.3 algorithm အတိုင်း implement လုပ်ရမည်။

- [x] `getBirthdayWeekday(day, month, year)` — UTC-safe date string (`T00:00:00Z`) ဖြင့် weekday တွက်ပါ
- [x] `getAstrologyData(weekdayIndex)` — `data/astrology.json` fetch + weekday lookup ပါ
- [x] Error handling (fetch fail → default Sunday data) ထည့်ပါ
- [x] ES6 export လုပ်ပါ

---

## Task 8: Score Engine implement လုပ်ခြင်း

**Requirements:** 9 (Love/Career/Money/Health/Luck 1–5 star scores)

`engine/score.js` ကို design.md section 4.4 algorithm အတိုင်း implement လုပ်ရမည်။

- [x] `calculateScores(lifePath, todayNumber, tarotCard, mahabote)` — `data/numerology.json` weights load + baseScores + modifiers + clamp(1,5) ရေးပါ
- [x] Score တစ်ခုချင်းစီ 1–5 range အတွင်း ဖြစ်ကြောင်း clamp logic ထည့်ပါ
- [x] ES6 export လုပ်ပါ

---

## Task 9: Reading Generator implement လုပ်ခြင်း

**Requirements:** 10 (Myanmar paragraph, deterministic advice, quote)

`engine/reading.js` ကို design.md section 4.5 + 4.7 algorithm အတိုင်း implement လုပ်ရမည်။

- [x] `getAdvice(lifePath, weekdayIndex)` — `data/advice.json` deterministic lookup (Master Number key mapping ပါ) ရေးပါ
- [x] `getQuote(lifePath, weekdayIndex)` — `data/quotes.json` deterministic index selection ရေးပါ
- [x] `generateReading(engineOutputs)` — Myanmar paragraph template interpolation ရေးပါ
- [x] ES6 export လုပ်ပါ

---

## Task 10: Form Component implement လုပ်ခြင်း

**Requirements:** 2, 3 (Input fields, Validation)

`components/Form.js` ကို implement လုပ်ရမည်။

- [x] `initForm(formEl, onSubmit)` — Form DOM ကို initialize လုပ်ပြီး event listener တပ်ပါ
- [x] `validateForm(data)` — Myanmar Name required (whitespace-only = invalid), DD 1–31, MM 1–12, YYYY 1900–currentYear, date combination validation ရေးပါ
- [x] Error messages Myanmar ဘာသာဖြင့် field အောက်မှာ ပြသပါ (`aria-live="polite"`)
- [x] Form serialize → `{ myanmarName, englishName, day, month, year, gender }` return ပါ
- [x] ES6 export လုပ်ပါ

---

## Task 11: UI Components implement လုပ်ခြင်း

**Requirements:** 11 (Result page sections)

Result page ၏ UI components တွေ implement လုပ်ရမည်။

- [x] `components/Score.js` — `renderScoreSection(scores)` + `renderStars(count)` ရေးပါ (⭐ filled / ☆ empty)
- [x] `components/Card.js` — `renderCard(tarotCard)` — 120×180px gradient placeholder + card name + meaning ရေးပါ
- [x] `components/Tarot.js` — `renderTarotSection(card)` — Card.js + love/career/money/health/advice fields ရေးပါ
- [x] `components/Lucky.js` — `renderLuckySection(luckyData)` — 4-box grid (number, color, time, direction) ရေးပါ
- [x] ES6 export လုပ်ပါ

---

## Task 12: index.html + pages/index.js implement လုပ်ခြင်း

**Requirements:** 1, 2, 3, 4 (Home page, Input form, Validation, Loading)

- [x] `index.html` — design.md section 9.3 HTML structure အတိုင်း Hero section + Input section ရေးပါ
- [x] `assets/css/index.css` — Home/Input page styles (hero layout, form styles, error states) ရေးပါ
- [x] `pages/index.js` — "စတင်မည်" click → Input section show logic ရေးပါ
- [x] Form submit → validation → loading overlay show (fields disable) → `sessionStorage.setItem('userData')` → `setTimeout(2000)` → `result.html` navigate logic ရေးပါ
- [x] Loading overlay — 🔮 spinner animation + "တွက်ချက်နေသည်..." text ထည့်ပါ

---

## Task 13: result.html + pages/result.js implement လုပ်ခြင်း

**Requirements:** 11, 12, 15 (Result page 11 sections, Share, UX)

- [x] `result.html` — design.md section 9.3 HTML structure အတိုင်း section containers ၁၁ ခု ရေးပါ
- [x] `assets/css/result.css` — Result page styles (section cards, wireframe layout) ရေးပါ
- [x] `pages/result.js` — `sessionStorage.getItem('userData')` → missing ဆိုရင် `index.html` redirect logic ရေးပါ
- [x] Engine pipeline — `Promise.all` ဖြင့် parallel execution (numerology + nameNumerology + tarot + astrology) → score → reading ရေးပါ
- [x] Section render functions တစ်ခုချင်းစီ — header, score, lucky, tarot, numerology, nameNumerology (conditional), astrology, reading, advice, quote ရေးပါ
- [x] Name Numerology section — `englishName` null/empty ဆိုရင် section hide logic ထည့်ပါ
- [x] Share buttons — Facebook URL, Telegram URL, Copy Link (`navigator.clipboard` + fallback `prompt`) ရေးပါ
- [x] Copy success toast notification ("Link ကော်ပီပြီး ✓") ထည့်ပါ
- [x] Global error handler (`window.addEventListener('error', ...)`) + error banner ထည့်ပါ

---

## Task 14: Integration Test + Manual QA

**Requirements:** အားလုံး

- [x] Local server (`python -m http.server 8080` သို့မဟုတ် Live Server) ဖြင့် run ပြီး end-to-end flow စမ်းပါ
- [x] Home → Input → Loading → Result flow အဆင်ပြေကြောင်း confirm ပါ
- [x] Numerology တွက်ချက်မှု verify — DOB 14/07/1998 → Life Path = 3 ဖြစ်ကြောင်း confirm ပါ
- [x] Name Numerology verify — "Aung Thurein Tun" → Expression=4, Soul Urge=6, Personality=7 ဖြစ်ကြောင်း confirm ပါ
- [x] English Name မထည့်ရင် Name Numerology section မပေါ်ကြောင်း confirm ပါ
- [x] Validation — empty name, invalid date, Feb 30 error messages ပြကြောင်း confirm ပါ
- [x] Tarot card 78 ကတ် ပြည့်မှီကြောင်း confirm ပါ
- [x] Share buttons (Facebook, Telegram, Copy Link) အလုပ်လုပ်ကြောင်း confirm ပါ
- [x] Mobile (320px) နှင့် Desktop (1440px) ၂ ခုလုံး responsive ဖြစ်ကြောင်း confirm ပါ
- [x] result.html ကို direct open (sessionStorage မရှိ) → index.html redirect ဖြစ်ကြောင်း confirm ပါ

---

## Task Order (Dependency)

```
Task 1 (Structure)
    │
    ├── Task 2 (Data Files)      ← Task 6, 7, 8, 9 မတိုင်ခင် ပြည့်သင့်
    │
    ├── Task 3 (CSS)             ← Task 12, 13 မတိုင်ခင် ပြည့်သင့်
    │
    ├── Task 4 (Numerology)      ┐
    ├── Task 5 (Name Numerology) │
    ├── Task 6 (Tarot)           ├── Task 8, 9 မတိုင်ခင် ပြည့်သင့်
    └── Task 7 (Astrology)       ┘
            │
            ├── Task 8 (Score)
            └── Task 9 (Reading)
                    │
                    ├── Task 10 (Form Component)
                    ├── Task 11 (UI Components)
                    │
                    ├── Task 12 (index.html + index.js)
                    └── Task 13 (result.html + result.js)
                                │
                                └── Task 14 (QA)
```

---

## အမှတ်အသားများ

| Symbol | အဓိပ္ပာယ် |
|---|---|
| `[ ]` | မလုပ်ရသေး |
| `[x]` | ပြီးသွားပြီ |
| `[-]` | Skip (optional) |
