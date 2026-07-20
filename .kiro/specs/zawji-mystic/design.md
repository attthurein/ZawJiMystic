# Design Document

> **Project:** ZawJiMystic — နေ့စဉ် ဗေဒင် / ကံဇာတာ Web Application (Phase 1 MVP)

---

## 1. System Architecture Overview (စနစ် ဗိသုကာ အကျဉ်းချုပ်)

ZawJiMystic သည် 100% client-side Single Page Application ဖြစ်သည်။ Backend, Database, External API မလိုဘဲ User ၏ Browser ထဲတွင်သာ အလုပ်လုပ်သည်။

### 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Browser (Client)                         │
│                                                                 │
│  ┌──────────────┐    sessionStorage    ┌───────────────────┐   │
│  │ index.html   │ ──────────────────▶  │  result.html      │   │
│  │ (Input Form) │                      │  (Result Display) │   │
│  └──────┬───────┘                      └─────────┬─────────┘   │
│         │                                        │             │
│         ▼                                        ▼             │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    engine/ (JS Modules)                  │  │
│  │  numerology.js │ nameNumerology.js │ tarot.js            │  │
│  │  astrology.js  │ reading.js        │ score.js            │  │
│  └──────────────────────────────────────────────────────────┘  │
│         │                                                       │
│         ▼                                                       │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    data/ (JSON Files)                    │  │
│  │  tarot.json │ numerology.json │ nameNumerology.json      │  │
│  │  astrology.json │ colors.json │ advice.json │ quotes.json│  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### 1.2 Data Flow (ဒေတာ စီးဆင်းမှု)

```
User Input (name + DOB)
        │
        ▼
Validation Layer (components/Form.js)
        │
        ├─── Invalid ──▶ Error Message (Field တွင် ပြသ)
        │
        ▼ Valid
sessionStorage.setItem('userData', JSON)
        │
        ▼
2-second Loading Screen
        │
        ▼
result.html Load
        │
        ▼
sessionStorage.getItem('userData')
        │
        ▼ Parallel Engine Pipeline
┌───────┬───────┬───────┬───────┐
│Numer- │Name   │Tarot  │Astro- │
│ology  │Numer- │Engine │logy   │
│Engine │ology  │       │Engine │
└───────┴───────┴───────┴───────┘
        │
        ▼
Score Engine (all engine outputs)
        │
        ▼
Reading Generator (combined paragraph)
        │
        ▼
Result Page Render (sections 1–11)
        │
        ▼
Share Component
```

---

## 2. Component Architecture (Component ဗိသုကာ)

### 2.1 Pages

#### `index.html` — Home + Input Page
- **ရည်ရွယ်ချက်:** Application ၏ Landing Page ဖြစ်ပြီး User Input Form ပါဝင်သည်
- **Sections:**
  - Hero Section: Logo (🔮), Title, Subtitle, Feature Icons ၃ ခု
  - "စတင်မည်" Button → Input Section သို့ Scroll/Toggle
  - Input Form (Form.js component)
  - Loading Overlay (hidden by default)
- **JavaScript Entry:** `pages/index.js`
- **Dependencies:** `components/Form.js`

#### `result.html` — Result Display Page
- **ရည်ရွယ်ချက်:** Engine Output အားလုံးကို Section ၁၁ ခု ဖြင့် ပြသသည်
- **Sections (order):**
  1. Header: "မင်္ဂလာပါ [name]"
  2. Score Section (components/Score.js)
  3. Lucky Section (components/Lucky.js)
  4. Tarot Section (components/Tarot.js + components/Card.js)
  5. Numerology Section
  6. Name Numerology Section *(conditional)*
  7. Myanmar Astrology Section
  8. Today's Reading Paragraph
  9. Today's Advice (checklist)
  10. Quote
  11. Share Buttons (Share Component)
- **JavaScript Entry:** `pages/result.js`
- **Dependencies:** All engine modules + all components

### 2.2 Engine Modules (`engine/`)

#### `engine/numerology.js`
| Function | Input | Output | ရည်ရွယ်ချက် |
|---|---|---|---|
| `reduceToSingleDigit(n)` | `number` | `number` | Recursive digit sum, Master Numbers ထိန်းသိမ်း |
| `getLifePathNumber(day, month, year)` | `int, int, int` | `number` | Life Path တွက် |
| `getTodayNumber()` | *(none)* | `number` | ဒီနေ့ date မှ Today Number |
| `getPersonalDay(lifePath, todayNum)` | `int, int` | `number` | Personal Day တွက် |

#### `engine/nameNumerology.js`
| Function | Input | Output | ရည်ရွယ်ချက် |
|---|---|---|---|
| `getLetterValue(char)` | `string` | `number` | Pythagorean chart lookup |
| `getExpressionNumber(fullName)` | `string` | `number` | Full name sum |
| `getSoulUrgeNumber(fullName)` | `string` | `number` | Vowels only sum |
| `getPersonalityNumber(fullName)` | `string` | `number` | Consonants only sum |
| `getNameNumber(firstName)` | `string` | `number` | First name sum |

#### `engine/tarot.js`
| Function | Input | Output | ရည်ရွယ်ချက် |
|---|---|---|---|
| `loadTarotData()` | *(none)* | `Promise<TarotCard[]>` | tarot.json fetch |
| `drawCard(cards)` | `TarotCard[]` | `TarotCard` | Random card selection |

#### `engine/astrology.js`
| Function | Input | Output | ရည်ရွယ်ချက် |
|---|---|---|---|
| `getBirthdayWeekday(day, month, year)` | `int, int, int` | `number (0-6)` | UTC-safe weekday |
| `getAstrologyData(weekdayIndex)` | `number` | `AstrologyResult` | JSON lookup |

#### `engine/score.js`
| Function | Input | Output | ရည်ရွယ်ချက် |
|---|---|---|---|
| `calculateScores(lifePath, todayNum, tarotCard, mahabote)` | mixed | `ScoreResult` | 5 categories × 1-5 |

#### `engine/reading.js`
| Function | Input | Output | ရည်ရွယ်ချက် |
|---|---|---|---|
| `generateReading(engineOutputs)` | `EngineOutputs` | `ReadingResult` | Paragraph + Advice + Quote |
| `getAdvice(lifePath, weekdayIndex)` | `int, int` | `string[]` | Deterministic 3 items |
| `getQuote(lifePath, weekdayIndex)` | `int, int` | `string` | Deterministic quote |

### 2.3 UI Components (`components/`)

#### `components/Form.js`
- Myanmar Name input (required), English Name input (optional)
- Day/Month/Year inputs (required), Gender select (optional)
- Client-side validation methods
- `validate()` → `{ valid: boolean, errors: object }`
- `serialize()` → `{ myanmarName, englishName, day, month, year, gender }`

#### `components/Card.js`
- Tarot card visual display
- `render(tarotCard)` → DOM element with card art placeholder + name + meaning

#### `components/Score.js`
- Star rating row for each category
- `render(scores)` → DOM element: Love ⭐⭐⭐ | Career ⭐⭐⭐⭐ | …

#### `components/Tarot.js`
- Full tarot section wrapper
- `render(tarotCard)` → Section with Card.js + love/career/money/health/advice fields

#### `components/Lucky.js`
- Lucky info grid: Number, Color, Time, Direction
- `render(luckyData)` → DOM element with 4 info boxes

---

## 3. Data Models (ဒေတာ မော်ဒယ်များ)

### 3.1 `data/tarot.json`

78 ကတ် (Major Arcana 22 + Minor Arcana 56) ပါဝင်သော Array ဖြစ်သည်။

**Schema:**
```json
{
  "cards": [
    {
      "id": 0,
      "name": "The Fool",
      "name_mm": "ဖူးလ် ကတ်",
      "arcana": "major",
      "number": 0,
      "meaning": "စတင်မှုအသစ်၊ ရဲရင့်ခြင်း၊ ဝန်ထုပ်ကင်းသော လမ်းခရီး",
      "love": "အချစ်တွင် အသစ်ပြောင်းလဲမှုများ ဖြစ်ပေါ်လာမည်",
      "career": "စီးပွားရေးတွင် အသစ်သောအခွင့်အရေး ဖွင့်လှစ်လာမည်",
      "money": "ငွေကြေးတွင် ဆင်ခြင်မှုလိုသော်လည်း ကံကောင်းသည်",
      "health": "ကျန်းမာရေးအတွက် စွန့်ဦးတီထွင်မှုကောင်းသည်",
      "advice": "ယုံကြည်ချက်ဖြင့် ရဲရင့်စွာ ဆောင်ရွက်ပါ"
    }
  ]
}
```

**Validation Rules:**
- `cards.length === 78` (Major 22 + Minor 56)
- `arcana` field: `"major"` သို့မဟုတ် `"minor"` တစ်မျိုးမျိုး
- Fields အားလုံး (`id`, `name`, `meaning`, `love`, `career`, `money`, `health`, `advice`) required

### 3.2 `data/astrology.json`

Weekday index (0=Sunday … 6=Saturday) အတွက် Myanmar Astrology mapping ဖြစ်သည်။

**Schema:**
```json
{
  "weekdays": [
    {
      "index": 0,
      "day_en": "Sunday",
      "day_mm": "တနင်္ဂနွေ",
      "planet": "နေ",
      "planet_en": "Sun",
      "mahabote": "ဂရုဏာ",
      "direction": "အနောက်",
      "lucky_color": "အနီရောင်",
      "lucky_color_hex": "#FF4444",
      "lucky_number": 1,
      "lucky_time": "နံနက် ၆နာရီ - ၇နာရီ",
      "symbol": "☀️"
    },
    {
      "index": 1,
      "day_en": "Monday",
      "day_mm": "တနင်္လာ",
      "planet": "လ",
      "planet_en": "Moon",
      "mahabote": "တာဝတိမ္သာ",
      "direction": "အရှေ့မြောက်",
      "lucky_color": "အဝါရောင်",
      "lucky_color_hex": "#FFD700",
      "lucky_number": 2,
      "lucky_time": "နံနက် ၇နာရီ - ၈နာရီ",
      "symbol": "🌙"
    }
  ]
}
```

**Full Weekday Mapping (7 entries required: index 0–6):**

| Index | Day (Myanmar) | Planet | Mahabote | Direction | Color |
|---|---|---|---|---|---|
| 0 | တနင်္ဂနွေ | နေ (Sun) | ဂရုဏာ | အနောက် | အနီ |
| 1 | တနင်္လာ | လ (Moon) | တာဝတိမ္သာ | အရှေ့မြောက် | အဝါ |
| 2 | အင်္ဂါ | အင်္ဂါ (Mars) | မနောဓာတ် | အနောက်တောင် | ခရမ်း |
| 3 | ဗုဒ္ဓဟူး | ဗုဒ္ဓဟူး (Mercury) | ဝိညာဉ် | မြောက် | အစိမ်း |
| 4 | ကြာသပတေး | ကြာသပတေး (Jupiter) | ကောသလ် | အရှေ့တောင် | လိမ္မော် |
| 5 | သောကြာ | သောကြာ (Venus) | သုဓမ္မာ | တောင် | ပြာဖျော့ |
| 6 | စနေ | စနေ (Saturn) | အကုသိုလ် | အနောက်မြောက် | မဲ |

### 3.3 `data/numerology.json`

Score weighting rules ဖြစ်သည်။

**Schema:**
```json
{
  "score_weights": {
    "life_path": 0.35,
    "today_number": 0.25,
    "tarot": 0.25,
    "mahabote": 0.15
  },
  "life_path_scores": {
    "1": { "love": 3, "career": 5, "money": 4, "health": 3, "luck": 4 },
    "2": { "love": 5, "career": 3, "money": 3, "health": 4, "luck": 3 },
    "3": { "love": 4, "career": 4, "money": 3, "health": 4, "luck": 5 },
    "11": { "love": 5, "career": 4, "money": 3, "health": 3, "luck": 5 },
    "22": { "love": 3, "career": 5, "money": 5, "health": 4, "luck": 4 },
    "33": { "love": 5, "career": 4, "money": 4, "health": 5, "luck": 5 }
  },
  "today_number_modifier": {
    "1": { "love": 0, "career": 1, "money": 0, "health": 0, "luck": 1 },
    "2": { "love": 1, "career": 0, "money": 0, "health": 1, "luck": 0 }
  },
  "tarot_base_scores": {
    "major": { "love": 1, "career": 1, "money": 1, "health": 1, "luck": 1 },
    "minor": { "love": 0, "career": 0, "money": 0, "health": 0, "luck": 0 }
  },
  "mahabote_modifier": {
    "ဂရုဏာ": { "love": 1, "career": 0, "money": 0, "health": 1, "luck": 0 },
    "တာဝတိမ္သာ": { "love": 0, "career": 1, "money": 1, "health": 0, "luck": 0 }
  }
}
```

### 3.4 `data/nameNumerology.json`

Pythagorean chart နှင့် number meanings ဖြစ်သည်။

**Schema:**
```json
{
  "pythagorean_chart": {
    "A": 1, "B": 2, "C": 3, "D": 4, "E": 5,
    "F": 6, "G": 7, "H": 8, "I": 9,
    "J": 1, "K": 2, "L": 3, "M": 4, "N": 5,
    "O": 6, "P": 7, "Q": 8, "R": 9,
    "S": 1, "T": 2, "U": 3, "V": 4, "W": 5,
    "X": 6, "Y": 7, "Z": 8
  },
  "vowels": ["A", "E", "I", "O", "U"],
  "number_meanings": {
    "1": {
      "expression": "ခေါင်းဆောင်မှု၊ ကိုယ်ပိုင်စိတ်ဓာတ်၊ တီထွင်ဖန်တီးနိုင်မှု",
      "soul_urge": "လွတ်လပ်မှုနှင့် ကိုယ်ပိုင်ဆုံးဖြတ်မှုကို လိုလားသည်",
      "personality": "ခိုင်မာသော ပုဂ္ဂိုလ်ရည်ဖြင့် အခြားသူများ မြင်သည်",
      "name": "ကံကောင်းသောနာမည်"
    }
  }
}
```

### 3.5 `data/colors.json`

Lucky color မှ visual data mapping ဖြစ်သည်။

**Schema:**
```json
{
  "colors": {
    "အနီရောင်": {
      "hex": "#FF4444",
      "meaning": "စွမ်းအင်၊ ရဲရင့်ခြင်း",
      "avoid": "အနက်ရောင်"
    },
    "အဝါရောင်": {
      "hex": "#FFD700",
      "meaning": "ချမ်းသာကြွယ်ဝမှု၊ ပညာ",
      "avoid": "ခရမ်းရောင်"
    }
  }
}
```

### 3.6 `data/advice.json`

Life Path (1–9, 11, 22, 33) × Weekday (0–6) ဖြင့် 3 items စီ Deterministic lookup ဖြစ်သည်။

**Schema:**
```json
{
  "advice": {
    "1": {
      "0": [
        "ဒီနေ့ ကိုယ်တိုင်ဦးဆောင်၍ ဆောင်ရွက်ပါ",
        "အသစ်သောအကြံဥာဏ်ကို ယုံကြည်ချက်ဖြင့် တင်ပြပါ",
        "ကြိုးစားမှုက ဒီနေ့ အထူးကောင်းသောရောင်ပြန်ဟပ်မှု ပေးလိမ့်မည်"
      ],
      "1": [
        "မိတ်ဆွေသင်္ဂဟနှင့် ပူးပေါင်းဆောင်ရွက်ပါ",
        "နှစ်ဦးနှစ်ဖက် အမြတ်ဖြစ်ရန် ရည်ရွယ်ပါ",
        "ဆက်ဆံရေးတွင် ကောင်းမွန်သောရလဒ် ရမည်"
      ]
    }
  }
}
```

**Key:** `advice[life_path_str][weekday_index_str]` → `string[3]`
- Lookup key: `(lifePath % 9).toString()` (Master Numbers: 11→2, 22→4, 33→6 equivalent key use)
- နောက်ဆုံး fallback key: `"1"` (default)

### 3.7 `data/quotes.json`

Daily quote list ဖြစ်သည်။

**Schema:**
```json
{
  "quotes": [
    {
      "id": 0,
      "text": "ယုံကြည်ချက်ဖြင့် ကြိုးစားသောသူသည် ဘယ်တော့မှ မရှုံးနိုင်ပေ",
      "author": "မြန်မာ ရိုးစကား"
    },
    {
      "id": 1,
      "text": "မနက်တိုင်း အသစ်သောအခွင့်အရေး ဖြင့် ဖွင့်လှစ်သည်",
      "author": "ZawJiMystic"
    }
  ]
}
```

**Selection:** `quotes[(lifePath + weekdayIndex) % quotes.length]`

---

## 4. Key Algorithms (အဓိက Algorithm များ)

### 4.1 Numerology Reduction Algorithm

**Master Numbers:** 11, 22, 33 တို့ကို Single Digit သို့ မလျှော့ရ။

```
function reduceToSingleDigit(n):
  // Master Number စစ်ဆေး
  if n == 11 OR n == 22 OR n == 33:
    return n
  
  // Single digit ဆိုရင် ပြန်ပေး
  if n <= 9:
    return n
  
  // Digit sum တွက်ပြီး Recurse
  digitSum = sum of each digit of n
  return reduceToSingleDigit(digitSum)
```

**Life Path Number တွက်ချက်နည်း:**

```
function getLifePathNumber(day, month, year):
  // ဂဏန်းတစ်ခုစီ ခွဲ
  digits = []
  for each char in (day.toString() + month.toString() + year.toString()):
    digits.append(int(char))
  
  total = sum(digits)            // e.g., 14/07/1998 → 1+4+0+7+1+9+9+8 = 39
  return reduceToSingleDigit(total)  // 39 → 3+9=12 → 1+2=3
```

**Example:**
- DOB: 14/07/1998
- Digits: 1,4,0,7,1,9,9,8 → Sum = 39
- Reduce: 3+9 = 12 → 1+2 = 3
- Life Path = 3

**Today's Number တွက်ချက်နည်း:**

```
function getTodayNumber():
  today = new Date()
  dd = today.getUTCDate()
  mm = today.getUTCMonth() + 1
  yyyy = today.getUTCFullYear()
  return getLifePathNumber(dd, mm, yyyy)  // same algorithm
```

**Personal Day:**

```
function getPersonalDay(lifePath, todayNumber):
  sum = lifePath + todayNumber
  return reduceToSingleDigit(sum)
```

### 4.2 Pythagorean Name Numerology Algorithm

**Pythagorean Chart:**

```
A=1  B=2  C=3  D=4  E=5  F=6  G=7  H=8  I=9
J=1  K=2  L=3  M=4  N=5  O=6  P=7  Q=8  R=9
S=1  T=2  U=3  V=4  W=5  X=6  Y=7  Z=8
```

**Letter Value Lookup:**

```
function getLetterValue(char):
  upperChar = char.toUpperCase()
  return PYTHAGOREAN_CHART[upperChar] OR 0  // Non-alpha → 0
```

**Expression Number (Full Name):**

```
function getExpressionNumber(fullName):
  letters = fullName.toUpperCase().replace(/[^A-Z]/g, '')
  total = sum of getLetterValue(l) for each l in letters
  return reduceToSingleDigit(total)
```

**Soul Urge Number (Vowels only):**

```
VOWELS = ['A', 'E', 'I', 'O', 'U']

function getSoulUrgeNumber(fullName):
  letters = fullName.toUpperCase().replace(/[^A-Z]/g, '')
  vowelLetters = filter letters where letter IN VOWELS
  total = sum of getLetterValue(v) for each v in vowelLetters
  return reduceToSingleDigit(total)
```

**Personality Number (Consonants only):**

```
function getPersonalityNumber(fullName):
  letters = fullName.toUpperCase().replace(/[^A-Z]/g, '')
  consonants = filter letters where letter NOT IN VOWELS
  total = sum of getLetterValue(c) for each c in consonants
  return reduceToSingleDigit(total)
```

**Name Number (First Name only):**

```
function getNameNumber(fullName):
  firstName = fullName.trim().split(' ')[0]
  return getExpressionNumber(firstName)  // same logic, first name only
```

### 4.3 Weekday Calculation (UTC-safe)

Timezone bug ကို ရှောင်ရှားရန် UTC method သုံးရမည်။

```
function getBirthdayWeekday(day, month, year):
  // UTC date string တည်ဆောက် — timezone shift မဖြစ်ရ
  dateStr = year + '-' + pad(month, 2) + '-' + pad(day, 2)
  date = new Date(dateStr + 'T00:00:00Z')
  return date.getUTCDay()   // 0=Sunday, 1=Monday, ..., 6=Saturday

function pad(n, width):
  return String(n).padStart(width, '0')
```

**မလုပ်ရ (Timezone Bug):**
```
// BAD — local timezone offset ကြောင့် ရက် ပြောင်းနိုင်သည်
date = new Date(year, month-1, day)
date.getDay()  // ❌
```

**လုပ်ရမည် (UTC-safe):**
```
// GOOD
date = new Date(`${year}-${mm}-${dd}T00:00:00Z`)
date.getUTCDay()  // ✅
```

### 4.4 Score Calculation Algorithm

**Input:** lifePath, todayNumber, tarotCard, mahabote
**Output:** `{ love: 1-5, career: 1-5, money: 1-5, health: 1-5, luck: 1-5 }`

```
function calculateScores(lifePath, todayNumber, tarotCard, mahabote):
  weights = load from numerology.json.score_weights
  // weights = { life_path: 0.35, today_number: 0.25, tarot: 0.25, mahabote: 0.15 }

  baseScores = numerology.json.life_path_scores[lifePath]
  // { love: 3, career: 5, money: 4, health: 3, luck: 4 }

  todayModifier = numerology.json.today_number_modifier[todayNumber]
  tarotBonus = (tarotCard.arcana == 'major') ? 1 : 0
  mahaboteModifier = numerology.json.mahabote_modifier[mahabote]

  for each category in [love, career, money, health, luck]:
    rawScore = baseScores[category]
               + todayModifier[category]
               + tarotBonus
               + mahaboteModifier[category]
    
    // Clamp to 1–5 range
    scores[category] = clamp(round(rawScore), 1, 5)

  return scores

function clamp(value, min, max):
  return Math.min(Math.max(value, min), max)
```

### 4.5 Advice Selection Algorithm (Deterministic)

Random မဖြစ်ရ — Life Path နှင့် Weekday အပေါ် မူတည်သော Deterministic lookup ဖြစ်ရမည်။

```
function getAdvice(lifePath, weekdayIndex):
  // Master Numbers ကို equivalent key သို့ map
  keyMap = { 11: '2', 22: '4', 33: '6' }
  
  if lifePath in keyMap:
    lpKey = keyMap[lifePath]
  else:
    lpKey = (lifePath % 9 == 0) ? '9' : (lifePath % 9).toString()
  
  wdKey = weekdayIndex.toString()  // '0' to '6'
  
  adviceList = advice.json.advice[lpKey][wdKey]
  
  // Fallback: key မတွေ့ရင် default
  if adviceList == null:
    adviceList = advice.json.advice['1']['0']
  
  return adviceList  // string[3]

function getQuote(lifePath, weekdayIndex):
  quotes = quotes.json.quotes
  index = (lifePath + weekdayIndex) % quotes.length
  return quotes[index]
```

### 4.6 Tarot Random Draw

Cryptographically random draw ဖြစ်ရမည်။ `Math.random()` ကို သုံးနိုင်သော်လည်း `crypto.getRandomValues()` ကို recommended ဖြစ်သည်။

```
function drawCard(cards):
  // Crypto-safe random
  array = new Uint32Array(1)
  crypto.getRandomValues(array)
  index = array[0] % cards.length
  return cards[index]

  // Simple fallback (acceptable for MVP):
  // index = Math.floor(Math.random() * cards.length)
```

### 4.7 Reading Paragraph Generation

Template-based string interpolation ဖြင့် Myanmar paragraph ထုတ်ပေးသည်။

```
function generateReading(engineOutputs):
  { lifePath, todayNumber, personalDay,
    tarotCard, weekday, mahabote, planet,
    expressionNumber } = engineOutputs

  paragraph = `ယနေ့ ${weekday} နေ့တွင် 
    သင်၏ ဘဝလမ်းကြောင်း ကိန်းဂဏန်း ${lifePath} ဖြင့်
    ${tarotCard.meaning} ကဲ့သို့သော ခံစားချက်များ ပေါ်ထွက်နေသည်။
    ${mahabote} မဟာဘုတ်၏ ${planet} ဂြိုဟ်ကြောင့် 
    ဒီနေ့ Personal Day ${personalDay} — ${getPersonalDayMeaning(personalDay)}။`

  if expressionNumber exists:
    paragraph += ` သင်၏ Expression Number ${expressionNumber} သည် ...`

  return paragraph
```

---

## 5. Page Flow & State Management (Page Flow နှင့် State စီမံခန့်ခွဲမှု)

### 5.1 sessionStorage Data Structure

User Input ကို `sessionStorage` ဖြင့် Page နှစ်ခုကြားတွင် ဖြတ်သန်းသည်။

```javascript
// index.html မှ save လုပ်သော data
sessionStorage.setItem('userData', JSON.stringify({
  myanmarName: "မောင်ဇော်ဂျီ",
  englishName: "Zaw Gyi",      // optional — null if empty
  day: 14,
  month: 7,
  year: 1998,
  gender: "male",               // optional — null if not selected
  timestamp: Date.now()         // calculation time
}));

// result.html မှ read
const raw = sessionStorage.getItem('userData');
if (!raw) {
  window.location.href = 'index.html';  // Redirect if missing
  return;
}
const userData = JSON.parse(raw);
```

### 5.2 Result Data Storage (Optional Cache)

Engine output ကို sessionStorage ထဲ cache လုပ်ထားနိုင်သည် (refresh အတွက်)။

```javascript
// result.js မှ save (optional)
sessionStorage.setItem('resultData', JSON.stringify({
  lifePath: 3,
  todayNumber: 7,
  personalDay: 1,
  tarotCard: { id: 5, name: "...", ... },
  weekdayIndex: 2,
  weekday: "အင်္ဂါ",
  planet: "အင်္ဂါ",
  mahabote: "မနောဓာတ်",
  direction: "အနောက်တောင်",
  luckyColor: "ခရမ်းရောင်",
  scores: { love: 4, career: 3, money: 3, health: 4, luck: 3 },
  expressionNumber: 5,   // null if no English name
  soulUrgeNumber: 2,
  personalityNumber: 3,
  nameNumber: 8,
  readingParagraph: "ယနေ့ ...",
  advice: ["...", "...", "..."],
  quote: { text: "...", author: "..." }
}));
```

### 5.3 Navigation Flow

```
[Browser opens index.html]
         │
         ▼
[Home Section visible]
[Hero: Logo + Title + Feature Icons]
         │
    "စတင်မည်" click
         │
         ▼
[Input Form Section visible]
[Form fields render]
         │
    "ဟောမည်" click
         │
         ▼
[Validation runs]
    /         \
 Invalid      Valid
    │             │
    ▼             ▼
[Error msgs] [Fields disabled]
shown on     [Loading overlay shown]
field        [All engines run in parallel]
             [2000ms setTimeout]
                  │
                  ▼
             [sessionStorage.setItem('userData')]
             [window.location.href = 'result.html']
                  │
                  ▼
             [result.html loads]
             [sessionStorage.getItem('userData')]
                  │
              No data?
             /         \
           Yes          No
            │            │
            ▼            ▼
       [Redirect]   [Run engines]
       index.html   [Render sections]
```

### 5.4 Loading State Implementation

```javascript
// index.js — Loading overlay control
function showLoading() {
  document.getElementById('loading-overlay').classList.add('visible');
  document.querySelectorAll('form input, form select, form button')
    .forEach(el => el.disabled = true);
}

function startCalculation(userData) {
  showLoading();
  sessionStorage.setItem('userData', JSON.stringify(userData));
  
  setTimeout(() => {
    window.location.href = 'result.html';
  }, 2000);  // Fixed 2-second delay
}
```

### 5.5 Result Page Refresh Behavior

```javascript
// result.js — top of file
const userData = sessionStorage.getItem('userData');

if (!userData) {
  // sessionStorage မရှိ → Input page သို့ redirect
  window.location.href = 'index.html';
} else {
  // Data ရှိ → Engine run + Render
  initResultPage(JSON.parse(userData));
}
```

---

## 6. UI/UX Design Specifications (UI/UX ဒီဇိုင် သတ်မှတ်ချက်များ)

### 6.1 Color Palette (Dark Mystic Theme)

```css
:root {
  /* Backgrounds */
  --bg-primary: linear-gradient(135deg, #0d0221 0%, #1a0533 40%, #0a1628 100%);
  --bg-card: rgba(255, 255, 255, 0.05);
  --bg-card-hover: rgba(255, 255, 255, 0.08);
  --bg-input: rgba(255, 255, 255, 0.07);
  --bg-overlay: rgba(0, 0, 0, 0.85);

  /* Primary Colors */
  --color-primary: #9d4edd;       /* Purple — main accent */
  --color-primary-light: #c77dff;
  --color-primary-dark: #7b2d8b;
  --color-secondary: #4361ee;     /* Blue — secondary accent */
  --color-secondary-light: #4cc9f0;

  /* Text */
  --text-primary: #f0e6ff;        /* Near-white purple tint */
  --text-secondary: #b8a9d9;      /* Muted purple-gray */
  --text-muted: #6b5a8a;
  --text-gold: #ffd700;           /* Gold — special highlights */

  /* Stars */
  --star-filled: #ffd700;
  --star-empty: #3d2f5a;

  /* Status */
  --color-success: #4ade80;
  --color-error: #f87171;
  --color-warning: #fbbf24;

  /* Borders */
  --border-color: rgba(157, 78, 221, 0.3);
  --border-glow: 0 0 15px rgba(157, 78, 221, 0.4);
  --border-radius-sm: 8px;
  --border-radius-md: 16px;
  --border-radius-lg: 24px;

  /* Shadows */
  --shadow-card: 0 4px 24px rgba(0, 0, 0, 0.4);
  --shadow-glow: 0 0 30px rgba(157, 78, 221, 0.3);
}
```

### 6.2 Typography

```css
/* Font Stack */
--font-myanmar: 'Pyidaungsu', 'Noto Sans Myanmar', 'Myanmar Text', sans-serif;
--font-latin: 'Inter', 'Segoe UI', system-ui, sans-serif;

/* Font Sizes */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */

/* Usage */
/* Page title:          --text-3xl, bold */
/* Section heading:     --text-xl, bold */
/* Body text:           --text-base, regular */
/* Score labels:        --text-sm, medium */
/* Lucky info labels:   --text-xs, uppercase tracking */
```

**Font Loading (Google Fonts + Local Fallback):**

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar:wght@400;700&display=swap" rel="stylesheet">
```

### 6.3 Responsive Breakpoints

```css
/* Mobile First */
/* Default styles: 320px+ (Mobile) */

/* Tablet */
@media (min-width: 640px) {
  /* Score grid: 3 columns → 5 columns */
  /* Lucky grid: 2 columns */
}

/* Desktop */
@media (min-width: 1024px) {
  /* Max width container: 720px centered */
  /* Larger card display */
}

/* Large Desktop */
@media (min-width: 1440px) {
  /* Max width container: 800px */
}

/* Container */
.container {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 0 16px;  /* Mobile padding */
}

@media (min-width: 640px) {
  .container {
    padding: 0 24px;
  }
}
```

### 6.4 Result Page Section Layout (Section Order)

```
┌─────────────────────────────────┐
│  🔮 ZawJiMystic                 │  ← fixed top nav/header
├─────────────────────────────────┤
│  မင်္ဂလာပါ မောင်ဇော်ဂျီ       │  ← 1. Header (name greeting)
│  ၂၀၂၅ ခုနှစ် ဇူလိုင်လ ၁၄ ရက်  │
├─────────────────────────────────┤
│  ❤️ Love    ⭐⭐⭐⭐☆            │  ← 2. Score Section
│  💼 Career  ⭐⭐⭐☆☆            │     (5 rows, star ratings)
│  💰 Money   ⭐⭐⭐⭐☆            │
│  💚 Health  ⭐⭐⭐⭐⭐            │
│  🍀 Luck    ⭐⭐⭐☆☆            │
├─────────────────────────────────┤
│  🔢 ကံကိန်း: 7                 │  ← 3. Lucky Section
│  🎨 ကံရောင်: ခရမ်း             │     (4-box grid)
│  ⏰ ကံချိန်: ၁၀နာရီ-၁၁နာရီ   │
│  🧭 မျက်နှာမူ: အနောက်တောင်    │
├─────────────────────────────────┤
│  🃏 ဒီနေ့ Tarot ကတ်            │  ← 4. Tarot Section
│  ┌──────────┐                   │
│  │ [Card]   │  The Fool         │
│  │  Art     │  ဖူးလ် ကတ်       │
│  └──────────┘                   │
│  ❤️ Love:    ...                │
│  💼 Career:  ...                │
│  💰 Money:   ...                │
│  💚 Health:  ...                │
│  📝 Advice:  ...                │
├─────────────────────────────────┤
│  🔢 Numerology                  │  ← 5. Numerology Section
│  Life Path: 3                   │
│  Today:     7                   │
│  Personal:  1                   │
├─────────────────────────────────┤
│  ✍️ Name Numerology             │  ← 6. Name Numerology (conditional)
│  Expression: 5                  │     Only if English name entered
│  Soul Urge:  2                  │
│  Personality: 3                 │
│  Name Number: 8                 │
├─────────────────────────────────┤
│  🌏 Myanmar Astrology           │  ← 7. Astrology Section
│  နေ့နံ: အင်္ဂါ                 │
│  မဟာဘုတ်: မနောဓာတ်             │
│  ဂြိုဟ်: အင်္ဂါ               │
│  မျက်နှာမူ: အနောက်တောင်       │
├─────────────────────────────────┤
│  📖 ဒီနေ့ ဖတ်ချက်              │  ← 8. Reading Paragraph
│  ယနေ့ အင်္ဂါနေ့တွင် ...        │
├─────────────────────────────────┤
│  ✅ ဒီနေ့ လုပ်ဆောင်ချက်        │  ← 9. Today's Advice (checklist)
│  ☑ ကိုယ်တိုင်ဦးဆောင်ပါ         │
│  ☑ အသစ်ကို ရဲရင့်စွာ ...        │
│  ☑ ကြိုးစားမှုသည် ...           │
├─────────────────────────────────┤
│  💬 "ယုံကြည်ချက်ဖြင့် ..."      │  ← 10. Quote
│     — မြန်မာ ရိုးစကား          │
├─────────────────────────────────┤
│  📤 Share                       │  ← 11. Share Buttons
│  [Facebook] [Telegram] [Copy]   │
└─────────────────────────────────┘
```

### 6.5 Component Visual Specs

**Card (Tarot):**
- Background: `var(--bg-card)` with `border: 1px solid var(--border-color)`
- Tarot art placeholder: 120×180px gradient box with card name centered
- Border radius: `var(--border-radius-md)`
- Box shadow: `var(--shadow-glow)` on hover

**Score Stars:**
- Filled: ⭐ `color: var(--star-filled)`
- Empty: ☆ `color: var(--star-empty)`
- Category icon + label + stars on single row
- Font: `--text-sm`

**Lucky Grid:**
- 2×2 grid on mobile, 4×1 on tablet+
- Each cell: icon + label + value, `--bg-card` background
- Border: `1px solid var(--border-color)`

**Loading Overlay:**
- Full viewport, `var(--bg-overlay)` background
- Centered 🔮 spinner animation (CSS keyframe rotate)
- "တွက်ချက်နေသည်..." Myanmar text

**Share Buttons:**
- Facebook: `#1877f2` blue
- Telegram: `#26a5e4` cyan
- Copy Link: `var(--color-primary)` purple
- All: `border-radius: var(--border-radius-sm)`, padding `10px 20px`

---

## 7. Component Interfaces (Component Interface များ)

### 7.1 Engine Module Interfaces

#### `engine/numerology.js`

```javascript
/**
 * ဂဏန်းများကို Single Digit သို့ Recursively လျှော့ပေးသည်
 * Master Numbers (11, 22, 33) ကို မလျှော့ပေ
 * @param {number} n - Input number
 * @returns {number} - Reduced number (1-9, 11, 22, or 33)
 */
export function reduceToSingleDigit(n) {}

/**
 * မွေးသက္ကရာဇ်မှ Life Path Number တွက်ချက်သည်
 * @param {number} day   - Day (1-31)
 * @param {number} month - Month (1-12)
 * @param {number} year  - Year (e.g., 1998)
 * @returns {number} - Life Path Number (1-9, 11, 22, or 33)
 */
export function getLifePathNumber(day, month, year) {}

/**
 * ဒီနေ့ Date မှ Today's Number တွက်ချက်သည်
 * @returns {number} - Today's Number (1-9, 11, 22, or 33)
 */
export function getTodayNumber() {}

/**
 * Life Path + Today Number မှ Personal Day တွက်ချက်သည်
 * @param {number} lifePath   - Life Path Number
 * @param {number} todayNum   - Today's Number
 * @returns {number} - Personal Day number
 */
export function getPersonalDay(lifePath, todayNum) {}
```

#### `engine/nameNumerology.js`

```javascript
/**
 * Pythagorean Chart ဖြင့် Letter ၏ ကိန်းဂဏန်း ရယူသည်
 * Case-insensitive. Non-alpha → 0
 * @param {string} char - Single character
 * @returns {number} - Value (1-9) or 0
 */
export function getLetterValue(char) {}

/**
 * Full Name ၏ Expression Number တွက်ချက်သည်
 * @param {string} fullName - Full English name
 * @returns {number} - Expression number (1-9, 11, 22, or 33)
 */
export function getExpressionNumber(fullName) {}

/**
 * Full Name ၏ Vowel များမှ Soul Urge Number တွက်ချက်သည်
 * @param {string} fullName - Full English name
 * @returns {number} - Soul Urge number
 */
export function getSoulUrgeNumber(fullName) {}

/**
 * Full Name ၏ Consonant များမှ Personality Number တွက်ချက်သည်
 * @param {string} fullName - Full English name
 * @returns {number} - Personality number
 */
export function getPersonalityNumber(fullName) {}

/**
 * First Name ၏ Name Number တွက်ချက်သည်
 * @param {string} fullName - Full English name (first word used)
 * @returns {number} - Name number
 */
export function getNameNumber(fullName) {}

/**
 * English Name ၏ Numbers အားလုံး တစ်ကြိမ်တည်း တွက်ချက်သည်
 * @param {string} fullName - Full English name
 * @returns {{ expression: number, soulUrge: number, personality: number, nameNumber: number }}
 */
export function calculateNameNumerology(fullName) {}
```

#### `engine/tarot.js`

```javascript
/**
 * @typedef {Object} TarotCard
 * @property {number} id
 * @property {string} name
 * @property {string} name_mm
 * @property {string} arcana - 'major' | 'minor'
 * @property {number} number
 * @property {string} meaning
 * @property {string} love
 * @property {string} career
 * @property {string} money
 * @property {string} health
 * @property {string} advice
 */

/**
 * tarot.json မှ Card data load လုပ်သည်
 * @returns {Promise<TarotCard[]>} - Array of 78 cards
 */
export async function loadTarotData() {}

/**
 * Card array မှ Random card တစ်ချပ် ဆွဲသည် (crypto-safe)
 * @param {TarotCard[]} cards - Loaded card array
 * @returns {TarotCard} - Selected card
 */
export function drawCard(cards) {}
```

#### `engine/astrology.js`

```javascript
/**
 * @typedef {Object} AstrologyResult
 * @property {number} weekdayIndex  - 0-6
 * @property {string} weekday       - Myanmar day name
 * @property {string} planet        - Myanmar planet name
 * @property {string} planet_en
 * @property {string} mahabote      - Myanmar Mahabote name
 * @property {string} direction     - Lucky direction (Myanmar)
 * @property {string} luckyColor    - Lucky color (Myanmar)
 * @property {string} luckyColorHex - Hex color code
 * @property {number} luckyNumber
 * @property {string} luckyTime     - Lucky time range (Myanmar)
 * @property {string} symbol        - Emoji
 */

/**
 * မွေးသက္ကရာဇ်မှ Weekday index တွက်သည် (UTC-safe)
 * @param {number} day   - Birth day
 * @param {number} month - Birth month
 * @param {number} year  - Birth year
 * @returns {number} - Weekday index (0=Sunday)
 */
export function getBirthdayWeekday(day, month, year) {}

/**
 * Weekday index မှ Astrology data ရယူသည်
 * @param {number} weekdayIndex - 0-6
 * @returns {Promise<AstrologyResult>}
 */
export async function getAstrologyData(weekdayIndex) {}
```

#### `engine/score.js`

```javascript
/**
 * @typedef {Object} ScoreResult
 * @property {number} love      - 1-5
 * @property {number} career    - 1-5
 * @property {number} money     - 1-5
 * @property {number} health    - 1-5
 * @property {number} luck      - 1-5
 */

/**
 * Engine outputs အားလုံးမှ Category scores တွက်ချက်သည်
 * @param {number} lifePath        - Life Path number
 * @param {number} todayNumber     - Today's number
 * @param {TarotCard} tarotCard    - Drawn tarot card
 * @param {string} mahabote        - Mahabote name
 * @returns {Promise<ScoreResult>}
 */
export async function calculateScores(lifePath, todayNumber, tarotCard, mahabote) {}
```

#### `engine/reading.js`

```javascript
/**
 * @typedef {Object} EngineOutputs
 * @property {number} lifePath
 * @property {number} todayNumber
 * @property {number} personalDay
 * @property {TarotCard} tarotCard
 * @property {AstrologyResult} astrologyData
 * @property {number|null} expressionNumber  - null if no English name
 * @property {number|null} soulUrgeNumber
 * @property {number|null} personalityNumber
 * @property {number|null} nameNumber
 */

/**
 * @typedef {Object} ReadingResult
 * @property {string}   paragraph  - Full reading paragraph (Myanmar)
 * @property {string[]} advice     - Array of 3 advice items
 * @property {Object}   quote      - { text, author }
 */

/**
 * Engine outputs ပေါင်းစပ်၍ Reading paragraph ထုတ်ပေးသည်
 * @param {EngineOutputs} engineOutputs
 * @returns {Promise<ReadingResult>}
 */
export async function generateReading(engineOutputs) {}

/**
 * Life Path + Weekday မှ Deterministic advice ရယူသည်
 * @param {number} lifePath     - Life Path number
 * @param {number} weekdayIndex - 0-6
 * @returns {Promise<string[]>} - Array of 3 advice strings
 */
export async function getAdvice(lifePath, weekdayIndex) {}

/**
 * Life Path + Weekday မှ Deterministic quote ရယူသည်
 * @param {number} lifePath     - Life Path number
 * @param {number} weekdayIndex - 0-6
 * @returns {Promise<{text: string, author: string}>}
 */
export async function getQuote(lifePath, weekdayIndex) {}
```

### 7.2 Component Interfaces

#### `components/Form.js`

```javascript
/**
 * Input Form ကို Initialize လုပ်ပြီး Event Listener တပ်သည်
 * @param {HTMLFormElement} formEl - Form DOM element
 * @param {Function} onSubmit     - Callback(userData) when valid submit
 */
export function initForm(formEl, onSubmit) {}

/**
 * Form data ကို Validate လုပ်သည်
 * @param {Object} data - Raw form data
 * @returns {{ valid: boolean, errors: { myanmarName?: string, day?: string, month?: string, year?: string, date?: string } }}
 */
export function validateForm(data) {}
```

#### `components/Score.js`

```javascript
/**
 * Score section HTML ထုတ်ပေးသည်
 * @param {ScoreResult} scores
 * @returns {HTMLElement}
 */
export function renderScoreSection(scores) {}

/**
 * Stars HTML string ထုတ်ပေးသည်
 * @param {number} count - 1-5
 * @returns {string} - "⭐⭐⭐☆☆"
 */
export function renderStars(count) {}
```

#### `components/Card.js`

```javascript
/**
 * Tarot card display element ထုတ်ပေးသည်
 * @param {TarotCard} card
 * @returns {HTMLElement}
 */
export function renderCard(card) {}
```

#### `components/Tarot.js`

```javascript
/**
 * Full Tarot section (card + all fields) ထုတ်ပေးသည်
 * @param {TarotCard} card
 * @returns {HTMLElement}
 */
export function renderTarotSection(card) {}
```

#### `components/Lucky.js`

```javascript
/**
 * Lucky info grid ထုတ်ပေးသည်
 * @param {{ number: number, color: string, colorHex: string, time: string, direction: string }} luckyData
 * @returns {HTMLElement}
 */
export function renderLuckySection(luckyData) {}
```

---

## 8. Error Handling (Error ကိုင်တွယ်မှု)

### 8.1 Input Validation Errors

Form submit လုပ်သောအခါ Field-level error message ပြသရမည်။

| Error Condition | Error Message (Myanmar) | Field |
|---|---|---|
| Myanmar Name empty | "အမည် ထည့်သွင်းပါ" | Myanmar Name field below |
| Day < 1 or > 31 | "မွေးနေ့ မှားနေသည်" | Day field below |
| Month < 1 or > 12 | "မွေးလ မှားနေသည်" | Month field below |
| Year < 1900 or > currentYear | "မွေးနှစ် မှားနေသည်" | Year field below |
| Invalid date combo (e.g. Feb 30) | "ဤ မွေးနေ့ မရှိပါ" | General form error |

```javascript
// Validation implementation pattern
function validateDate(day, month, year) {
  const d = new Date(`${year}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}T00:00:00Z`);
  if (isNaN(d.getTime())) return { valid: false, error: "ဤ မွေးနေ့ မရှိပါ" };
  if (d.getUTCDate() !== day) return { valid: false, error: "ဤ မွေးနေ့ မရှိပါ" };
  return { valid: true };
}
```

**Error Display Pattern:**

```html
<div class="form-field">
  <label>မွေးနေ့</label>
  <input id="day" type="number" min="1" max="31">
  <span class="error-msg" id="day-error" aria-live="polite"></span>
</div>
```

```javascript
// Show error
document.getElementById('day-error').textContent = 'မွေးနေ့ မှားနေသည်';
document.getElementById('day').classList.add('error');

// Clear error
document.getElementById('day-error').textContent = '';
document.getElementById('day').classList.remove('error');
```

### 8.2 Data File Load Errors

JSON fetch fail ဖြစ်သောအခါ graceful fallback ဖြင့် ကိုင်တွယ်ရမည်။

```javascript
// Pattern: fetch with error handling
async function loadJsonData(path, fallback = null) {
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`Failed to load ${path}:`, error);
    return fallback;
  }
}

// Usage in tarot.js
export async function loadTarotData() {
  const data = await loadJsonData('../data/tarot.json', { cards: [] });
  if (data.cards.length === 0) {
    // Return a safe default card
    return [{ id: 0, name: 'The Star', name_mm: 'ကြယ်', arcana: 'major',
              meaning: 'မျှော်လင့်ချက်နှင့် ကံကောင်းခြင်း',
              love: 'ကောင်း', career: 'ကောင်း', money: 'ကောင်း',
              health: 'ကောင်း', advice: 'ကြိုးစားဆဲ ဖြစ်ပါ' }];
  }
  return data.cards;
}
```

**Error Recovery Strategy (Priority Order):**
1. **Tarot data fail** → Default single card fallback (The Star)
2. **Astrology data fail** → Default weekday 0 (Sunday) data
3. **Advice data fail** → Hardcoded 3 generic advice strings
4. **Quotes data fail** → Hardcoded default quote
5. **Numerology weights fail** → Equal weights (0.25 each)
6. **Score calculation error** → Default score: all 3 stars

### 8.3 SessionStorage Errors

```javascript
// sessionStorage ကို safely use ရန်
function safeSetStorage(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    // Storage quota exceeded or private browsing
    console.warn('sessionStorage unavailable:', e);
    return false;
  }
}

function safeGetStorage(key) {
  try {
    const item = sessionStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (e) {
    console.warn('sessionStorage read failed:', e);
    return null;
  }
}
```

**Result page sessionStorage miss:**
```javascript
// result.js
const userData = safeGetStorage('userData');
if (!userData) {
  // User ကို Input page သို့ ချက်ချင်း redirect
  window.location.replace('index.html');
  return;
}
```

### 8.4 Share Feature Errors

**Clipboard API unavailable:**
```javascript
async function copyLink() {
  const url = window.location.href;
  try {
    await navigator.clipboard.writeText(url);
    showToast('Link ကော်ပီပြီး ✓');
  } catch (e) {
    // Fallback: prompt dialog
    window.prompt('Link ကို Copy ပါ:', url);
  }
}
```

**Toast Notification (Copy confirmation):**
```javascript
function showToast(message, duration = 2500) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), duration);
}
```

### 8.5 General JavaScript Error Boundary

```javascript
// result.js — top-level error catch
window.addEventListener('error', (e) => {
  console.error('Unhandled error:', e.error);
  document.getElementById('error-banner').textContent =
    'တစ်ခုခု မှားယွင်းနေသည်။ ကျေးဇူးပြု၍ ပြန်ကြိုးစားပါ။';
  document.getElementById('error-banner').style.display = 'block';
});
```

---

## 9. File Structure (ဖိုင် ဖွဲ့စည်းမှု)

### 9.1 Complete Annotated Folder Tree

```
ZawJiMystic/
│
├── index.html                    # Home + Input Page (Landing page)
├── result.html                   # Result Display Page
├── README.md                     # Project documentation
│
├── assets/
│   ├── css/
│   │   ├── main.css              # Global styles, CSS variables, typography
│   │   ├── index.css             # Home/Input page specific styles
│   │   └── result.css            # Result page specific styles
│   │
│   ├── fonts/
│   │   └── Pyidaungsu.ttf        # Myanmar Unicode font (local fallback)
│   │
│   └── images/
│       ├── logo.png              # 🔮 App logo
│       └── tarot/                # Optional: Tarot card art images
│           ├── 00-the-fool.jpg
│           └── ...               # (78 images, named by card id)
│
├── data/
│   ├── tarot.json                # 78 Tarot cards (name, meaning, love, career, money, health, advice)
│   ├── astrology.json            # Weekday → Planet/Mahabote/Direction/Color mapping (7 entries)
│   ├── numerology.json           # Score weighting rules & life path base scores
│   ├── nameNumerology.json       # Pythagorean chart & number meanings
│   ├── colors.json               # Lucky color → hex/meaning mapping
│   ├── advice.json               # life_path × weekday → advice[3] lookup table
│   └── quotes.json               # Daily quote list (text + author)
│
├── engine/
│   ├── numerology.js             # Life Path, Today Number, Personal Day calculation
│   ├── nameNumerology.js         # Pythagorean Expression/Soul Urge/Personality/Name Number
│   ├── tarot.js                  # Load tarot.json + Random card draw
│   ├── astrology.js              # Birthday → Weekday → Planet/Mahabote lookup
│   ├── score.js                  # Weighted score calculation → 1-5 per category
│   └── reading.js                # Combine all outputs → Reading paragraph + Advice + Quote
│
├── components/
│   ├── Form.js                   # Input form with validation (Myanmar name, DOB, gender)
│   ├── Card.js                   # Tarot card visual display element
│   ├── Score.js                  # Star rating row renderer (⭐⭐⭐☆☆)
│   ├── Tarot.js                  # Full tarot section (card + love/career/money/health/advice)
│   └── Lucky.js                  # Lucky info grid (number, color, time, direction)
│
├── pages/
│   ├── index.js                  # Home + Input page logic (form init, validation, loading, navigation)
│   └── result.js                 # Result page logic (session restore, engine pipeline, render)
│
└── .kiro/
    └── specs/
        └── zawji-mystic/
            ├── requirements.md   # Requirements document (Phase 1)
            ├── design.md         # This document
            └── tasks.md          # Implementation task list (to be created)
```

### 9.2 Module Dependency Graph

```
pages/index.js
    └── components/Form.js

pages/result.js
    ├── engine/numerology.js
    ├── engine/nameNumerology.js
    │       └── data/nameNumerology.json
    ├── engine/tarot.js
    │       └── data/tarot.json
    ├── engine/astrology.js
    │       └── data/astrology.json
    ├── engine/score.js
    │       └── data/numerology.json
    ├── engine/reading.js
    │       ├── data/advice.json
    │       └── data/quotes.json
    ├── components/Score.js
    ├── components/Card.js
    ├── components/Tarot.js
    ├── components/Lucky.js
    └── data/colors.json
```

### 9.3 HTML Page Structure

#### `index.html` Structure

```html
<!DOCTYPE html>
<html lang="my">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ZawJiMystic — နေ့စဉ် ဗေဒင်ဖတ်ချက်</title>
  <link rel="stylesheet" href="assets/css/main.css">
  <link rel="stylesheet" href="assets/css/index.css">
  <!-- Myanmar font -->
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>
  <!-- Loading Overlay -->
  <div id="loading-overlay" class="loading-overlay" aria-hidden="true">
    <div class="loading-spinner">🔮</div>
    <p class="loading-text">တွက်ချက်နေသည်...</p>
  </div>

  <!-- Main Content -->
  <main class="container">
    <!-- Hero Section -->
    <section id="hero-section" class="hero">
      <div class="logo">🔮</div>
      <h1 class="app-title">ZawJiMystic Daily</h1>
      <p class="subtitle">ဗေဒင်ဟောရန်</p>
      <div class="feature-icons">
        <div class="feature-icon">🃏 Tarot</div>
        <div class="feature-icon">🔢 Numerology</div>
        <div class="feature-icon">🌏 Myanmar Astrology</div>
      </div>
      <button id="start-btn" class="btn btn-primary">စတင်မည်</button>
    </section>

    <!-- Input Section (hidden initially, shown after Start click) -->
    <section id="input-section" class="input-section" hidden>
      <form id="reading-form" novalidate>
        <!-- form fields injected by Form.js -->
      </form>
    </section>
  </main>

  <script type="module" src="pages/index.js"></script>
</body>
</html>
```

#### `result.html` Structure

```html
<!DOCTYPE html>
<html lang="my">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ZawJiMystic — ဖတ်ချက် ရလဒ်</title>
  <link rel="stylesheet" href="assets/css/main.css">
  <link rel="stylesheet" href="assets/css/result.css">
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>
  <!-- Error Banner (hidden by default) -->
  <div id="error-banner" class="error-banner" hidden role="alert"></div>

  <!-- Top Nav -->
  <nav class="top-nav">
    <a href="index.html" class="nav-back">← ပြန်မည်</a>
    <span class="nav-logo">🔮 ZawJiMystic</span>
  </nav>

  <main class="container" id="result-container">
    <!-- Sections injected by result.js -->
    <section id="section-header"></section>
    <section id="section-scores"></section>
    <section id="section-lucky"></section>
    <section id="section-tarot"></section>
    <section id="section-numerology"></section>
    <section id="section-name-numerology"></section>  <!-- hidden if no English name -->
    <section id="section-astrology"></section>
    <section id="section-reading"></section>
    <section id="section-advice"></section>
    <section id="section-quote"></section>
    <section id="section-share"></section>
  </main>

  <script type="module" src="pages/result.js"></script>
</body>
</html>
```

---

## 10. Implementation Notes (အကောင်အထည်ဖော်မှု မှတ်ချက်များ)

### 10.1 ES6 Module Usage

```javascript
// ES6 modules ကို HTML ထဲတွင် ဤပုံစံဖြင့် load လုပ်ရမည်
<script type="module" src="pages/result.js"></script>

// result.js ထဲတွင် import လုပ်သည်
import { getLifePathNumber, getTodayNumber, getPersonalDay } from '../engine/numerology.js';
import { calculateNameNumerology } from '../engine/nameNumerology.js';
import { loadTarotData, drawCard } from '../engine/tarot.js';
import { getBirthdayWeekday, getAstrologyData } from '../engine/astrology.js';
import { calculateScores } from '../engine/score.js';
import { generateReading } from '../engine/reading.js';
import { renderScoreSection } from '../components/Score.js';
import { renderTarotSection } from '../components/Tarot.js';
import { renderLuckySection } from '../components/Lucky.js';
```

> **⚠️ Local Development Note:** ES6 modules ကို `file://` protocol ဖြင့် Browser တွင် တိုက်ရိုက် ဖွင့်လျှင် CORS error ဖြစ်သည်။ Local server (e.g., `python -m http.server 8080` သို့မဟုတ် VS Code Live Server extension) ဖြင့် run ရမည်။

### 10.2 Parallel Engine Execution

Result page တွင် Engine အားလုံးကို `Promise.all` ဖြင့် Parallel run ရမည်।

```javascript
// result.js — Parallel execution pattern
async function initResultPage(userData) {
  const { day, month, year, englishName } = userData;

  // Parallel data loads
  const [tarotCards, astrologyRaw] = await Promise.all([
    loadTarotData(),
    fetch('../data/astrology.json').then(r => r.json())
  ]);

  // Synchronous calculations
  const lifePath = getLifePathNumber(day, month, year);
  const todayNumber = getTodayNumber();
  const personalDay = getPersonalDay(lifePath, todayNumber);
  const weekdayIndex = getBirthdayWeekday(day, month, year);
  const astrologyData = astrologyRaw.weekdays[weekdayIndex];
  const tarotCard = drawCard(tarotCards);

  // Optional name numerology
  const nameData = englishName ? calculateNameNumerology(englishName) : null;

  // Parallel score + reading
  const [scores, reading] = await Promise.all([
    calculateScores(lifePath, todayNumber, tarotCard, astrologyData.mahabote),
    generateReading({ lifePath, todayNumber, personalDay, tarotCard,
                      astrologyData, expressionNumber: nameData?.expression ?? null,
                      soulUrgeNumber: nameData?.soulUrge ?? null,
                      personalityNumber: nameData?.personality ?? null,
                      nameNumber: nameData?.nameNumber ?? null })
  ]);

  // Render all sections
  renderAllSections({ userData, lifePath, todayNumber, personalDay,
                      tarotCard, astrologyData, nameData, scores, reading });
}
```

### 10.3 Accessibility Considerations

- Myanmar text: `lang="my"` attribute on `<html>`
- Star ratings: `aria-label="Love: 4 မှ 5 ကြယ်"` ဖြင့် Screen reader accessible
- Error messages: `aria-live="polite"` region
- Loading overlay: `aria-hidden="true"` when inactive, `aria-label="တွက်ချက်နေသည်"` when active
- Share buttons: `aria-label` attributes for each button

### 10.4 Share URLs

```javascript
// Share component implementation
const currentUrl = encodeURIComponent(window.location.href);
const shareText = encodeURIComponent(`ZawJiMystic — ဒီနေ့ ကျွန်တော်၏ ဗေဒင်ဖတ်ချက် 🔮`);

const SHARE_URLS = {
  facebook: `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`,
  telegram: `https://t.me/share/url?url=${currentUrl}&text=${shareText}`,
};

function openShare(platform) {
  if (platform === 'copy') {
    copyLink();
    return;
  }
  window.open(SHARE_URLS[platform], '_blank', 'noopener,noreferrer,width=600,height=400');
}
```

---

## 11. Correctness Properties (မှန်ကန်မှု သတ်မှတ်ချက်များ)

### Property 1: Numerology Reduction Correctness
- `reduceToSingleDigit(n)` သည် n > 0 ဖြစ်သော Integer တိုင်းအတွက် 1-9, 11, 22, 33 တစ်ခုပြန်ပေးရမည်
- `reduceToSingleDigit(11) === 11`, `reduceToSingleDigit(22) === 22`, `reduceToSingleDigit(33) === 33`
- `reduceToSingleDigit(123) === 6` (1+2+3=6)

### Property 2: Life Path Digit Decomposition
- DOB ၏ digit တစ်ခုစီ ခွဲ၍ တွက်ချက်ရမည် (e.g., year 1998 → 1+9+9+8, NOT 19+98)
- `getLifePathNumber(14, 7, 1998) === 3`

### Property 3: Master Number Preservation
- `reduceToSingleDigit(29)` → 2+9=11 → **11** (not 2)
- `reduceToSingleDigit(40)` → 4+0=4 → **4** (not Master)

### Property 4: Pythagorean Case-insensitivity
- `getLetterValue('a') === getLetterValue('A') === 1`
- `calculateNameNumerology('JOHN') === calculateNameNumerology('john')`

### Property 5: UTC Weekday Safety
- `getBirthdayWeekday(1, 1, 2000)` ကို timezone မဆိုင်ဘဲ တူညီသော weekday ပြန်ပေးရမည်
- UTC+6 မှာ run လျှင်နှင့် UTC-6 မှာ run လျှင် result တူရမည်

### Property 6: Score Range
- `calculateScores(...)` ၏ output တစ်ခုစီသည် 1 ≤ score ≤ 5 ဖြစ်ရမည်

### Property 7: Tarot Coverage
- `loadTarotData()` → `cards.length === 78`
- Major Arcana count: 22, Minor Arcana count: 56

### Property 8: Advice Determinism
- Same `(lifePath, weekdayIndex)` → Same advice array (Random မဟုတ်ရ)
- `getAdvice(3, 2)` ကို နှစ်ကြိမ် ခေါ်ရင် တူညီသော result ရရမည်

### Property 9: Conditional Name Section
- `englishName === null` → Name Numerology section hidden
- `englishName === ""` → Name Numerology section hidden
- `englishName === "Zaw Gyi"` → Name Numerology section visible

### Property 10: SessionStorage Redirect
- `userData` sessionStorage မရှိဘဲ result.html ဖွင့်ရင် → index.html redirect
