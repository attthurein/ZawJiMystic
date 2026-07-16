# ZawJiMystic

နေ့စဉ် ဗေဒင်ဖတ်ချက် (Daily Fortune Reading) — Numerology + Tarot + Myanmar Astrology ပေါင်းစပ်ထားသော static web app။ Login/Database မလို၊ User က အမည်နှင့် မွေးနေ့ထည့်ရုံနဲ့ နေ့စဉ်ဟောကိန်း ချက်ချင်းရရှိသည်။

## Run လုပ်နည်း

Build step မလိုပါ — static file များဖြစ်၍ local server တစ်ခုနှင့် serve ရုံလုံလောက်သည်။

```bash
python -m http.server 8080
# ဒါမှမဟုတ် VSCode Live Server extension
```

ပြီးရင် `http://localhost:8080/index.html` ကို browser ဖြင့် ဖွင့်ပါ။

## Folder Structure

```
data/       — JSON data (tarot, numerology, astrology, advice, quotes, predictions, activities, themes...)
engine/     — တွက်ချက်မှု logic (numerology, nameNumerology, tarot, astrology, score, reading)
components/ — UI render function များ
pages/      — index.js (Home/Input), result.js (Result page orchestration)
assets/     — CSS, images (logo, tarot card art)
.kiro/specs — original requirements.md / design.md / tasks.md (spec-driven development source)
```

## ပြီးစီးပြီးသော Feature များ

### Core MVP (Phase 1 — `.kiro/specs/zawji-mystic/tasks.md` Task 1–14 အားလုံး ပြီးစီး)

- **Input Form** — Myanmar Name (required), English Name (optional), DOB (DD/MM/YYYY), Gender (optional) + full validation (empty name, invalid date range, Feb 30 စသည့် invalid date combo)
- **Numerology Engine** — Life Path, Today's Number, Personal Day (Master Numbers 11/22/33 ထိန်းသိမ်းသော digit-reduction)
- **Name Numerology Engine** — Pythagorean chart, Expression / Soul Urge / Personality / Name Number
- **Tarot Engine** — 78 ကတ်စလုံး (Major + Minor Arcana), `crypto.getRandomValues()` random draw
- **Myanmar Astrology Engine** — UTC-safe weekday calculation, Planet / Mahabote / Direction lookup
- **Score Engine** — Love / Career / Money / Health / Luck 1–5 star score
- **Reading Generator** — Life Path + Tarot + Astrology ပေါင်းစပ် Myanmar ဟောကိန်းစာပိုဒ်၊ deterministic advice + quote
- **Result Page** — Share (Facebook, Telegram, Copy Link + toast), responsive (320px–1440px), sessionStorage-based navigation (direct access → index.html redirect)

### Enhanced Report (High + Medium Priority — ဆက်လက်ထည့်သွင်းခဲ့သည်များ)

**High Priority — ✅ ပြီးစီး**
1. **Overall Summary Card** — Score 5 ခု ပေါင်းစပ် Overall Score (0–100), Theme, Mood, Energy Level (`data/themes.json`, `engine/score.js#calculateOverallScore`, `components/Summary.js`)
2. **Category-based Predictions** — Love/Career/Money/Health တစ်ခုစီအလိုက် သီးခြားဟောကိန်း (`data/predictions.json`, `engine/reading.js#getCategoryPredictions`, `components/Prediction.js`)
3. **Good For Today / Things to Avoid** — Personal Day အလိုက် အကြံပြု/ရှောင်ကြဉ်စရာ list (`data/activities.json`, `engine/reading.js#getActivities`, `components/Activities.js`)
4. **Better Tarot Layout** — ကတ်ပုံအကြီးဆွဲ + Arcana badge + category field-card grid + advice highlight box

**Medium Priority — ✅ ပြီးစီး**
1. **Lucky Element / Flower / Gemstone** — `data/astrology.json` weekday 7 ခုစလုံးတွင် ထည့်သွင်း
2. **Energy Meter** — Score 5 ခု visual progress bar (`components/Energy.js`)
3. **Daily Timeline** — Morning/Afternoon/Evening/Night 4 အချိန်ပိုင်း star rating (`engine/score.js#calculateTimeline`, `components/Timeline.js`)

### Result Page UX ပြင်ဆင်ချက်

- ဟောကိန်းစာပိုဒ် (Reading) + Predictions + Advice + Quote ကို ထိပ်ဆုံး ချက်ချင်းမြင်ရအောင် ပြင်ဆင်
- Score/Lucky/Tarot/Numerology/Astrology စသော detail sections များကို `<details>` collapsible "အသေးစိတ်ဟောကိန်း အချက်အလက်များ" အောက်တွင် စုစည်း

## Verify လုပ်ခဲ့ပုံ

- Data schema completeness (Life Path 12 ခု, Weekday 7 ခု, Tarot 78 ကတ် — missing field မရှိကြောင်း script ဖြင့် စစ်ဆေးပြီး)
- Engine logic unit test (Life Path calculation, Master Number preservation, Overall Score/Timeline range 1–5)
- Browser-context HTTP fetch simulation (data files အားလုံး correct resolve ဖြစ်ကြောင်း)
- Playwright headless browser ဖြင့် end-to-end flow (Home → Input → Result) + console error 0 ကြောင်း confirm
- Screenshot ဖြင့် visual regression check (Section အားလုံး render ဖြစ်ကြောင်း)

## Analytics (GA4)

Backend/DB မလိုဘဲ static architecture ထဲမှာသာ ရနိုင်တဲ့ event tracking subset ကို ထည့်သွင်းထားသည် (`assets/js/analytics.js`)။

**Setup**: ✅ Configure ပြီးသား — `assets/js/analytics.js` ထဲ `GA_MEASUREMENT_ID` ဖြင့် live tracking အလုပ်လုပ်နေပါပြီ။ Playwright ဖြင့် live verify လုပ်ပြီး `google-analytics.com/g/collect` ကို event ရောက်ရှိကြောင်း confirm ထားပါသည်။

**GA4 Property Details** (analytics.google.com → Admin တွင် ပြန်ရှာချင်ရင်):

| Field | Value |
|---|---|
| Account name | ZawJiMystic |
| Account ID | 401229605 |
| Property name | ZawJiMystic |
| Property ID | 545670316 |
| Stream name | ZawJiMystic |
| Stream URL | https://www.mystic.zawji.net |
| Stream ID | 15261187223 |
| **Measurement ID** | **`G-4W63LF29CR`** |

Realtime traffic ကြည့်ချင်ရင် GA4 → Reports → Realtime တွင် ကြည့်နိုင်သည်။

**Track ထားသော Event များ** (PII — name/DOB/gender — လုံးဝမပါ):
- `screen_view` — home / input_form / result
- `daily_reading_generate` — form submit (metadata: `has_english_name`, `has_gender` boolean only)
- `reading_complete` — result page render ပြီးစီးချိန် (metadata: `life_path`, `weekday`, `tarot_card`, `tarot_arcana`, `overall_score`)
- `feature_view` — breakdown details section ဖွင့်ကြည့်ချိန်
- `reading_share` — Facebook / Telegram / Copy Link method

**Backend လိုအပ်၍ Phase 1 architecture နှင့် scope မကိုက်သေးသော analytics** (User accounts, DAU/MAU/Retention, AI Chat analytics, Admin Dashboard) ကို [`PENDING.md`](PENDING.md) တွင် မှတ်တမ်းတင်ထားသည်။

## ဆက်လက်လုပ်ဆောင်ရန် ကျန်ရှိသည်များ

[`PENDING.md`](PENDING.md) ကို ကြည့်ပါ။
