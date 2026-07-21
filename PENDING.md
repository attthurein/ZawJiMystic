# Pending / ဆက်လက်လုပ်ဆောင်ရန်ကျန်ရှိသည်များ

Phase 1 MVP (`.kiro/specs/zawji-mystic/tasks.md`) + High/Medium Priority report enhancement — **အားလုံးပြီးစီးပါပြီ**။ အောက်ပါစာရင်းသည် ကျန်ရှိနေသေးသော Low Priority feature များနှင့် Future Phase scope ဖြစ်သည်။

## Low Priority (Report Structure အကြံပြုချက်မှ ကျန်ရှိသေးသည်)

- [ ] **Compatibility** — Best Match / Challenging Match / Lucky Zodiac / Lucky Weekday
- [ ] **Premium Features** (subscription-gated):
  - Weekly / Monthly / Yearly Fortune
  - Love Compatibility, Marriage Timing
  - Career Timing, Business Forecast, Investment Timing
  - Travel Forecast, Health Forecast
  - Lucky Dates / Months (extended beyond daily)
  - Tarot 3-Card Spread
  - Palm Reading, Face Reading, Dream Interpretation

> **မှတ်ချက်**: ဤ feature များသည် User account/history (Weekly-Monthly persistence) သို့မဟုတ် Payment gating လိုအပ်နိုင်သဖြင့် "Login မလို/Database မလို" ဟု သတ်မှတ်ထားသော Phase 1 architecture နှင့် scope ကွာဟနေသည်။ Implement လုပ်လိုပါက Login + Database layer အသစ် ဒီဇိုင်းဆွဲရန် လိုအပ်မည်။

## Cloudflare Backend + Feedback Auto-Train (စဉ်းစားရန်)

လက်ရှိ Cloudflare Pages တွင် static site အဖြစ်ရှိနေပြီး အောက်ပါတို့ကို Cloudflare ecosystem ဖြင့် backend ထည့်၍ feedback auto-train လုပ်နိုင်ရန်:

- [ ] **Cloudflare D1 (SQLite Database)** — `feedbacks` table (lifePath, category, rating, tarot_card, prediction_version, date) + `predictions` table (lifePath, category, text, score, version)
- [ ] **Pages Functions** — API endpoints:
  - `POST /api/feedback` — User က 👍/👎 နှိပ်တိုင်း D1 သို့သိမ်း
  - `GET /api/predict?lifePath=N` — Score အမြင့်ဆုံး (👍 အများဆုံး) prediction ကိုပြန်
  - `GET /api/stats` — Admin dashboard အတွက် aggregate data
- [ ] **Prediction.js ပြင်ဆင်** — Card တစ်ခုချင်းစီမှာ 👍/👎 button ထည့် + fetch POST /api/feedback
- [ ] **result.js ပြင်ဆင်** — Static `predictions.json` → Dynamic `GET /api/predict` သို့ပြောင်း
- [ ] **Cron Trigger (အပတ်စဉ်)** — D1 feedbacks scan, Life Path × Category × Version → 👍/👎 ratio တွက်, predictions.score update (auto-train)
- [ ] **Admin Dashboard (optional)** — Simple HTML page for viewing feedback stats

> **အကျိုး**: သုံးစွဲသူ feedback ပေါ်မူတည်၍ ဘယ် prediction text က အကောင်းဆုံးလဲဆိုတာ auto-select လုပ်နိုင်မည်။ Cloudflare free tier (D1 5GB, 10M reads/mo) ဖြင့် အဆင်ပြေနိုင်သည်။ သို့သော် Phase 1 "no backend" core decision ကို ပြောင်းရမည့် architecture-level scope ဖြစ်သည်။

## Backend-dependent Analytics (Full spec — user မှ 2026-07-15 တင်ပြခဲ့သော Analytics Spec)

`assets/js/analytics.js` (GA4) ဖြင့် static-friendly subset (screen_view, daily_reading_generate, reading_complete, feature_view, reading_share) ကို implement ပြီးပါပြီ။ အောက်ပါ item များကတော့ **user_id persistence + database + backend API** မရှိဘဲ တွက်ချက်လို့မရသဖြင့် ကျန်ရှိနေသည်:

- [ ] User Registration / Demographics (age group, country, device — login system လို)
- [ ] DAU / WAU / MAU, Stickiness, New vs Returning Users
- [ ] Retention (Day 1/3/7/14/30), Reading Streak, Engagement cohort
- [ ] Session Analytics (session duration, pages per session — session persistence လို)
- [ ] Search Analytics (App ထဲမှာ Search feature ကိုယ်တိုင် မရှိသေး)
- [ ] AI Chat Analytics (AI Chat feature ကိုယ်တိုင် Phase 1 မှာ မရှိသေး)
- [ ] Feedback Analytics (😊/😐/☹ rating — UI + persistence layer အသစ်လို)
- [ ] Notification Analytics (Push notification feature မရှိသေး)
- [ ] Admin Dashboard (Total Users, Top Searches, Top Tarot Cards စသည့် widget 20+ ခု — backend + dashboard frontend အသစ်)
- [ ] `analytics_events`, `analytics_sessions`, `analytics_searches`, `analytics_feedback`, `analytics_ai_questions`, `analytics_daily_summary`, `analytics_feature_usage`, `analytics_reading_history` — database table 8 ခု

> **လိုအပ်မည့် architecture**: API server (event ingestion endpoint) + Database (Postgres/MySQL) + User/device identity system (login သို့မဟုတ် anonymous device_id) + Scheduled aggregation job + Admin dashboard frontend။ ဒါက Phase 1 "no login/no DB" core decision ကို ပြောင်းရမည့် architecture-level scope ဖြစ်သည်။

## myplan.txt "Future Phase" စာရင်းမှ ကျန်ရှိသေးသည်များ

- [ ] Login
- [ ] Save History
- [ ] Weekly Reading
- [ ] Monthly Reading
- [ ] AI Chat
- [ ] Premium
- [ ] Notification
- [ ] PDF Report

## Report Structure အကြံပြုချက်မှ မလုပ်ရသေးသော Category List (User မှ 2026-07-15 တွင် တင်ပြခဲ့သော extended category)

အောက်ပါ category ကြီးများသည် Full life-reading style app (paid astrology apps) scope ဖြစ်ပြီး Phase 1 daily-reading MVP scope အပြင်ဘက်ရောက်နေသည် — implement လုပ်ရန်ဆုံးဖြတ်ပါက data schema + engine algorithm အသစ်များ ဒီဇိုင်းဆွဲရန် လိုအပ်မည်:

- ကိုယ်ရည်ကိုယ်သွေး (Personality) — အားသာချက်/အားနည်းချက်/စိတ်နေစိတ်ထား/ဆုံးဖြတ်ချက်ချပုံ
- ကံကြမ္မာအခြေအနေ (Overall Fortune) — ရှေ့လများ/နှစ်များအတွင်းအပြောင်းအလဲ၊ သတိထားရမည့်ကာလ
- စီးပွားရေး (Business) — ကိုယ်ပိုင်လုပ်ငန်း၊ ရင်းနှီးမြှုပ်နှံမှု၊ မိတ်ဖက်လုပ်ငန်း
- အိမ်ထောင်ရေး (Marriage) — အိမ်ထောင်ကျချိန်၊ သားသမီးကံ
- မိသားစု (Family) — မိဘ/ညီအစ်ကိုမောင်နှမ/ဆွေမျိုးဆက်ဆံရေး
- ပညာရေး (Education) — စာမေးပွဲ/နိုင်ငံခြားပညာရေး/သင်တန်း
- ခရီးသွားခြင်း (Travel) / နိုင်ငံခြားကံ (Foreign Luck) — PR/Visa
- ပိုင်ဆိုင်မှု (Property) — အိမ်/မြေ/ကား/အမွေ
- ဥပဒေရေးရာ (Legal Matters)
- မိတ်ဆွေ/လုပ်ဖော်ကိုင်ဖက် — ယုံကြည်ရသူ/သတိထားရသူ
- အခွင့်အရေးများ (Opportunities) — အန္တရာယ်ရှိနိုင်သောကာလ
- Usage FAQ quick-answers (မေးခွန်း ၁၀ ခု — "အလုပ်ပြောင်းသင့်လား", "ဒီနှစ်စီးပွားရေးကောင်းမလား" စသည်)

## မှတ်ချက်

- Phase 1 core engine + High/Medium Priority report structure ကို production-ready အဖြစ် သတ်မှတ်ထားပါသည်။
- ဤစာရင်းရှိ item များသည် scope ချဲ့ထွင်မှု (feature expansion) ဖြစ်ပြီး bug/defect မဟုတ်ပါ။
