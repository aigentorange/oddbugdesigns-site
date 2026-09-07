# Demo script — vape shop loyalty

Two phones, or two browser windows. Takes about three minutes.

## Before you start

- Customer card open on one screen: `/`
- Staff counter open on the other: `/staff-fs8qcppv2w/` (passcode: the `STAFF_PASSCODE` secret set on the Pages project)
- If you've demoed before, hit **Use a different card** on the customer screen
  so you start clean.

---

## 1. "Your customer joins in about eight seconds"

On the customer screen: type a first name, tick **18 or over**, tap
**Create my card**.

> Point out: no email, no password, no app to download, nothing from an app
> store. And note the **18+ tick is not optional** — the system won't create a
> card without it. That's a legal requirement from 29 October, not a nicety.

Also point at the second checkbox: *"that's unticked on purpose. Marketing
consent has to be a separate, deliberate opt-in — the fines went up to £17.5
million last year."*

## 2. "This is what they show you at the counter"

Point at the big green code — and the QR under it.

> No plastic card to lose, no keyring, no 'I've left it at home'.

## 3. "This is your side"

On the staff screen: hit **Scan their QR**, or just type the code. Either way,
point at the code that comes up under *"Check this matches their screen"*.

> Scanning fills it in, it doesn't stamp. You still see the number, they still
> see the number. If the wrong card ever came up, you'd spot it before you
> stamped it.

Then hit **Add stamp**.

Both screens update. Hit **Add stamp** again immediately —

> It refuses. Six-hour cooldown. Nobody's mate gets stamped five times while
> you're serving someone else.

## 4. "Fill the card"

Stamp until it's full (or set the cooldown to 0 in **Owner settings** first if
you want to do this live). The customer screen shows **Reward ready**; the staff
screen shows the reward list.

Pick one. Both screens reset to an empty card, and the reward is logged.

## 5. The bit that wins the meeting

Open **Owner settings** on the staff screen. Try to add a reward called
**"Free 10ml e-liquid"** and save it.

It refuses, and tells them why.

> "From 29 October, giving away a vape or e-liquid to promote it is a criminal
> offence — £200 fixed penalty. That's the mechanic every vape loyalty app on
> the market is still selling. This one won't let you do it."

Then change the shop name to *their* shop name and save. Refresh the customer
screen — it's their shop.

---

## Questions you'll get

**"Can it link to my till?"**
Not in this demo — stamps are per visit, added by hand. Till integration is
possible with EPOS Now, Square or Shopify POS, and is the obvious next step if
they want stamps tied to spend rather than visits.

**"Can I text customers when they've earned a reward?"**
Technically yes, and they've opted in. But flag the June 2027 advertising ban —
it may cover exactly that, and it isn't settled yet. The card is built to work
with no messaging at all for that reason.

**"Does the scanner work on my iPad?"**
Be straight about this one: scanning uses a browser feature Safari doesn't
support yet, so on an iPad staff type the code. Works fine on Android and on
Chrome. Adding iPad scanning is a small job, not a rebuild.

**"What if someone loses their phone?"**
They give you their name, you look them up. (Not built yet — staff search is a
small addition.)

**"Can they cheat it?"**
Not from their own phone. Stamping needs the staff passcode. The worst case is
a member of staff being generous, which is a people problem, not a software one.
