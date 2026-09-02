# Caredig demo — Welsh copy review & sign-off

**Page:** `caredig-gwefan-gymraeg.html` · **Drafted:** 2 September 2026 (Claude)
**Rule:** no unreviewed Welsh ships. Every Welsh string on the page is listed
below. The demo is **NOT done** until every row is signed off word by word.

## Pipeline status for this build (dogfood evidence)

| Step | Result |
|---|---|
| 1. Claude draft | ✅ 2 Sep 2026 — all 64 strings drafted (formal *chi*, TermCymru status-A terms, brand names untranslated and never bare, "hunanwasanaeth" solid) |
| 2. Cysill check | ❌ **NOT RUN — build environment's egress proxy blocks `api.techiaith.cymru` (403).** No Cysill evidence exists for any row. **Before sign-off, run the keyless GET against `api.techiaith.cymru/cysill/v1/` (1,000/hr) per the Technical facts recipe and update the Cysill column.** Expect false positives on: Caredig, Maes Mwldan, Bro Preseli, Tŷ Dyffryn, Crymych, Llansamlet, Rhydaman, My Home 24/7, Delta Wellbeing, Caredig Connect, Odd Bug Designs, SA1 5PN. |
| 2b. Stop-gap | ✅ Manual grammar/mutation pass by Claude, 2 Sep 2026 — notes in the **Mutation/grammar notes** column. *A stop-gap, not a substitute for Cysill.* |
| 3. Fluent reviewer sign-off | ⏳ **Waiting — that's this file.** Tick ☐→☑ per row; correct in the CY column and mirror the fix into the `CY` dict in the HTML. |

**Flag legend**
`[RIBBON]` adapted from the signed-off Tai Tarian ribbon by name-swap — confirm against the signed wording ·
`[BRAND]` brand name kept untranslated, common noun in front in running text ·
`[TERM]` TermCymru choice to confirm ·
`[MUT]` mutation worth a second look ·
`[REG]` register/tone judgement call ·
`[FMT]` format convention (time/number) ·
`[PLACE]` placeholder for you to fill ·
`[WORDPLAY]` deliberate pun on the brand name

---

## A. Chrome & navigation

| # | Key | English (on page) | Welsh draft | Cysill | Mutation/grammar notes | Flags | Sign-off |
|---|---|---|---|---|---|---|---|
| A1 | `skip.main` | Skip to main content | Neidio i'r prif gynnwys | NOT RUN | soft `cynnwys→gynnwys` after *prif* ✓ | — | ☐ |
| A2 | `ribbon.text` | **Demonstration website** — this is not Caredig's website. Built by Odd Bug Designs to show a fully bilingual service. | **Gwefan arddangos** — nid gwefan Caredig yw hon. Crëwyd gan Odd Bug Designs i ddangos gwasanaeth cwbl ddwyieithog. | NOT RUN | *cwbl ddwyieithog* soft after *cwbl* ✓; *i ddangos* ✓ | [RIBBON] [BRAND] | ☐ |
| A3 | `header.strap` | Housing association · Swansea and south west Wales | Cymdeithas dai · Abertawe a de-orllewin Cymru | NOT RUN | *cymdeithas dai* (soft *tai→dai* after fem. noun) ✓ — TermCymru status A | [TERM] | ☐ |
| A4 | `nav.aria` (aria-label) | Main navigation | Prif ddewislen | NOT RUN | soft after *prif* ✓ | — | ☐ |
| A5 | `nav.home` | Home | Hafan | NOT RUN | — | — | ☐ |
| A6 | `nav.finding` | Finding a home | Dod o hyd i gartref | NOT RUN | soft after *i* ✓ | — | ☐ |
| A7 | `nav.yourhome` | Your home | Eich cartref | NOT RUN | no mutation after *eich* ✓ | — | ☐ |
| A8 | `nav.services` | Services for you | Gwasanaethau i chi | NOT RUN | formal *chi* ✓ | — | ☐ |
| A9 | `nav.who` | Who we are | Pwy ydym ni | NOT RUN | formal register ✓ | — | ☐ |
| A10 | `nav.news` | News | Newyddion | NOT RUN | — | — | ☐ |
| A11 | `nav.contact` | Contact us | Cysylltu â ni | NOT RUN | verbnoun form for a menu label (imperative *Cysylltwch* kept for the section heading, F1) | [REG] | ☐ |
| A12 | lang button (EN view) | — | Cymraeg | n/a | carries `lang="cy"` | — | ☐ |
| A13 | lang button aria (EN view) | — | Newid iaith y dudalen i'r Gymraeg | NOT RUN | *y dudalen* fem. soft ✓; *i'r Gymraeg* ✓ | — | ☐ |
| A14 | signpost (shown in EN view) | — | Mae'r dudalen hon ar gael yn Gymraeg. **Gweld y dudalen yn Gymraeg** | NOT RUN | Std 43 signpost; *yn Gymraeg* (soft, adverbial) ✓ | — | ☐ |
| A15 | `<title>` (CY) | Caredig — Better homes and services for our communities (demo) | Caredig — Gwell cartrefi a gwasanaethau i'n cymunedau (demo) | NOT RUN | soft *cartrefi* not needed after *gwell* (plural noun, no trigger) — as drafted ✓ | — | ☐ |

## B. Hero

| # | Key | English | Welsh draft | Cysill | Notes | Flags | Sign-off |
|---|---|---|---|---|---|---|---|
| B1 | `hero.h1` | Creating better homes and services for our communities | Creu gwell cartrefi a gwasanaethau i'n cymunedau | NOT RUN | mirrors Caredig's stated purpose | — | ☐ |
| B2 | `hero.sub` | Caredig housing association provides more than 2,900 affordable homes and support services across Swansea, Neath Port Talbot, Carmarthenshire, Ceredigion and Pembrokeshire. | Mae'r gymdeithas dai Caredig yn darparu mwy na 2,900 o gartrefi fforddiadwy a gwasanaethau cymorth ar draws Abertawe, Castell-nedd Port Talbot, Sir Gaerfyrddin, Ceredigion a Sir Benfro. | NOT RUN | common noun before brand: *y gymdeithas dai Caredig* ✓; *o gartrefi* after numeral ✓; county names per standard forms | [BRAND] | ☐ |
| B3 | `hero.ctaPay` | Pay your rent | Talu eich rhent | NOT RUN | verbnoun for button | — | ☐ |
| B4 | `hero.ctaRepair` | Report a repair | Rhoi gwybod am waith atgyweirio | NOT RUN | *am waith* soft ✓; TermCymru *atgyweirio* | [TERM] | ☐ |
| B5 | `ph.hero` | Image placeholder — Caredig homes and neighbourhoods | Lle delwedd — cartrefi a chymdogaethau Caredig | NOT RUN | aspirate *a chymdogaethau* ✓ | [BRAND] | ☐ |

## C. Quick-help cards

| # | Key | English | Welsh draft | Cysill | Notes | Flags | Sign-off |
|---|---|---|---|---|---|---|---|
| C1 | `quick.h2` | How can we help you today? | Sut gallwn ni eich helpu chi heddiw? | NOT RUN | formal *chi*; echoing *chi* after *eich helpu* — reviewer may prefer dropping the echo | [REG] | ☐ |
| C2 | `quick.pay.h3` | Pay your rent | Talu eich rhent | NOT RUN | as B3 | — | ☐ |
| C3 | `quick.pay.p` | Pay online at any time through the My Home 24/7 tenant portal, by Direct Debit, or with cash or card at our office. | Talwch ar-lein unrhyw bryd drwy'r porth tenantiaid My Home 24/7, drwy ddebyd uniongyrchol, neu ag arian parod neu gerdyn yn ein swyddfa. | NOT RUN | *y porth tenantiaid My Home 24/7* (common noun before brand) ✓; *ag* before vowel ✓; *neu gerdyn* soft ✓; *debyd uniongyrchol* TermCymru | [BRAND] [TERM] | ☐ |
| C4 | `quick.pay.a` | Ways to pay | Ffyrdd o dalu | NOT RUN | soft after *o* ✓ | — | ☐ |
| C5 | `quick.repair.h3` | Report a repair | Rhoi gwybod am waith atgyweirio | NOT RUN | as B4 | — | ☐ |
| C6 | `quick.repair.p` | Report non-emergency repairs online 24 hours a day, or email us with your name, address, contact number and a description of the problem. | Rhowch wybod am waith atgyweirio nad yw'n argyfwng ar-lein 24 awr y dydd, neu e-bostiwch ni gyda'ch enw, eich cyfeiriad, eich rhif cyswllt a disgrifiad o'r broblem. | NOT RUN | *nad yw'n argyfwng* ✓; *o'r broblem* fem. soft ✓; chi imperatives *Rhowch/e-bostiwch* ✓ | — | ☐ |
| C7 | `quick.repair.a` | Report online | Rhoi gwybod ar-lein | NOT RUN | — | — | ☐ |
| C8 | `quick.portal.h3` | Self-service — My Home 24/7 | Hunanwasanaeth — My Home 24/7 | NOT RUN | menu pattern *disgrifiad — Enw Brand*; **hunanwasanaeth solid** per house rule | [BRAND] | ☐ |
| C9 | `quick.portal.p` | Manage your tenancy online: pay your rent, report repairs, and see your repair history and account statements. | Rheolwch eich tenantiaeth ar-lein: talu eich rhent, rhoi gwybod am waith atgyweirio, a gweld hanes eich atgyweiriadau a datganiadau eich cyfrif. | NOT RUN | list uses verbnouns after imperative lead ✓ | — | ☐ |
| C10 | `quick.portal.a` | Sign in to the portal | Mewngofnodi i'r porth | NOT RUN | TermCymru *mewngofnodi* | [TERM] | ☐ |
| C11 | `quick.find.h3` | Find a home | Dod o hyd i gartref | NOT RUN | as A6 | — | ☐ |
| C12 | `quick.find.p` | Homes to rent across Swansea, Neath and beyond — including extra-care apartments for people over 55. | Cartrefi i'w rhentu ar draws Abertawe, Castell-nedd a thu hwnt — gan gynnwys fflatiau gofal ychwanegol i bobl dros 55 oed. | NOT RUN | *a thu hwnt* aspirate ✓; *i bobl* soft ✓; *gofal ychwanegol* = extra care (TermCymru) | [TERM] | ☐ |
| C13 | `quick.find.a` | Start your search | Dechrau chwilio | NOT RUN | — | — | ☐ |

## D. About & stats

| # | Key | English | Welsh draft | Cysill | Notes | Flags | Sign-off |
|---|---|---|---|---|---|---|---|
| D1 | `about.h2` | A kind landlord since 1975 | Landlord caredig ers 1975 | NOT RUN | deliberate pun on the brand name (lower-case *caredig* = 'kind') — your call whether it lands or gets too clever | [WORDPLAY] [REG] | ☐ |
| D2 | `about.p` | We are a registered social landlord, set up in Swansea in 1975. Our name means 'kind' — and kindness guides how we build homes, support tenants and serve our communities. | Rydym yn landlord cymdeithasol cofrestredig a sefydlwyd yn Abertawe ym 1975. Ystyr ein henw yw 'caredig' — a charedigrwydd sy'n llywio sut rydym yn adeiladu cartrefi, yn cefnogi tenantiaid ac yn gwasanaethu ein cymunedau. | NOT RUN | *ym 1975* ✓; aspirate *a charedigrwydd* ✓; *ein henw* h-prefix ✓; TermCymru *landlord cymdeithasol cofrestredig* (RSL) | [TERM] | ☐ |
| D3 | `ph.about` | Image placeholder — our team at 43 Walter Road | Lle delwedd — ein tîm yn 43 Walter Road | NOT RUN | street name untranslated ✓ | — | ☐ |
| D4 | `stat1.l` | affordable homes | o gartrefi fforddiadwy | NOT RUN | reads as "2,900+ o gartrefi fforddiadwy" ✓ | — | ☐ |
| D5 | `stat2.l` | extra-care schemes | cynllun gofal ychwanegol | NOT RUN | singular after numeral 5 ✓ ("5 cynllun") | [MUT] | ☐ |
| D6 | `stat3.l` | energy-efficient homes planned over 10 years | o gartrefi ynni-effeithlon wedi'u cynllunio dros 10 mlynedd | NOT RUN | *dros 10 mlynedd*: *blynedd→mlynedd* nasal after numeral ✓ | [MUT] | ☐ |
| D7 | `stat4.l` | years serving our communities | mlynedd yn gwasanaethu ein cymunedau | NOT RUN | reads as "50 mlynedd" ✓ | [MUT] | ☐ |

## E. Extra care, news, get-involved

| # | Key | English | Welsh draft | Cysill | Notes | Flags | Sign-off |
|---|---|---|---|---|---|---|---|
| E1 | `care.h2` | Extra care — live well, age well, stay well | Gofal ychwanegol — byw'n dda, heneiddio'n dda, cadw'n iach | NOT RUN | Caredig's own strapline rendered; *'n dda* soft ✓ | — | ☐ |
| E2 | `care.p` | Our extra-care schemes offer your own apartment and front door, with shared lounges, restaurants and hobby rooms — and care and support that adapt as your needs change. | Mae ein cynlluniau gofal ychwanegol yn cynnig eich fflat a'ch drws ffrynt eich hun, gyda lolfeydd, bwytai ac ystafelloedd hobïau a rennir — a gofal a chymorth sy'n addasu wrth i'ch anghenion newid. | NOT RUN | *a rennir* (impersonal, soft) ✓; *a chymorth* aspirate ✓; *wrth i'ch anghenion newid* ✓ | — | ☐ |
| E3 | `ph.care1` | Image placeholder — Maes Mwldan apartments | Lle delwedd — fflatiau Maes Mwldan | NOT RUN | — | [BRAND] | ☐ |
| E4 | `care1.h3` | Maes Mwldan, Cardigan | Maes Mwldan, Aberteifi | NOT RUN | scheme name untranslated; town name translated ✓ | [BRAND] | ☐ |
| E5 | `care1.p` | 48 one and two-bedroom apartments, a short walk from Cardigan town centre. | 48 o fflatiau un a dwy ystafell wely, o fewn pellter cerdded byr i ganol tref Aberteifi. | NOT RUN | *dwy ystafell* fem. numeral ✓; *i ganol* soft ✓ | — | ☐ |
| E6 | `ph.care2` | Image placeholder — Bro Preseli and its health centre | Lle delwedd — Bro Preseli a'i chanolfan iechyd | NOT RUN | *a'i chanolfan* aspirate for fem. *ei* (bro = fem.) — worth your eye | [MUT] [BRAND] | ☐ |
| E7 | `care2.p` | 40 apartments with a primary health centre, GP practice and day centre on site. | 40 o fflatiau gyda chanolfan iechyd, practis meddyg teulu a chanolfan ddydd ar y safle. | NOT RUN | *gyda chanolfan* aspirate ✓; *canolfan ddydd* fem. soft ✓ | — | ☐ |
| E8 | `ph.care3` | Image placeholder — Tŷ Dyffryn gardens | Lle delwedd — gerddi Tŷ Dyffryn | NOT RUN | — | [BRAND] | ☐ |
| E9 | `care3.h3` | Tŷ Dyffryn, Ammanford | Tŷ Dyffryn, Rhydaman | NOT RUN | — | [BRAND] | ☐ |
| E10 | `care3.p` | 50 apartments for single people and couples over 55. | 50 o fflatiau i bobl sengl a chyplau dros 55 oed. | NOT RUN | *a chyplau* aspirate ✓ | — | ☐ |
| E11 | `care.more` | All five of our extra-care schemes | Ein pum cynllun gofal ychwanegol i gyd | NOT RUN | *pum* before consonant ✓ | — | ☐ |
| E12 | `news.h2` | Latest news | Y newyddion diweddaraf | NOT RUN | — | — | ☐ |
| E13 | `ph.news1` | Image placeholder — Frederick Place opening | Lle delwedd — agoriad Frederick Place | NOT RUN | place name untranslated | — | ☐ |
| E14 | `news1.h3` | New homes officially opened at Frederick Place, Llansamlet | Agor cartrefi newydd yn swyddogol yn Frederick Place, Llansamlet | NOT RUN | headline verbnoun style ✓ | — | ☐ |
| E15 | `news1.p` | Fifteen new, energy-efficient homes welcome their first tenants — part of our programme of 700 affordable homes over ten years. | Mae pymtheg cartref newydd, ynni-effeithlon yn croesawu eu tenantiaid cyntaf — rhan o'n rhaglen o 700 o gartrefi fforddiadwy dros ddeng mlynedd. | NOT RUN | *pymtheg cartref* singular ✓; *dros ddeng mlynedd* (deng + mlynedd) ✓ | [MUT] | ☐ |
| E16 | `ph.news2` | Image placeholder — new homes in Swansea | Lle delwedd — cartrefi newydd yn Abertawe | NOT RUN | — | — | ☐ |
| E17 | `news2.h3` | A further 12 affordable homes for Swansea | 12 cartref fforddiadwy arall i Abertawe | NOT RUN | singular after numeral ✓ | — | ☐ |
| E18 | `news2.p` | Working with our partners to deliver much-needed affordable housing in the heart of the city. | Gweithio gyda'n partneriaid i ddarparu tai fforddiadwy, mawr eu hangen, yng nghanol y ddinas. | NOT RUN | *mawr eu hangen* idiom; *yng nghanol* nasal ✓; *y ddinas* fem. soft ✓ | [REG] | ☐ |
| E19 | `ph.news3` | Image placeholder — out-of-hours call service | Lle delwedd — gwasanaeth galwadau y tu allan i oriau | NOT RUN | — | — | ☐ |
| E20 | `news3.h3` | A new partnership with Delta Wellbeing | Partneriaeth newydd gyda'r gwasanaeth llesiant Delta Wellbeing | NOT RUN | common noun before brand: *y gwasanaeth llesiant Delta Wellbeing* ✓ | [BRAND] | ☐ |
| E21 | `news3.p` | Our out-of-hours emergency calls are now handled with our partner service Delta Wellbeing, day and night. | Mae ein galwadau argyfwng y tu allan i oriau swyddfa bellach yn cael eu trin gyda'n gwasanaeth partner, Delta Wellbeing, ddydd a nos. | NOT RUN | *ddydd a nos* adverbial soft ✓ | [BRAND] | ☐ |
| E22 | `news.connect` | Read the latest edition of our newsletter, Caredig Connect. | Darllenwch rifyn diweddaraf ein cylchlythyr, Caredig Connect. | NOT RUN | *rifyn* soft as object of imperative ✓; common noun *cylchlythyr* before brand ✓ | [BRAND] [MUT] | ☐ |
| E23 | `involved.h2` | Have your say | Dweud eich dweud | NOT RUN | idiom ✓ | — | ☐ |
| E24 | `involved.p` | Whether it's a compliment, a complaint or an idea for improvement, we want to hear from you — and you can help shape and review what we do. | Boed yn ganmoliaeth, yn gŵyn neu'n syniad ar gyfer gwella, rydym am glywed gennych — a gallwch helpu i lunio ac adolygu'r hyn a wnawn. | NOT RUN | *Boed yn ganmoliaeth / yn gŵyn* predicative softs ✓; *gennych* formal ✓; *a wnawn* rel. clause ✓ | [REG] | ☐ |
| E25 | `involved.a` | Give feedback | Rhoi adborth | NOT RUN | TermCymru *adborth* | [TERM] | ☐ |

## F. Contact, panel, footer

| # | Key | English | Welsh draft | Cysill | Notes | Flags | Sign-off |
|---|---|---|---|---|---|---|---|
| F1 | `contact.h2` | Contact us | Cysylltwch â ni | NOT RUN | imperative for section heading (menu uses verbnoun, A11) | — | ☐ |
| F2 | `contact.office.h3` | Our office | Ein swyddfa | NOT RUN | — | — | ☐ |
| F3 | `contact.addr` | 43 Walter Road, Swansea SA1 5PN | 43 Walter Road, Abertawe SA1 5PN | NOT RUN | street untranslated, town translated ✓ | — | ☐ |
| F4 | `contact.phone.h3` | Phone | Ffôn | NOT RUN | — | — | ☐ |
| F5 | `contact.phone.p` | 01792 460192 — Monday to Friday, 9am to 5pm. | 01792 460192 — dydd Llun i ddydd Gwener, 9am tan 5pm. | NOT RUN | *i ddydd Gwener* soft ✓; **time format kept as 9am/5pm — alternative "9yb tan 5yh" if you prefer** | [FMT] | ☐ |
| F6 | `contact.email.h3` | Email | E-bost | NOT RUN | — | — | ☐ |
| F7 | `contact.ooh` | Out-of-hours emergency? Calls are answered around the clock with our partner service Delta Wellbeing. | Argyfwng y tu allan i oriau swyddfa? Caiff galwadau eu hateb bob awr o'r dydd a'r nos gyda'n gwasanaeth partner, Delta Wellbeing. | NOT RUN | *eu hateb* h-prefix ✓; *Caiff … eu hateb* passive ✓ | [BRAND] | ☐ |
| F8 | `panel.h2` | About this bilingual demonstration | Ynglŷn â'r arddangosiad dwyieithog hwn | NOT RUN | — | — | ☐ |
| F9 | `panel.item1` | Everything in both languages from day one — every heading, button, link and label on this page has a Welsh and an English version. | Popeth yn y ddwy iaith o'r diwrnod cyntaf — mae fersiwn Gymraeg a fersiwn Saesneg i bob pennawd, botwm, dolen a label ar y dudalen hon. | NOT RUN | *y ddwy iaith* fem. ✓; *fersiwn Gymraeg* fem. soft ✓ | — | ☐ |
| F10 | `panel.item2` | Meets Welsh Language Standards 40–44 for websites, with the interface itself — menus, buttons and messages — available in Welsh. | Yn bodloni Safonau'r Gymraeg 40–44 ar gyfer gwefannau, gyda'r rhyngwyneb ei hun — y dewislenni, y botymau a'r negeseuon — ar gael yn Gymraeg. | NOT RUN | *Safonau'r Gymraeg* official name ✓ | [TERM] | ☐ |
| F11 | `panel.item3` | Each language signposts the other, so no one misses the version that suits them best. | Mae'r naill iaith yn cyfeirio at y llall, fel na fydd neb yn colli'r fersiwn sy'n gweddu orau iddynt. | NOT RUN | *y naill … y llall* ✓; *iddynt* formal ✓ | — | ☐ |
| F12 | `panel.made` | How this Welsh was made: drafted with machine translation, checked with the Cysill grammar and spelling checker, and reviewed word by word by a named fluent reviewer — [reviewer name] — before publication. | Sut y crëwyd y Gymraeg hon: drafft drwy gyfieithu peirianyddol, gwiriad gan y gwiriwr sillafu a gramadeg Cysill, ac adolygiad gair wrth air gan adolygydd rhugl penodedig — [enw'r adolygydd] — cyn cyhoeddi. | NOT RUN | *gair wrth air* soft after *wrth* ✓; common noun before *Cysill* ✓; **fill in the reviewer's name both languages before showing** | [PLACE] [BRAND] | ☐ |
| F13 | `footer.legal` | Caredig is the trading name of Family Housing Association (Wales) Ltd, a registered social landlord established in 1975. | Caredig yw enw masnachu Family Housing Association (Wales) Ltd, landlord cymdeithasol cofrestredig a sefydlwyd ym 1975. | NOT RUN | legal entity name untranslated ✓ | [BRAND] | ☐ |
| F14 | `footer.demo` | Demonstration page by Odd Bug Designs. Not Caredig's website; no personal data is collected. | Tudalen arddangos gan Odd Bug Designs. Nid gwefan Caredig yw hon; ni chesglir unrhyw ddata personol. | NOT RUN | *ni chesglir* aspirate after *ni* ✓; impersonal ✓ | [BRAND] | ☐ |
| F15 | signpost (shown in CY view) | This page is also available in English. View this page in English | *(English string — listed for completeness; no Welsh needed)* | n/a | carries `lang="en-GB"` in the CY view — no English chrome leaks into Welsh UI | — | ☐ |
| F16 | lang button aria (CY view) | Switch this page to English | *(English string, `lang="en-GB"`)* | n/a | as F15 | — | ☐ |

---

## After your review

1. Correct any row directly in the **Welsh draft** column, tick it, and mirror
   the change into the `CY` dictionary (and A2/A14/A13 hardcoded strings) in
   `caredig-gwefan-gymraeg.html`.
2. Run the **Cysill pass** (blocked in the build environment — see pipeline
   status above) and record genuine catches/false positives in the Cysill
   column, so this file stands as the pipeline's evidence trail.
3. Replace `[reviewer name]` / `[enw'r adolygydd]` in F12 with the named
   fluent reviewer.
4. Only then is the demo done.
