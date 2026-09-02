# Caredig — facts & capture notes (for the room, NOT for the page)

Build date: 2 September 2026
Builder: Cynnal Cymraeg pipeline dogfood run (Claude, remote session)
Output: `caredig-gwefan-gymraeg.html` + `welsh-copy-review.md` (this folder)

---

## 1. Capture method — and an honest caveat

This build ran in a **remote sandboxed environment whose network policy blocks
direct fetches of caredig.co.uk** (proxy returned 403 CONNECT on every attempt;
web.archive.org also unreachable). Direct page capture was therefore **not
possible** from here.

What was done instead, all on **2 September 2026**:

- Web search restricted to `site:caredig.co.uk` (three queries), harvesting
  facts and near-verbatim snippets from Google's index of their live pages.
- Cross-checked against the pre-verified facts sheet supplied with the brief
  (`Demo Sites\Caredig\facts-sheet.md`): 43 Walter Road, Swansea SA1 5PN ·
  01792 460192 · Mon–Fri 9–5 · out-of-hours → Delta Wellbeing · 2,900+ homes ·
  five extra-care schemes. **These supplied facts are treated as authoritative.**

**Action before the pitch:** open the live pages listed in §2 on a normal
connection and spot-check the English strings marked `drafted` in §4 — five
minutes' work.

## 2. Pages identified on the live site (from search index, 2 Sep 2026)

- https://www.caredig.co.uk/ (homepage)
- /about-us/ and /who-we-are/ (page title in index still reads
  "Family Housing Association Wales LTD" — kept off the page, noted for the room)
- /finding-a-home/ · /finding-a-home/rent-a-home/housing-in-swansea-and-neath/
- /finding-a-home/rent-a-home/extra-care-schemes/ (+ /maes-mwldan/, /bro-preseli/)
- /your-home/ · /your-home/pay-your-rent/ · /your-home/pay-your-rent/online-payments/
- /services-for-you/ · /services-for-you/report-a-repair-2/
- /your-home/home-24-7/ (My Home 24/7 tenant portal)
- /contact-us/ · /feedback/complaints-form/ · /publications/ · /our-performance/
- News: frederick-place opening · 12 affordable homes · Delta Wellbeing
  partnership · optimised-retrofit-programme · Caredig Connect newsletter

## 3. Verified facts used on the demo page

| Fact | Source | Date checked |
|---|---|---|
| Registered social landlord, est. 1975, Swansea | /about-us/ (search snippet) | 2 Sep 2026 |
| Formerly Family Housing Association (Wales) Ltd; renamed Caredig; the name means "kind" | /welcome-to-caredig… (snippet) | 2 Sep 2026 |
| 2,900+ affordable homes across Swansea, Neath Port Talbot, Carmarthenshire, Ceredigion, Pembrokeshire | /about-us/ snippet + facts sheet | 2 Sep 2026 |
| 43 Walter Road, Swansea SA1 5PN | facts sheet + /contact-us/ snippet | 2 Sep 2026 |
| 01792 460192, Mon–Fri 9am–5pm, info@caredig.co.uk | facts sheet + /contact-us/ snippet | 2 Sep 2026 |
| Out-of-hours emergency line handled with Delta Wellbeing | facts sheet + partnership news page | 2 Sep 2026 |
| My Home 24/7 portal: pay rent, report repairs, repair history, statements, 24h | /home-24-7/ + /pay-your-rent/ snippets | 2 Sep 2026 |
| Pay by Direct Debit or in person (cash/card) at the office | /pay-your-rent/ snippet | 2 Sep 2026 |
| Non-emergency repairs online 24/7; or email with name, address, contact number, photos, description | /report-a-repair-2/ snippet | 2 Sep 2026 |
| Five extra-care schemes; "live well, age well and stay well" | facts sheet + /extra-care-schemes/ snippet | 2 Sep 2026 |
| Maes Mwldan, Cardigan — 48 one/two-bed apartments, short walk to town | scheme page snippet | 2 Sep 2026 |
| Bro Preseli, Crymych — 40 apartments, on-site primary health centre, day centre, GP | scheme page snippet | 2 Sep 2026 |
| Tŷ Dyffryn, Ammanford — 50 apartments, singles & couples over 55 | Ammanford flagship news snippet | 2 Sep 2026 |
| Programme: 700 affordable, energy-efficient homes over the next 10 years | /caredig-officially-opens-new-homes/ snippet | 2 Sep 2026 |
| Frederick Place, Llansamlet — 15 new homes officially opened | news snippet | 2 Sep 2026 |
| A further 12 affordable homes in Swansea | news headline | 2 Sep 2026 |
| Newsletter: Caredig Connect; 50-years edition in 2025 | news snippets | 2 Sep 2026 |
| Optimised Retrofit Programme (energy efficiency) | page title in index | 2 Sep 2026 |

## 4. Layout & brand notes

- **Nav structure** on the demo mirrors the live site's information
  architecture as evidenced by its URL tree: Finding a Home · Your Home ·
  Services for You · Who We Are · News · Contact Us. **Verified from URLs,
  not from a rendered capture.**
- **Palette: NOT captured** (fetch blocked, no CSS available). The demo uses a
  plum/purple primary with a warm coral accent from memory of the Caredig
  rebrand — **treat as an approximation and check against the live site
  before showing**. Swapping is one CSS `:root` block.
- **English copy provenance:** strings built directly from search snippets are
  close-to-verbatim; the rest is like-for-like copy `drafted` in Caredig's
  register from the verified facts. No string on the page asserts anything
  not in §3.
- No stock images: all imagery is dashed, labelled placeholder frames.
- No personal data captured or used. Public content only.

## 5. Pipeline dogfood log — where the app/tooling could and couldn't run

| Step | Status |
|---|---|
| Claude Welsh draft | ✅ Done (all strings) |
| **Cysill grammar/mutation check** | ❌ **BLOCKED in this environment** — `api.techiaith.cymru` refused by the egress proxy (403 CONNECT). No Cysill evidence exists for this build; the review file marks every string `Cysill: NOT RUN`. **Gap: run the Cysill pass locally (keyless GET, api.techiaith.cymru/cysill/v1/, 1,000/hr) before sign-off; expect false positives on Caredig, Maes Mwldan, Bro Preseli, Tŷ Dyffryn, My Home 24/7, Delta Wellbeing.** |
| Cynnal Cymraeg app steps | ❌ Not runnable here — the app folder (`Downloads\Cynnal Cymraeg`) lives on the local machine and is not in this repository. Whole workflow run manually. **Gap for the app backlog: pipeline needs a runnable/hosted form so a remote build can call it.** |
| Manual grammar/mutation pass | ✅ Done by Claude as a stop-gap (noted per string in the review file) — **not a substitute for Cysill + human sign-off** |
| Fluent reviewer word-by-word sign-off | ⏳ Waiting — that's you, in `welsh-copy-review.md` |
| Browser verification (console/round-trip/mobile) | See review file header for results |

## 6. Observations for the room (kept OFF the page, per positive-only rule)

- The live site's search-indexed pages are English-only, including tenant
  transactional pages (rent, repairs, portal) — that's the parity gap the demo
  answers, but it is never said on the page.
- The /who-we-are/ page title in the index still carries the old
  "Family Housing Association Wales LTD" name — small polish point Caredig
  may appreciate hearing privately.
- Their register is warm and plain-English ("kind by name"); the Welsh drafts
  aim for the same warmth in formal chi.
