# Noah's Yard — owner-update demo

A working demo of the **"owner updates his own website from his phone"** workflow,
built for showing a bar owner what a standalone site would feel like.

- The **public site** (`public/index.html`) is the finished Noah's Yard page. Its
  changeable bits — the big sign, the three *What's On* cards, and the Sign Game
  phrase — now load from storage instead of being frozen in the code. Everything
  else (design, jazz name generator, chess, all of it) is untouched.
- A simple **admin page** at a secret address lets the owner change those words
  from his phone and hit one **Save** button. Next time the site loads, it shows
  the new words.
- If storage is empty or unreachable, the site quietly falls back to its original
  wording — **it can never look broken in front of the owner.**

Everything runs on **Cloudflare Pages, free tier** (Pages Functions + KV storage).
No paid services, no extra accounts.

> **A note on the login (for the demo).** Getting in is deliberately basic: a secret
> web address plus a shared passcode. That's fine for a live demo. The *real*
> product would use **magic-link email login** — the owner types his email, gets a
> one-tap link, no password to remember or leak.

---

## What's in here

```
noahs-yard/
├─ public/
│  ├─ index.html                 ← the public site (loads its words from storage)
│  └─ manage-7fq3k9/
│     └─ index.html              ← the hidden admin page (the "secret address")
├─ functions/
│  └─ api/
│     └─ content.js              ← tiny backend: serves + saves the words (KV)
├─ wrangler.toml                 ← config for local testing + the KV binding
└─ README.md                     ← this file
```

**Two things you'll want to change before the real demo** (both explained below):

| Thing | Where | Default |
|------|-------|---------|
| The secret admin address | rename the `public/manage-7fq3k9` folder | `/manage-7fq3k9` |
| The passcode | dashboard secret `ADMIN_PASSCODE` | `noahs-sign` |

---

## A) Test it on your own computer first (optional but recommended)

You only need this if you want to try it before putting it online. If you'd rather
go straight to the internet, skip to section **B**.

1. Install Node.js (the free download from **nodejs.org** — the big green "LTS" button).
2. Open a terminal **in this `noahs-yard` folder**.
3. Run this one command:
   ```
   npx wrangler pages dev public
   ```
   The first time, it may ask to install `wrangler` — say yes.
4. It prints a web address like `http://localhost:8788`. Open it — that's the site.
5. The admin page is that same address with `/manage-7fq3k9` on the end, e.g.
   `http://localhost:8788/manage-7fq3k9`. The demo passcode is **`noahs-sign`**.
6. Change something, hit Save, refresh the main site — you'll see it update.

Press `Ctrl + C` in the terminal to stop.

---

## B) Put it on the internet — Cloudflare Pages (free)

Do these in order. Wait for each step to finish before the next.

### Step 1 — Log in to Cloudflare
Go to **dash.cloudflare.com** and sign in (or make a free account). No card needed.

### Step 2 — Start a new Pages project
In the left menu click **Workers & Pages** → **Create** → the **Pages** tab →
**Upload assets** (the drag-and-drop option — simplest for a non-coder).

### Step 3 — Name it and upload
- Project name: `noahs-yard` (this becomes the web address, e.g.
  `noahs-yard.pages.dev`).
- Drag the **contents of the `public` folder** onto the upload box —
  that's `index.html` **and** the `manage-7fq3k9` folder together.
- Click **Deploy site**. Wait for the green tick, then **Continue to project**.

> At this point the site is live, but the Save button won't work yet —
> we still need to connect storage and upload the little backend. Steps 4–7.

### Step 4 — Create the storage (KV)
- Left menu → **Storage & Databases** → **KV** → **Create a namespace**.
- Name it `noahs-yard-content`. Click **Add**. Done — nothing else to fill in.

### Step 5 — Connect the storage to your site
- Go back to **Workers & Pages** → your `noahs-yard` project → **Settings** →
  **Bindings** (or **Functions → KV namespace bindings** on older dashboards).
- Click **Add binding**:
  - **Variable name:** `CONTENT`  ← must be exactly this, capitals and all.
  - **KV namespace:** pick `noahs-yard-content` from the list.
- **Save**.

### Step 6 — Set the passcode
- Same **Settings** area → **Variables and Secrets** (or **Environment variables**).
- Click **Add**, choose type **Secret**:
  - **Name:** `ADMIN_PASSCODE`
  - **Value:** whatever passcode you want staff to use (e.g. `yard-loves-jazz`).
- **Save.** (If you skip this, the passcode stays the demo default `noahs-sign`.)

### Step 7 — Re-upload so the backend goes live
The first upload was just the web pages. Now upload again so the `functions`
folder (the backend) is included:
- In your project click **Create deployment** (or **Upload assets** again).
- This time drag the **whole `noahs-yard` folder** (so Cloudflare gets both
  `public` and `functions`). Deploy.

> **The one rule that makes it work:** Cloudflare needs to see the `functions`
> folder sitting next to `public`. If you only ever upload the inside of `public`,
> the pages appear but Save won't work. Uploading the whole `noahs-yard` folder
> fixes that.

### Step 8 — Try it
- Visit `https://noahs-yard.pages.dev` — the site.
- Visit `https://noahs-yard.pages.dev/manage-7fq3k9` — the admin page. Enter your
  passcode, change the sign, Save, then refresh the main site.

That's the whole thing working end to end.

---

## Changing the secret admin address

The admin page lives in a folder with a hard-to-guess name so strangers can't find
it. To change it, just **rename the `public/manage-7fq3k9` folder** to something
else hard to guess (e.g. `staff-x8k2p`) and re-upload. The new address becomes
`…/staff-x8k2p`. Nothing inside the file needs editing.

## Redeploying after any change
Edit the files, then repeat **Step 7** (upload the whole `noahs-yard` folder).
Or, if you set up local testing, you can also connect it to GitHub for automatic
deploys later — but drag-and-drop is all you need for the demo.

## If something looks off
- **Sign/cards show the old default words:** storage is empty or not connected —
  that's the safety net doing its job. Check the `CONTENT` binding (Step 5).
- **Save says "storage isn't connected":** the `CONTENT` KV binding is missing —
  redo Step 5, then redeploy (Step 7).
- **Save says "passcode isn't right":** you're typing a different passcode than the
  `ADMIN_PASSCODE` secret (or the default `noahs-sign` if you never set one).
