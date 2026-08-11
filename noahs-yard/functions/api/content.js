/*
  /api/content  —  the little brain behind the owner-update demo.

  GET   → returns the current site content as JSON (public, no login).
          If storage is empty it returns the built-in defaults, so the
          public site always gets something sensible back.

  POST  → saves new content. Requires the admin passcode in the body.
          Used only by the hidden admin page.

  Storage is Cloudflare KV, bound in wrangler.toml / the Pages dashboard
  under the name  CONTENT.  Everything here runs on the Cloudflare free
  tier — no other accounts, no paid services.
*/

const KEY = "site-content";

// These mirror the hardcoded fallback text inside public/index.html.
const DEFAULTS = {
  sign: "JAZZ MONDAYS CHESS ALWAYS",
  cards: [
    {
      label: "Every Monday",
      title: "Jazz Night",
      text: "Proper live jazz in the front room. Turn up early if you want a sofa, turn up late if you like standing near the fire looking mysterious."
    },
    {
      label: "This week's kitchen",
      title: "Pop-Up Food",
      text: "A rotating cast of pop-up kitchens — tapas one week, Cuban the next. Who's cooking right now? Check the sign out front, or ask at the bar. It changes. That's the point."
    },
    {
      label: "Deadly serious",
      title: "Chess Club",
      text: "We don't just have chess boards — we field an actual team in the West Wales Chess League. Come play. Beginners welcome, hustlers tolerated."
    }
  ],
  gamePhrase: "COUNCIL PROMISES ROADWORKS END SOON"
};

// ---- GET: read current content ------------------------------------
export async function onRequestGet(context) {
  const { env } = context;
  let stored = null;
  try {
    if (env.CONTENT) {
      const raw = await env.CONTENT.get(KEY);
      if (raw) stored = JSON.parse(raw);
    }
  } catch (e) {
    stored = null; // anything odd → fall back to defaults
  }
  return json(mergeDefaults(stored));
}

// ---- POST: save new content (passcode required) -------------------
export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: "Could not read the form." }, 400);
  }

  const given = (body && body.passcode) || "";
  const expected = env.ADMIN_PASSCODE || "noahs-sign"; // demo default; set a real one in the dashboard
  if (given !== expected) {
    return json({ ok: false, error: "That passcode isn't right." }, 401);
  }

  if (!env.CONTENT) {
    return json({ ok: false, error: "Storage isn't connected yet (KV binding 'CONTENT' missing)." }, 500);
  }

  const clean = mergeDefaults(body.content);
  await env.CONTENT.put(KEY, JSON.stringify(clean));
  return json({ ok: true, content: clean });
}

// ---- helpers ------------------------------------------------------

// Take whatever we were given and force it into the exact shape the
// site expects, filling any blank/missing field from DEFAULTS. This is
// what guarantees the public page can never end up with missing bits.
function mergeDefaults(c) {
  c = (c && typeof c === "object") ? c : {};
  const cards = Array.isArray(c.cards) ? c.cards : [];
  return {
    sign: str(c.sign, DEFAULTS.sign),
    gamePhrase: str(c.gamePhrase, DEFAULTS.gamePhrase),
    cards: DEFAULTS.cards.map((d, i) => ({
      label: str(cards[i] && cards[i].label, d.label),
      title: str(cards[i] && cards[i].title, d.title),
      text:  str(cards[i] && cards[i].text,  d.text)
    }))
  };
}

function str(value, fallback) {
  return (typeof value === "string" && value.trim()) ? value.trim() : fallback;
}

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    }
  });
}
