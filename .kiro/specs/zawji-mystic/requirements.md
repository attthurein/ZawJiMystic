# Requirements Document

> **Project:** ZawJiMystic — နေ့စဉ် ဗေဒင် / ကံဇာတာ Web Application (Phase 1 MVP)

## Introduction

ZawJiMystic သည် Myanmar ဘာသာစကားဖြင့် ရေးသားထားသော Web-based နေ့စဉ် ဗေဒင်/ကံဇာတာ ဖတ်ချက် Application တစ်ခုဖြစ်သည်။ User သည် မိမိ၏ Myanmar အမည်နှင့် မွေးသက္ကရာဇ် ထည့်သွင်းလိုက်ရုံဖြင့် — Numerology, Name Numerology, Tarot Card, Myanmar Astrology (Mahabote) တို့ကို ပေါင်းစပ်ထားသော နေ့စဉ် ကိုယ်ပိုင် ဖတ်ချက် ရရှိသည်။ Phase 1 (MVP) တွင် Login, Database, History လိုအပ်မည် မဟုတ်ပေ။

---

## Glossary

- **System** — ZawJiMystic Application တစ်ခုလုံး
- **Input_Module** — User ထည့်သွင်းသော Data ကို ကောက်ယူပြီး Validate လုပ်သော Module
- **Numerology_Engine** — Life Path Number, Today's Number, Personal Day တွက်ချက်သော Engine
- **Name_Numerology_Engine** — Pythagorean Chart ဖြင့် Expression, Soul Urge, Personality, Name Number တွက်ချက်သော Engine
- **Tarot_Engine** — 78-card database မှ ကတ်တစ်ချပ် Random ဆွဲသော Engine
- **Astrology_Engine** — Birthday မှ Weekday, Planet, Mahabote, Direction, Lucky Color တွက်ချက်သော Engine
- **Reading_Generator** — Engine အားလုံး၏ Output ကို ပေါင်းစပ်၍ ဖတ်ချက် Paragraph ထုတ်ပေးသော Module
- **Score_Engine** — Love, Career, Money, Health, Luck ကို ကြယ်ပွင့် Rating အဖြစ် တွက်ချက်သော Module
- **Result_Page** — ဖတ်ချက် ရလဒ်ပြသော Page
- **Myanmar_Name** — User ၏ Myanmar Unicode အမည်
- **English_Name** — User ၏ Latin alphabet ဖြင့် ရေးသော အမည် (optional)
- **Life_Path_Number** — မွေးသက္ကရာဇ် ဂဏန်း အားလုံး ပေါင်း၍ Single Digit သို့ လျှော့ထားသော ကိန်းဂဏန်း
- **Today_Number** — ဒီနေ့ Date ၏ ဂဏန်း အားလုံး ပေါင်း၍ Single Digit သို့ လျှော့ထားသော ကိန်းဂဏန်း
- **Personal_Day** — Life_Path_Number + Today_Number ၏ ပေါင်းကိန်း
- **Master_Number** — 11, 22, 33 — ဤကိန်းများကို Single Digit သို့ မလျှော့ရ
- **Mahabote** — Myanmar ရိုးရာ ဗေဒင်မှ မဟာဘုတ် စနစ်
- **Pythagorean_Chart** — A=1 မှ Z=8 ထိ Letter-to-Number Mapping Chart
- **Validation_Layer** — Input Data ၏ မှန်ကန်မှု စစ်ဆေးသော Layer
- **Share_Component** — Facebook, Telegram, Copy Link မျှဝေနိုင်သော UI Component

---

## Requirements



### Requirement 1: Home Page ပြသမှု

**User Story:** User တစ်ဦးအနေဖြင့် Application ကို ဖွင့်လိုက်သောအခါ Home Page ကို မြင်ရလိုသောကြောင့် Application ၏ ရည်ရွယ်ချက်ကို ချက်ချင်း နားလည်နိုင်ရန်။

#### Acceptance Criteria

1. THE System SHALL Home Page တွင် 🔮 Logo, "ZawJiMystic Daily" ခေါင်းစဉ်နှင့် "ဗေဒင်ဟောရန်" Subtitle ကို ပြသရမည်။
2. THE System SHALL Home Page တွင် "စတင်မည်" (Start) Button ကို ထင်ရှားစွာ ပြသရမည်။
3. THE System SHALL Home Page တွင် Tarot, Numerology, Myanmar Astrology ဆိုသော Feature Icon သုံးခုကို ပြသရမည်။
4. WHEN User သည် "စတင်မည်" Button ကို နှိပ်သောအခါ, THE System SHALL Input Page ၏ Ready State ကို စစ်ဆေးခြင်းမပြုဘဲ Input Page သို့ ချက်ချင်း သွားရောက်ရမည်။

---

### Requirement 2: User Input စုဆောင်းမှု

**User Story:** User တစ်ဦးအနေဖြင့် မိမိ၏ အမည်နှင့် မွေးသက္ကရာဇ် ထည့်သွင်းနိုင်လိုသောကြောင့် ကိုယ်ပိုင် ဗေဒင်ဖတ်ချက် ရရှိနိုင်ရန်။

#### Acceptance Criteria

1. THE Input_Module SHALL Myanmar_Name Input Field (required) ကို ပြသရမည်။
2. THE Input_Module SHALL English_Name Input Field (optional) ကို ပြသရမည်။
3. THE Input_Module SHALL မွေးနေ့ [DD], မွေးလ [MM], မွေးနှစ် [YYYY] သုံးခွဲ Input Field (required) ကို ပြသရမည်။
4. THE Input_Module SHALL Gender (ကျား/မ) Selection Field (optional) ကို ပြသရမည်။
5. THE Input_Module SHALL "ဟောမည်" (Calculate) Button ကို ပြသရမည်။
6. WHEN User သည် "ဟောမည်" Button ကို နှိပ်သောအခါ, THE Input_Module SHALL Validation_Layer ကို အလုပ်လုပ်စေရမည်။

---

### Requirement 3: Input Validation

**User Story:** User တစ်ဦးအနေဖြင့် မှားယွင်းသော Data ထည့်မိလျှင် အချက်ပြချင်သောကြောင့် မှန်ကန်သော ဖတ်ချက် ရရှိနိုင်ရန်။

#### Acceptance Criteria

1. WHEN Myanmar_Name Field ကို ကွက်လပ်ထားပြီး Submit လုပ်သောအခါ, THE Validation_Layer SHALL "အမည် ထည့်သွင်းပါ" Error Message ပြသရမည်။
2. WHEN မွေးနေ့ Field တွင် 1 မှ 31 အပြင် ကိန်းဂဏန်း ထည့်သောအခါ, THE Validation_Layer SHALL "မွေးနေ့ မှားနေသည်" Error Message ပြသရမည်။
3. WHEN မွေးလ Field တွင် 1 မှ 12 အပြင် ကိန်းဂဏန်း ထည့်သောအခါ, THE Validation_Layer SHALL "မွေးလ မှားနေသည်" Error Message ပြသရမည်။
4. WHEN မွေးနှစ် Field တွင် 1900 မှ လက်ရှိနှစ် (current year) အပြင် ကိန်းဂဏန်း ထည့်သောအခါ, THE Validation_Layer SHALL "မွေးနှစ် မှားနေသည်" Error Message ပြသရမည်။
5. WHEN Validation အားလုံး (Individual Field Validation နှင့် Date Combination Validation နှစ်ခုလုံး) အောင်မြင်သောအခါ, THE Validation_Layer SHALL Calculation Process ကို စတင်ရမည်။
6. IF Valid မဟုတ်သော Date Combination (e.g., February 30) ကို ထည့်သောအခါ, THEN THE Validation_Layer SHALL "ဤ မွေးနေ့ မရှိပါ" Error Message ပြသရမည်။

---

### Requirement 4: Loading အခြေအနေ ပြသမှု

**User Story:** User တစ်ဦးအနေဖြင့် Calculation လုပ်နေစဉ် တစ်ခုခု ဖြစ်နေကြောင်း သိလိုသောကြောင့် Application ကို စောင့်ဆိုင်းနိုင်ရန်။

#### Acceptance Criteria

1. WHEN Calculation Process စတင်သောအခါ, THE System SHALL Loading Indicator ကို ကိန်းဂဏန်း တွက်ချက်မှု အပြီးသား ဖြစ်ခြင်း မဆိုသည်နှင့် ဆိုင်ရာ မဟုတ်ဘဲ ကိုက် 2 စက္ကန့် တိတိ ပြသပြီး Result_Page သို့ Navigate လုပ်ရမည်။
2. WHILE Loading ဖြစ်နေသောအချိန်တွင်, THE System SHALL User ၏ Input Fields တွင် ပြောင်းလဲမှု မပြုလုပ်နိုင်အောင် ပိတ်ဆို့ထားရမည်။
3. WHEN Loading 2 စက္ကန့် ပြည့်သောအခါ, THE System SHALL Result_Page သို့ Navigate လုပ်ရမည်။

---

### Requirement 5: Numerology Engine တွက်ချက်မှု

**User Story:** User တစ်ဦးအနေဖြင့် မိမိ၏ Numerology ကိန်းဂဏန်းများ သိလိုသောကြောင့် နေ့စဉ် ဗေဒင်ဖတ်ချက် ကို နားလည်နိုင်ရန်။

#### Acceptance Criteria

1. WHEN မွေးသက္ကရာဇ် ကို ထည့်သွင်းသောအခါ, THE Numerology_Engine SHALL DD + MM + YYYY ၏ ဂဏန်းတစ်ခုစီ အားလုံးပေါင်း၍ Single Digit သို့ Recursive Reduction ဖြင့် Life_Path_Number ကို တွက်ချက်ရမည်။
2. WHEN ဒီနေ့ Date ကို လက်ခံသောအခါ, THE Numerology_Engine SHALL DD + MM + YYYY ၏ ဂဏန်းတစ်ခုစီ အားလုံးပေါင်း၍ Single Digit သို့ Recursive Reduction ဖြင့် Today_Number ကို တွက်ချက်ရမည်။
3. THE Numerology_Engine SHALL Life_Path_Number နှင့် Today_Number တို့ ပေါင်းကာ Personal_Day ကို ထုတ်ပေးရမည်။
4. IF Intermediate Sum သည် 11 ၏ မြောက်ကိန်း (11, 22, 33, 44 ...) ဖြစ်သောအခါ, THEN THE Numerology_Engine SHALL ထို ကိန်းကို Single Digit သို့ ဆက်မလျှော့ဘဲ Master_Number အဖြစ် ချက်ချင်း ထိန်းသိမ်းရမည်။
5. THE Numerology_Engine SHALL Life Path Number တွက်ချက်ချိန်တွင် DD, MM, YYYY ၏ ဂဏန်းများကို တစ်ခုစီ ခွဲ၍ ပေါင်းရမည် (e.g., 14/07/1998 → 1+4+0+7+1+9+9+8 = 39 → 3+9=12 → 1+2=3)။

---

### Requirement 6: Name Numerology Engine တွက်ချက်မှု

**User Story:** User တစ်ဦးအနေဖြင့် မိမိ English အမည်၏ Numerology ဂဏန်းများ သိလိုသောကြောင့် နာမည်ဆိုင်ရာ ကံကြမ္မာ ဖတ်ချက် ရရှိနိုင်ရန်။

#### Acceptance Criteria

1. WHERE English_Name ကို User ထည့်သွင်းထားသောအခါ, THE Name_Numerology_Engine SHALL Pythagorean_Chart (A=1, B=2, ..., Z=8 mapping) ကို အသုံးပြုရမည်။
2. WHERE English_Name ကို User ထည့်သွင်းထားသောအခါ, THE Name_Numerology_Engine SHALL Full Name ၏ Letter အားလုံး၏ ကိန်းများ ပေါင်း၍ Single Digit သို့ Reduce လုပ်ကာ Expression Number ကို ထုတ်ပေးရမည်။
3. WHERE English_Name ကို User ထည့်သွင်းထားသောအခါ, THE Name_Numerology_Engine SHALL Full Name ၏ Vowel (A, E, I, O, U) များ၏ ကိန်းများ ပေါင်း၍ Single Digit သို့ Reduce လုပ်ကာ Soul_Urge_Number ကို ထုတ်ပေးရမည်။
4. WHERE English_Name ကို User ထည့်သွင်းထားသောအခါ, THE Name_Numerology_Engine SHALL Full Name ၏ Consonant များ၏ ကိန်းများ ပေါင်း၍ Single Digit သို့ Reduce လုပ်ကာ Personality_Number ကို ထုတ်ပေးရမည်။
5. WHERE English_Name ကို User ထည့်သွင်းထားသောအခါ, THE Name_Numerology_Engine SHALL First Name ၏ Letter အားလုံး၏ ကိန်းများ ပေါင်း၍ Single Digit သို့ Reduce လုပ်ကာ Name_Number ကို ထုတ်ပေးရမည်။
6. IF Intermediate Sum သည် 11 ၏ မြောက်ကိန်း (11, 22, 33, 44 ...) ဖြစ်သောအခါ, THEN THE Name_Numerology_Engine SHALL ထို ကိန်းကို Single Digit သို့ ဆက်မလျှော့ဘဲ Master_Number အဖြစ် ချက်ချင်း ထိန်းသိမ်းရမည်။
7. WHEN Name_Numerology_Engine ကို Letter Mapping တွက်ချက်သောအခါ, THE Name_Numerology_Engine SHALL Letter Case (uppercase/lowercase) ကို မခွဲခြားဘဲ Case-insensitive ဖြင့် တူညီသော ကိန်းများ ပေးရမည်— Configuration ဖြင့် ပြောင်းလဲ၍ မရ။
8. WHERE English_Name မထည့်သောအခါ, THE System SHALL Name Numerology Section ကို Result_Page တွင် မပြသဘဲ ဖျောက်ထားရမည်။

---

### Requirement 7: Tarot Engine — ကတ် Random ဆွဲမှု

**User Story:** User တစ်ဦးအနေဖြင့် နေ့စဉ် Tarot Card တစ်ချပ် ရရှိလိုသောကြောင့် နေ့ဆိုင်ရာ လမ်းညွှန်ချက် နားလည်နိုင်ရန်။

#### Acceptance Criteria

1. THE Tarot_Engine SHALL 78-card Tarot Database ကို tarot.json ဖိုင်မှ Load လုပ်ရမည်။ Card တစ်ချပ်စီတွင် Name, Meaning, Love, Career, Money, Health, Advice ဟူ၍ Field ၇ ခု ရှိရမည်။
2. WHEN Calculation Process ဖြစ်ပွားသောအခါ, THE Tarot_Engine SHALL 78 ကတ်ထဲမှ တစ်ချပ်ကို Cryptographically Random Algorithm ဖြင့် ရွေးချယ်ရမည်။
3. THE Tarot_Engine SHALL ရွေးချယ်ထားသော Card ၏ Name, Meaning, Love, Career, Money, Health, Advice တို့ကို Reading_Generator သို့ ပြန်ပေးရမည်။
4. THE System SHALL Tarot Database ၏ Card အရေအတွက် 78 ကတ် ပြည့်မှီရမည်။ Major Arcana 22 ချပ်နှင့် Minor Arcana 56 ချပ် ပါဝင်ရမည်။

---

### Requirement 8: Myanmar Astrology Engine တွက်ချက်မှု

**User Story:** User တစ်ဦးအနေဖြင့် Myanmar ရိုးရာ ဗေဒင်အတိုင်း မိမိ Mahabote, Planet, Lucky Direction တို့ သိလိုသောကြောင့် Myanmar ယဉ်ကျေးမှုနှင့် ကိုက်ညီသော ဖတ်ချက် ရရှိနိုင်ရန်။

#### Acceptance Criteria

1. WHEN မွေးသက္ကရာဇ် ကို ထည့်သွင်းသောအခါ, THE Astrology_Engine SHALL Birthday မှ Weekday (နေ့နံ — တနင်္ဂနွေ, တနင်္လာ, အင်္ဂါ, ဗုဒ္ဓဟူး, ကြာသပတေး, သောကြာ, စနေ) ကို တွက်ချက်ရမည်။
2. WHEN Weekday တွက်ချက်ပြီးသောအခါ, THE Astrology_Engine SHALL astrology.json မှ ထို Weekday နှင့် သက်ဆိုင်သော Planet (ဂြိုဟ်), Mahabote (မဟာဘုတ်), Direction (မျက်နှာမူရာ), Lucky_Color ကို Lookup ပြုလုပ်ရမည်။
3. THE Astrology_Engine SHALL Weekday ကို JavaScript `Date` Object ၏ UTC-safe Method ဖြင့် တွက်ချက်ရမည်။ Timezone ကွာဟမှုကြောင့် ရက်မှားမရ။
4. THE Astrology_Engine SHALL astrology.json တွင် ရက်သတ္တပတ် 7 ရက် (0–6) အတွက် Planet, Mahabote, Direction, Lucky_Color Mapping ကို ပြည့်ပြည့်စုံစုံ ဆောင်ရွက်ရမည်။
5. THE Astrology_Engine SHALL တွက်ချက်ထားသော Weekday, Planet, Mahabote, Direction, Lucky_Color တို့ကို Reading_Generator နှင့် Result_Page သို့ ပြန်ပေးရမည်။

---

### Requirement 9: Score Engine တွက်ချက်မှု

**User Story:** User တစ်ဦးအနေဖြင့် ဒီနေ့ မိမိ၏ Love, Career, Money, Health, Luck အတိုင်းအတာ ကြယ်ပွင့်ဖြင့် မြင်ချင်သောကြောင့် နေ့တာ အခြေအနေ ချက်ချင်း သိနိုင်ရန်။

#### Acceptance Criteria

1. WHEN Engine Output များ ရောက်ရှိသောအခါ, THE Score_Engine SHALL Life_Path_Number, Today_Number, Tarot Card Data, Mahabote Data တို့ကို ပေါင်းစပ်၍ Love, Career, Money, Health, Luck အတွက် 1 မှ 5 ကြယ် Rating တစ်ခုစီ တွက်ချက်ရမည်။
2. THE Score_Engine SHALL Score တွက်ချက်မှု Algorithm ကို numerology.json ဖိုင်တွင် သတ်မှတ်ထားသော Weighting Rule များ အတိုင်း လုပ်ဆောင်ရမည်။
3. THE Score_Engine SHALL တွက်ချက်ထားသော Score (1–5) တစ်ခုစီကို ကြယ်ပွင့် Symbol (⭐) ဖြင့် Result_Page ၌ ပြသနိုင်ရန် ထုတ်ပေးရမည်။

---

### Requirement 10: Reading Generator — ဖတ်ချက် Paragraph ထုတ်ပေးမှု

**User Story:** User တစ်ဦးအနေဖြင့် Numerology, Tarot, Astrology ကို ပေါင်းစပ်ထားသော ဖတ်ချက် Paragraph ကို Myanmar ဘာသာဖြင့် ဖတ်ချင်သောကြောင့် နေ့တာ လမ်းညွှန်ချက် ရရှိနိုင်ရန်။

#### Acceptance Criteria

1. WHEN Engine အားလုံး Output ပေးပြီးသောအခါ, THE Reading_Generator SHALL Life_Path_Number, Today_Number, Tarot Card Data, Weekday, Mahabote, Expression_Number (ရှိလျှင်) တို့ကို Input အဖြစ် လက်ခံရမည်။
2. THE Reading_Generator SHALL ထို Input များကို ပေါင်းစပ်၍ Myanmar ဘာသာဖြင့် ရေးထားသော ဖတ်ချက် Paragraph တစ်ပိုင်းကို ထုတ်ပေးရမည်။
3. THE Reading_Generator SHALL advice.json ဖိုင်မှ ဒီနေ့ Today's Advice item 3 ခု ကို ထုတ်ပေးရမည်။
4. THE Reading_Generator SHALL quotes.json ဖိုင်မှ Quote တစ်ခုကို ထုတ်ပေးရမည်။
5. THE Reading_Generator SHALL Advice Selection ကို Life_Path_Number နှင့် Weekday တို့ကို အခြေခံ၍ ဆောင်ရွက်ရမည် — Purely Random မဖြစ်ရ။

---

### Requirement 11: Result Page ပြသမှု

**User Story:** User တစ်ဦးအနေဖြင့် ဖတ်ချက် ရလဒ်အားလုံးကို တစ်နေရာတည်းတွင် ဖတ်ရှုလိုသောကြောင့် ကိုယ်ပိုင် နေ့တာ ဗေဒင်ဖတ်ချက် ကို ပြည့်စုံစွာ ခံစားနိုင်ရန်။

#### Acceptance Criteria

1. THE Result_Page SHALL Header တွင် "မင်္ဂလာပါ [Myanmar_Name]" ကို ပြသရမည်။
2. THE Result_Page SHALL Score Section တွင် Love, Career, Money, Health, Luck ကို ကြယ်ပွင့် Rating ဖြင့် ပြသရမည်။
3. THE Result_Page SHALL Lucky Section တွင် Lucky Number, Lucky Color, Lucky Time, Lucky Direction ကို ပြသရမည်။
4. THE Result_Page SHALL Tarot Section တွင် ဆွဲမိသော Card Name, Meaning, Advice ကို ပြသရမည်။
5. THE Result_Page SHALL Numerology Section တွင် Life_Path_Number, Today_Number, Personal_Day ကို ပြသရမည်။
6. WHERE English_Name ကို User ထည့်သွင်းထားသောအခါ, THE Result_Page SHALL Name Numerology Section တွင် Expression Number, Soul Urge Number, Personality Number, Name Number ကို ပြသရမည်။
7. THE Result_Page SHALL Myanmar Astrology Section တွင် နေ့နံ, မဟာဘုတ်, အဓိပတိ (Planet), ရာသီ ကို ပြသရမည်။
8. THE Result_Page SHALL Today's Reading Section တွင် Reading_Generator မှ ထုတ်ပေးသော ဖတ်ချက် Paragraph ကို ပြသရမည်။
9. THE Result_Page SHALL Today's Advice Section တွင် Checklist Format ဖြင့် Advice item 3 ခုကို ပြသရမည်။
10. THE Result_Page SHALL Quote Section တွင် ဒီနေ့ Quote ကို ပြသရမည်။

---

### Requirement 12: Share Feature

**User Story:** User တစ်ဦးအနေဖြင့် မိမိ ဗေဒင်ဖတ်ချက်ကို သူငယ်ချင်းများနှင့် မျှဝေလိုသောကြောင့် Social Media တွင် Share နိုင်ရန်။

#### Acceptance Criteria

1. THE Result_Page SHALL Share_Component တွင် Facebook, Telegram, Copy Link ခလုတ် သုံးခု ပြသရမည်။
2. WHEN User သည် Facebook Share Button ကို နှိပ်သောအခါ, THE Share_Component SHALL Facebook Share Dialog ကို ဖွင့်ရမည်။
3. WHEN User သည် Telegram Share Button ကို နှိပ်သောအခါ, THE Share_Component SHALL Telegram Share URL Scheme ဖြင့် Telegram ကို ဖွင့်ရမည်။
4. WHEN User သည် Copy Link Button ကို နှိပ်သောအခါ, THE Share_Component SHALL Result_Page ၏ URL ကို Clipboard သို့ Copy လုပ်ပြီး "Link ကော်ပီပြီး" ဟူသော Confirmation Message ပြသရမည်။

---

### Requirement 13: Data File Architecture

**User Story:** Developer တစ်ဦးအနေဖြင့် Data ကို ကုဒ်မှ ခွဲထုတ်ထားလိုသောကြောင့် Data Update လုပ်ရလွယ်ကူပြီး Maintainable ဖြစ်ရန်။

#### Acceptance Criteria

1. THE System SHALL Tarot Card Data ကို `data/tarot.json` ဖိုင်တွင် သိမ်းဆည်းရမည်။
2. THE System SHALL Numerology Score Weighting Rules ကို `data/numerology.json` ဖိုင်တွင် သိမ်းဆည်းရမည်။
3. THE System SHALL Name Numerology ဆိုင်ရာ Data ကို `data/nameNumerology.json` ဖိုင်တွင် သိမ်းဆည်းရမည်။
4. THE System SHALL Lucky Color Mapping ကို `data/colors.json` ဖိုင်တွင် သိမ်းဆည်းရမည်။
5. THE System SHALL Advice Item List ကို `data/advice.json` ဖိုင်တွင် သိမ်းဆည်းရမည်။
6. THE System SHALL Daily Quote List ကို `data/quotes.json` ဖိုင်တွင် သိမ်းဆည်းရမည်။
7. THE System SHALL Myanmar Astrology Weekday Mapping ကို `data/astrology.json` ဖိုင်တွင် သိမ်းဆည်းရမည်။

---

### Requirement 14: Folder Structure နှင့် Code Architecture

**User Story:** Developer တစ်ဦးအနေဖြင့် Codebase ကို Module ခွဲထားသော Structure ဖြင့် ဖွဲ့စည်းလိုသောကြောင့် Feature တိုးချဲ့ရလွယ်ကူပြီး Maintain လုပ်ရ ဆောင်ရွက်နိုင်ရန်။

#### Acceptance Criteria

1. THE System SHALL `data/`, `engine/`, `pages/`, `components/`, `assets/` Folder Structure ကို ကြော်ငြာထားသည့်အတိုင်း ဆောင်ရွက်ရမည်။
2. THE System SHALL Engine Logic (Numerology, Name Numerology, Tarot, Astrology, Reading, Score) ကို `engine/` Folder ထဲတွင် ခွဲထားသော `.js` ဖိုင်များဖြင့် Implement လုပ်ရမည်။ Engine တစ်ခု = ဖိုင်တစ်ခု ဆိုသော Principle ကို လိုက်နာရမည်။
3. THE System SHALL `pages/index` (Home + Input) နှင့် `pages/result` (Result) ဟူ၍ Page နှစ်ခု ပါဝင်ရမည်။
4. THE System SHALL UI Component များ (Form, Card, Score, Tarot, Lucky) ကို `components/` Folder ထဲတွင် ခွဲထားရမည်။

---

### Requirement 15: Performance နှင့် User Experience

**User Story:** User တစ်ဦးအနေဖြင့် Application ကို Mobile Browser တွင် ချောမွေ့စွာ သုံးစွဲလိုသောကြောင့် ဗေဒင်ဖတ်ချက် ခံစားမှု ကောင်းမွန်ရန်။

#### Acceptance Criteria

1. THE System SHALL Mobile-first Responsive Design ကို ဆောင်ရွက်ရမည်။ Screen Width 320px မှ 1440px ထိ မှန်ကန်စွာ ပြသရမည်။
2. THE System SHALL Myanmar Unicode Font (e.g., Pyidaungsu, Noto Sans Myanmar) ကို Text Rendering အတွက် ဆောင်ရွက်ရမည်။
3. THE System SHALL Client-side ၌ Calculation လုပ်ဆောင်ရမည်။ External API Call မလိုအပ်ရ (Phase 1 ၌ Serverless)။
4. WHEN User သည် Result_Page ကို Refresh လုပ်သောအခါ, THE System SHALL Input Page သို့ Redirect ပြုလုပ်ရမည် (Session Storage မရှိ) သို့မဟုတ် ယခင် Input ကို Session Storage မှ Restore ပြုလုပ်ရမည်။
5. THE System SHALL Dark-themed, Mystic ဆိုသော Visual Style ကို ဆောင်ရွက်ရမည်။ Background သည် Deep Purple/Dark Blue Gradient ဖြင့် ဆောင်ရွက်ရမည်။

---

### Requirement 16: Phase 1 Scope ကန့်သတ်ချက်များ

**User Story:** Developer နှင့် Stakeholder တစ်ဦးအနေဖြင့် Phase 1 MVP ၏ Scope ကို ရှင်းလင်းစွာ သိလိုသောကြောင့် Future Feature ကို Phase 1 ထဲ မထည့်မိရန်။

#### Acceptance Criteria

1. THE System SHALL Phase 1 တွင် User Login / Authentication System ကို Implement မပြုလုပ်ရ။
2. THE System SHALL Phase 1 တွင် Reading History Save / Load Feature ကို Implement မပြုလုပ်ရ။
3. THE System SHALL Phase 1 တွင် Database (Backend) Connection ကို Implement မပြုလုပ်ရ။
4. THE System SHALL Phase 1 တွင် Weekly / Monthly Reading Feature ကို Implement မပြုလုပ်ရ။
5. THE System SHALL Phase 1 တွင် AI Chat Feature ကို Implement မပြုလုပ်ရ။
6. THE System SHALL Phase 1 တွင် PDF Report Export Feature ကို Implement မပြုလုပ်ရ။
7. THE System SHALL Phase 1 တွင် Push Notification Feature ကို Implement မပြုလုပ်ရ။

---

## Future Phases (Phase 2+ Roadmap)

အောက်ပါ Feature များသည် Phase 1 Scope ထဲတွင် မပါဝင်ဘဲ Future Phase တွင် ထည့်သွင်းရန် စီစဉ်ထားသည်:

| Feature | Phase |
|---|---|
| User Login / Authentication | Phase 2 |
| Reading History Save & Load | Phase 2 |
| Weekly Reading | Phase 2 |
| Monthly Reading | Phase 2 |
| AI Chat (Myanmar Language) | Phase 3 |
| Premium Subscription | Phase 3 |
| Push Notification | Phase 3 |
| PDF Report Export | Phase 3 |

---

## Architecture Overview (High-Level)

```
          User
            │
            ▼
      Input Form (pages/index)
            │
            ▼
     Validation Layer (Input_Module)
            │
            ▼
 ┌────────────────────────────────────┐
 │  Numerology_Engine (engine/)       │
 │  Name_Numerology_Engine (engine/)  │
 │  Tarot_Engine (engine/)            │
 │  Astrology_Engine (engine/)        │
 │  Score_Engine (engine/)            │
 └────────────────────────────────────┘
            │
            ▼
    Reading_Generator (engine/)
            │
            ▼
     Daily Result UI (pages/result)
            │
            ▼
     Share_Component (components/)
```

Data Flow: User Input → Validation → Parallel Engine Processing → Reading Generator → Result Render → Share
