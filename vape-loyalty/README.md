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
│  ├─ manifest.json              ← lets them "Add to Home Screen"
│  └─ staff-4m2xr7/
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

### Why a typed code and not a QR

A 6-character code works on every phone, needs no camera permission, no
scanning library, and still works when the customer's screen is cracked or
their battery is dead — staff can just ask for the code. The alphabet excludes
`0/O/1/I` because those get misread across a noisy counter.

QR is a sensible upgrade later; it isn't needed to prove the idea.

---

## Running it locally

```bash
cd vape-loyalty
npx wrangler pages dev public
```

Then open:

- **Customer card** — <http://localhost:8788/>
- **Staff counter** — <http://localhost:8788/staff-4m2xr7/> (passcode `counter-1234`)

Wrangler creates a fake local KV automatically, so there's nothing to set up.

---

## Deploying it for real

1. Create a **Cloudflare Pages** project pointed at this folder.
2. Create a **KV namespace** and bind it to the project under the name
   **`LOYALTY`** (exact name — that's what the code looks for).
3. Set **`STAFF_PASSCODE`** as an encrypted Secret in the Pages dashboard.
   Don't leave the `counter-1234` fallback in a live shop.
4. Change the staff folder name from `staff-4m2xr7` to something else secret,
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
- No push notifications or SMS (see the 2027 note above).
- No QR scanning.
- No customer self-service reward redemption — staff must hand it over.
- Storage is KV, which is eventually consistent. Fine at one-shop scale;
  it is not a ledger and shouldn't be treated as one.
