# ZawJiMystic

ZawJiMystic သည် နေ့စဉ် ကံဇာတာ/ဗေဒင်ဟောချက်ကို **Numerology + Tarot + Myanmar Astrology** ပေါင်းစပ်တွက်ချက်ပေးသော static web app ဖြစ်သည်။ Login, backend server, database မလိုအပ်ဘဲ browser ပေါ်တွင်သာ အလုပ်လုပ်သည်။

## Current Status

- **Architecture**: Static HTML/CSS/JavaScript app (vanilla JS ES modules, no build step)
- **Pages**: `index.html`, `result.html`, `privacy.html`, `terms.html`
- **Data Source**: 23 local JSON files under `data/`
- **Storage**: `sessionStorage` for normal flow, encoded URL parameter for share links
- **Analytics**: Client-side GA4 event tracking only, no PII in custom events
- **SEO/Legal**: `robots.txt`, `sitemap.xml`, Privacy Policy, Terms and Conditions included
- **Tests**: 94 tests (Vitest) covering numerology, name numerology, tarot, astrology, score, Chinese zodiac, form validation, and utilities

## Run လုပ်နည်း

Build step မလိုပါ။ ES module import များနှင့် `fetch()` ဖြင့် JSON data ဖတ်သောကြောင့် local server တစ်ခုဖြင့် serve လုပ်ရန်လိုသည်။

```bash
python -m http.server 8080
```

ပြီးလျှင် browser တွင် ဖွင့်ပါ။

```text
http://localhost:8080/index.html
```

VS Code Live Server extension သုံး၍လည်း run လုပ်နိုင်သည်။

## User Flow

1. `index.html` တွင် user က အမည်၊ မွေးသက္ကရာဇ်၊ optional English name နှင့် gender ထည့်သည်။
2. `components/Form.js` က Myanmar/English digit များကို normalize လုပ်ပြီး date validation စစ်သည်။
3. Valid ဖြစ်ပါက `pages/index.js` က data ကို `sessionStorage` ထဲသိမ်းပြီး `result.html` သို့ပို့သည်။
4. `pages/result.js` က Numerology, Tarot, Myanmar Astrology, Western Astrology, Chinese Zodiac, Score, Reading engine များကို ချိတ်ဆက်တွက်ချက်သည်။
5. Result page တွင် summary, category predictions, advice, quote, lucky items, tarot, numerology, name numerology, astrology, western astrology, Chinese zodiac, energy, timeline **+ personality, fortune, business, marriage, family, education, travel, property, legal, friends, opportunities, FAQ** sections များ render လုပ်သည်။
6. Share link သုံးပါက user data ကို URL-safe encoded parameter အဖြစ်ထည့်ပြီး recipient ဘက်တွင် result ပြန်ဖော်ပြနိုင်သည်။

## Folder Structure

```text
assets/
  css/       Main, index, result, legal page styles
  images/    Logo, tarot card art, gemstone images
  js/        GA4 analytics helper
components/  22 UI render modules (Score, Lucky, Tarot, Summary, Prediction,
             Activities, Energy, Timeline, Personality, Fortune, Business,
             Marriage, Family, Education, Travel, Property, Legal, Friends,
             Opportunities, Faq, Card, Form)
data/        23 JSON files (tarot, numerology, name numerology, astrology,
             advice, quotes, predictions, activities, themes, pd_modifiers,
             +12 detailed reading files: personality, fortune, business, etc.)
engine/      Numerology, name numerology, tarot draw, astrology, score,
             reading, detailed reading, western astrology, Chinese zodiac,
             shared utils with fetch cache
pages/       Page-level orchestration for index and result pages
__tests__/   8 test files (94 tests)
index.html   Home and input form
result.html  Reading result page
privacy.html Privacy Policy
terms.html   Terms and Conditions
robots.txt   Search crawler rules
sitemap.xml  Sitemap for public index page
```

## Core Features

- **Input Form**: Myanmar name required, English name optional, DOB required, gender optional
- **Digit Support**: Myanmar digits `၀-၉` and English digits `0-9`
- **Validation**: Empty name, invalid day/month/year, impossible dates such as February 30
- **Numerology**: Life Path, Today Number, Personal Day, Master Numbers `11`, `22`, `33`
- **Name Numerology**: Expression, Soul Urge, Personality, Name Number from optional English name
- **Tarot**: 78-card deterministic daily draw based on life path and current date
- **Myanmar Astrology**: Birthday weekday, planet, Mahabote, direction, lucky color/number/time, element, flower, gemstone
- **Scores**: Love, Career, Money, Health, Luck star scores and overall score
- **Daily Report**: Summary, combined reading, category predictions, good/avoid lists, advice, quote, timeline, energy meter
- **Detailed Reading (12 sections)**: Personality, Fortune, Business, Marriage, Family, Education, Travel/Foreign Luck, Property, Legal, Friends/Coworkers, Opportunities/Risks, FAQ (10 questions) — all keyed by Life Path Number with daily modifiers from Personal Day
- **Western Astrology**: Sun/Moon/Rising signs, natal planets, aspects, transits, houses (via astronomy-engine CDN)
- **Chinese Zodiac**: Animal, Wu Xing element, Heavenly Stem, Earthly Branch
- **Sharing**: Facebook, Telegram, copy link with encoded result data
- **Responsive UI**: Home, result, legal pages designed for mobile and desktop

## Engine Overview

- `engine/utils.js` shared fetch cache utility — all data loading goes through `loadJson()` with in-memory caching and consistent error handling.
- `engine/numerology.js` calculates life path, today number, and personal day with master-number preservation.
- `engine/nameNumerology.js` applies the Pythagorean chart to English names.
- `engine/tarot.js` loads `data/tarot.json` and performs deterministic daily card selection.
- `engine/astrology.js` calculates birthday weekday using UTC-safe dates and maps it to Myanmar astrology data.
- `engine/westernAstrology.js` calculates Sun/Moon/Rising signs, natal planet positions, aspects, equal houses, and transits via the astronomy-engine CDN library.
- `engine/chineseZodiac.js` computes Chinese zodiac animal, Wu Xing element, Heavenly Stem, and Earthly Branch from birth year.
- `engine/score.js` combines numerology, tarot arcana, and Mahabote modifiers into star scores.
- `engine/reading.js` builds the Myanmar reading paragraph and loads advice, quotes, summary themes, activities, and category predictions.
- `engine/detailedReading.js` loads and serves 12 detailed reading sections (personality, fortune, business, marriage, etc.) with Personal Day daily modifiers appended as plain text.

## Data Files

- `data/tarot.json`: 78 tarot cards with Myanmar names, meanings, category guidance, advice, and image paths
- `data/numerology.json`: Life path scores, today-number modifiers, Mahabote modifiers
- `data/nameNumerology.json`: Name numerology reference content
- `data/astrology.json`: 7 weekday astrology records and lucky-item metadata
- `data/advice.json`: Life path and weekday based advice
- `data/quotes.json`: Daily quote pool
- `data/predictions.json`: Love, career, money, health predictions by life path
- `data/activities.json`: Good-for-today and avoid lists by personal day
- `data/themes.json`: Summary themes, mood labels, and energy labels
- `data/westernAstrology.json`: Zodiac, planet, house, aspect reference content
- `data/pd_modifiers.json`: Personal Day modifier strings (fallback, engine uses embedded PD_MODIFIERS table)
- `data/personality.json`: Life path personality data (strengths, weaknesses, temperament, decision style)
- `data/fortune.json`: Life path fortune data (overall, upcoming changes, caution periods)
- `data/business.json`: Life path business data (suitable businesses, investment, partnership)
- `data/marriage.json`: Life path marriage data (timing, spouse traits, children luck)
- `data/family.json`: Life path family data (parents, siblings, relatives)
- `data/education.json`: Life path education data (exam luck, foreign study, training)
- `data/travel.json`: Life path travel/foreign luck data (travel luck, foreign luck, PR/visa)
- `data/property.json`: Life path property data (house, land, car, inheritance)
- `data/legal.json`: Life path legal data (general, litigation, contract)
- `data/friends.json`: Life path friends data (trustworthy, beware, coworkers)
- `data/opportunities.json`: Life path opportunities/risks data
- `data/faq.json`: Life path FAQ (10 questions per life path)

## Privacy and Security

- Form data is not sent to a backend server.
- Normal navigation stores form data only in `sessionStorage`.
- Shared result links encode the data inside the URL parameter, so anyone with the link can reproduce that reading.
- Analytics custom events must not include name, DOB, gender, or other PII.
- HTML pages include a Content Security Policy (`default-src 'self'`) with specific overrides for scripts (GTM, cdn.jsdelivr.net), styles (`'unsafe-inline'` for result page), images (`data:`), fonts (`'self'`), and analytics endpoints.
- `privacy.html` and `terms.html` are marked `noindex, follow`.

## Analytics

Analytics is implemented in `assets/js/analytics.js` using GA4.

Configured Measurement ID:

```text
G-4W63LF29CR
```

Tracked events:

- `screen_view`: home, input form, result
- `daily_reading_generate`: form submitted, with boolean metadata only
- `reading_complete`: result rendered, with non-PII fortune metadata
- `feature_view`: breakdown section opened
- `reading_share`: Facebook, Telegram, or copy link

Backend-dependent analytics such as user registration, DAU/MAU, retention, feedback history, reading history, and admin dashboard are intentionally out of scope for this static architecture.

## SEO and Legal

- `index.html` has canonical URL and social preview metadata.
- `result.html` is marked `noindex, follow` because results are user-specific.
- `privacy.html` explains local/session storage, GA4 collection, cookies, and data-sharing stance.
- `terms.html` defines entertainment-only usage, liability limits, user responsibilities, and content ownership.
- `robots.txt` allows crawling and points to `sitemap.xml`.
- `sitemap.xml` currently lists the public home page only.

## Verification Checklist

Use this checklist before publishing changes:

- Start a local static server and open `index.html`.
- Submit valid DOB with Myanmar digits and English digits.
- Try invalid dates such as `31/02/YYYY` and future years.
- Confirm `result.html` renders: summary, reading, predictions, activities, advice, quote, all 12 detailed sections (personality→FAQ), breakdown (scores, energy, lucky, timeline, tarot, numerology, name numerology, astrology, western astrology, Chinese zodiac), and share buttons.
- Open the copied share link in a fresh tab and confirm the same result can render from the URL parameter.
- Check browser console for runtime errors.
- Confirm GA4 requests are sent only when analytics is enabled and contain no PII.
- Review `privacy.html` and `terms.html` after any storage, analytics, or sharing behavior changes.

## Known Limits

- No login, saved history, backend API, database, payment, or admin dashboard.
- Daily tarot draw is deterministic by date and life path, not random per refresh.
- Share links contain encoded user-provided reading inputs in the URL.
- Date-sensitive values use the visitor browser environment.
- Western Astrology depends on an external CDN library (`astronomy-engine`).
- 12 detailed reading sections use static data — content is not personalized beyond life path and personal day modifiers.
