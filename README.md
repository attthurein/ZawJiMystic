# ZawJiMystic

ZawJiMystic သည် နေ့စဉ် ကံဇာတာ/ဗေဒင်ဟောချက်ကို **Numerology + Tarot + Myanmar Astrology** ပေါင်းစပ်တွက်ချက်ပေးသော static web app ဖြစ်သည်။ Login, backend server, database မလိုအပ်ဘဲ browser ပေါ်တွင်သာ အလုပ်လုပ်သည်။

## Current Status

- **Architecture**: Static HTML/CSS/JavaScript app
- **Pages**: `index.html`, `result.html`, `privacy.html`, `terms.html`
- **Data Source**: Local JSON files under `data/`
- **Storage**: `sessionStorage` for normal flow, encoded URL parameter for share links
- **Analytics**: Client-side GA4 event tracking only, no PII in custom events
- **SEO/Legal**: `robots.txt`, `sitemap.xml`, Privacy Policy, Terms and Conditions included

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
4. `pages/result.js` က Numerology, Tarot, Myanmar Astrology, Score, Reading engine များကို ချိတ်ဆက်တွက်ချက်သည်။
5. Result page တွင် summary, category predictions, advice, quote, lucky items, tarot, numerology, astrology sections များ render လုပ်သည်။
6. Share link သုံးပါက user data ကို URL-safe encoded parameter အဖြစ်ထည့်ပြီး recipient ဘက်တွင် result ပြန်ဖော်ပြနိုင်သည်။

## Folder Structure

```text
assets/
  css/       Main, index, result, legal page styles
  images/    Logo, tarot card art, gemstone images
  js/        GA4 analytics helper
components/  Result and form UI render modules
data/        Tarot, numerology, astrology, advice, quotes, predictions, activities, themes
engine/      Numerology, name numerology, tarot draw, astrology, score, reading logic
pages/       Page-level orchestration for index and result pages
index.html   Home and input form
result.html  Reading result page
privacy.html Privacy Policy
terms.html   Terms and Conditions
robots.txt   Search crawler rules
sitemap.xml  Sitemap for public index page
PENDING.md   Future scope and backend-dependent items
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
- **Daily Report**: Summary, combined reading, category predictions, good/avoid lists, advice, quote, timeline
- **Sharing**: Facebook, Telegram, copy link with encoded result data
- **Responsive UI**: Home, result, legal pages designed for mobile and desktop

## Engine Overview

- `engine/numerology.js` calculates life path, today number, and personal day with master-number preservation.
- `engine/nameNumerology.js` applies the Pythagorean chart to English names.
- `engine/tarot.js` loads `data/tarot.json` and performs deterministic daily card selection.
- `engine/astrology.js` calculates birthday weekday using UTC-safe dates and maps it to Myanmar astrology data.
- `engine/score.js` combines numerology, tarot arcana, and Mahabote modifiers into star scores.
- `engine/reading.js` builds the Myanmar reading paragraph and loads advice, quotes, summary themes, activities, and category predictions.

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
- `data/colors.json`: Color metadata used by the app data set

## Privacy and Security

- Form data is not sent to a backend server.
- Normal navigation stores form data only in `sessionStorage`.
- Shared result links encode the data inside the URL parameter, so anyone with the link can reproduce that reading.
- Analytics custom events must not include name, DOB, gender, or other PII.
- HTML pages include a Content Security Policy allowing self-hosted assets, Google Fonts, Google Tag Manager, and Google Analytics endpoints.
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

Backend-dependent analytics such as user registration, DAU/MAU, retention, feedback history, reading history, and admin dashboard are intentionally out of scope for this static architecture. See `PENDING.md`.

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
- Confirm `result.html` renders summary, reading, predictions, advice, quote, details, and share buttons.
- Open the copied share link in a fresh tab and confirm the same result can render from the URL parameter.
- Check browser console for runtime errors.
- Confirm GA4 requests are sent only when analytics is enabled and contain no PII.
- Review `privacy.html` and `terms.html` after any storage, analytics, or sharing behavior changes.

## Known Limits

- No login, saved history, backend API, database, payment, or admin dashboard.
- Daily tarot draw is deterministic by date and life path, not random per refresh.
- Share links contain encoded user-provided reading inputs in the URL.
- Date-sensitive values use the visitor browser environment.
- Extended features such as weekly/monthly readings, compatibility, AI chat, PDF reports, notifications, and premium gating are tracked in `PENDING.md`.

