# Vape shop loyalty — working demo

A **standalone** digital loyalty card for a vape shop. No app store, no plastic
card, no POS integration required. The customer opens a web page and gets a
6-character code; staff type that code into a counter page to add a stamp.

Built to the same pattern as the Noah's Yard demo: **Cloudflare Pages, free
tier** (Pages Functions + KV storage). No paid services, no extra accounts.

---

## Why it's built this way (read this bit)

This is not a normal loyalty scheme, because UK law is changing under it.
Three constraints shaped every decision here:

**1. Rewards can never be a vape or nicotine product.**
From **29 October 2026**, under the Tobacco and Vapes Act 2026, it is an offence
to give away a vaping or nicotine product — *or a coupon for one* — to a member
of the public where the purpose or effect is to promote it. It is also an
offence to sell one at a "substantial discount" for the same purpose. Normal
clearance, bulk and trade discounts are unaffected.

That makes the classic vape-shop mechanic — *"buy 9 e-liquids, get the 10th
free"* — a criminal offence, punishable by a £200 fixed penalty notice
(£250 in Northern Ireland) and summary conviction.

So the reward list here is deliberately **services and non-nicotine goods
only**, and `functions/api/_store.js` will *refuse to save* a reward whose name
looks like a nicotine giveaway. That check is in the backend, not the form, so
the shop can't talk itself into an offence by editing the page.

**2. Everything is 18+.**
From the same date, the minimum age of 18 applies to *all* consumer nicotine
products, including zero-nicotine vapes and nicotine pouches, online and in
store. So there is a hard age gate at signup — no confirmation, no membership —
and the confirmation is recorded against the member.

**3. Loyalty messages are direct marketing.**
Under PECR, loyalty communications count as direct marketing and need a
positive, separate, never-pre-ticked opt-in. Maximum fines rose to **£17.5m**
under the Data (Use and Access) Act 2025. So the marketing checkbox is separate
from joining, unticked by default, and joining works fine without it.

**Also worth knowing:** a further ban on advertising and sponsorship of vaping
and nicotine products across all media — including email and SMS promotion —
is intended to come into force **1 June 2027**. Whether loyalty messaging
survives that is not yet settled. The scheme is designed to still work with
zero outbound messaging, which is why the card is pull-based (the customer
opens it) rather than push-based.

> ⚠️ **Not legal advice.** These dates and provisions were researched from
> government guidance and trade/legal coverage. Before this goes live for a real
> shop, get the reward list checked by someone qualified.

---

## What's in here

```
vape-loyalty/
├─ public/
│  ├─ index.html                 ← the customer's card (join + view)
│  ├─ qr.js                      ← tiny QR encoder (no library, no CDN)
│  ├─ manifest.json              ← lets them "Add to Home Screen"
│  └─ staff-fs8qcppv2w/
│     └─ index.html              ← counter page: stamp, redeem, owner settings
├─ functions/
│  └─ api/
│     ├─ _store.js               ← shared storage + the compliance rules
│     ├─ join.js                 ← POST: create a card (age gate lives here)
│     ├─ member.js               ← GET:  read a card
│     ├─ stamp.js                ← POST: add a stamp / redeem a reward
│     └─ settings.js             ← GET/POST: shop name, rewards, thresholds
├─ wrangler.toml                 ← local testing + the KV binding
└─ README.md                     ← this file
```

---

## How it works

**The customer** opens the page, enters a first name, confirms they're 18+, and
gets a 6-character code (e.g. `RRRH25`). The code is stored in their browser, so
next visit the card opens straight up. No password, no email required.

**Staff** open the counter page, unlock once with a passcode, then type the
customer's code and hit **Add stamp**. When a card fills up, the staff page
shows the reward list and staff pick what was handed over.

**The owner** can change the shop name, how many stamps a reward takes, the
anti-fraud cooldown, and the reward list — from the same counter page.

### Why staff stamp, not customers

Customer self-scan loyalty gets defrauded almost immediately. Here the stamp is
a *staff* action against a customer's code, behind a passcode. A customer who
knows their own code can only **see** their card, never add to it.

There's also a **cooldown** (default 6 hours) so one card can't be stamped
repeatedly in a single visit.

### The code and the QR, together

The customer's card shows a **6-character code with a QR underneath it**, and
staff can either scan the QR or type the code. Both routes end in the same
place, and **the number stays visible on both screens** — the customer's card
shows it, and the staff page shows it back under *"Check this matches their
screen"*. A scan never stamps on its own; it fills the code and looks the
customer up, so a mis-scan is something staff can see rather than something
that silently stamps the wrong card.

The code alphabet excludes `0/O/1/I`, because those get misread when someone
reads their code out across a noisy counter.

**About the QR encoder.** `public/qr.js` is a small hand-written encoder rather
than a library. Card codes are always 6 characters from a fixed alphabet, which
fits a **version 1 symbol at error-correction level H** — fixing the version and
level removes nearly all of a general encoder's complexity, and means the card
works with no CDN and no network. It's verified module-for-module against the
reference `qrcode` package and decoded back with `jsQR`.

**Scanning support.** The scan button uses the browser's built-in
`BarcodeDetector`, so there's no scanning library to ship. That API isn't
everywhere — notably **not Safari/iOS at time of writing** — so the button
hides itself when unsupported and typing the code stays the path that always
works. The camera also needs HTTPS, which Pages gives you. If the shop is on
an iPad and wants scanning, that needs a decoder library (jsQR) added.

---

## Running it locally

```bash
cd vape-loyalty
npx wrangler pages dev public
```

Then open:

- **Customer card** — <http://localhost:8788/>
- **Staff counter** — <http://localhost:8788/staff-fs8qcppv2w/>

Wrangler creates a fake local KV automatically. There is **no built-in passcode
fallback** — if `STAFF_PASSCODE` isn't set, every staff action returns 503 and the
counter stays locked. For local runs put one in `vape-loyalty/.dev.vars`:

```
STAFF_PASSCODE="something-local"
```

---

## Deploying it for real

1. Create a **Cloudflare Pages** project pointed at this folder.
2. Create a **KV namespace** and bind it to the project under the name
   **`LOYALTY`** (exact name — that's what the code looks for).
3. Set **`STAFF_PASSCODE`** as an encrypted Secret in the Pages dashboard.
   There is no fallback in the code, so until you set it the counter is locked.
4. Change the staff folder name from `staff-fs8qcppv2w` to something else secret,
   and update the link you give the shop.

### Before it goes live

- [ ] Reward list checked — nothing that is a vape or nicotine product
- [ ] `STAFF_PASSCODE` set as a Secret, not left on the default
- [ ] Staff folder renamed to a fresh secret path
- [ ] A privacy notice written (what's stored, why, how to delete it)
- [ ] Someone qualified has looked at the reward list against the Act

---

## Design numbers used here

From loyalty research, not guesswork:

- **8 stamps** to a reward (default). Evidence points to 6–8 for a shop people
  visit weekly; **above 10, redemption collapses below 5%** and the scheme
  quietly stops working.
- **Reward budget** should land around 1–3% of revenue.
- Aim to keep **breakage under 40–50%** — higher usually means the reward isn't
  worth chasing or redeeming it is too awkward.

## What this demo deliberately doesn't do

- No POS/EPOS integration — stamps are per *visit*, added by hand.
- No QR scanning on browsers without `BarcodeDetector` (see above) — those
  staff type the code instead.
- No push notifications or SMS (see the 2027 note above).
- No customer self-service reward redemption — staff must hand it over.
- Storage is KV, which is eventually consistent. Fine at one-shop scale;
  it is not a ledger and shouldn't be treated as one.
