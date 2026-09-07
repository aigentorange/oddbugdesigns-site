/*
  Shared helpers for the loyalty demo.

  Files starting with "_" are NOT routed by Cloudflare Pages, so this is
  just a library the other /api files import.

  Storage is Cloudflare KV, bound as  LOYALTY  (see wrangler.toml).
  Keys we use:
     member:<CODE>   → one member's record (JSON)
     settings        → the owner's settings (JSON)

  Everything runs on the Cloudflare free tier.
*/

// ---- Settings -----------------------------------------------------
//
// IMPORTANT (UK law, from 29 October 2026): rewards must never be a
// vaping or nicotine product. Giving away such a product — or a coupon
// for one — to promote it is an offence under the Tobacco and Vapes
// Act 2026. So the default reward list below is deliberately made up of
// NON-nicotine items and services only. See README.
export const DEFAULTS = {
  shopName: "Vapour & Co",
  stampsPerReward: 8,
  // Hours a member must wait before they can earn another stamp. Stops
  // one customer being stamped five times in a row at the counter.
  cooldownHours: 6,
  rewards: [
    { id: "r1", name: "Free coil fitting & device clean", note: "Service, not a product" },
    { id: "r2", name: "£5 off any accessory (case, lanyard, charger)", note: "Non-nicotine goods" },
    { id: "r3", name: "Hot drink from next door", note: "Non-nicotine goods" },
    { id: "r4", name: "Priority device repair — skip the queue", note: "Service, not a product" }
  ]
};

// Words we refuse to let the owner put in a reward name, because doing
// so would turn the scheme into a nicotine giveaway. Deliberately blunt.
const BANNED_REWARD_WORDS = [
  "vape", "vapes", "e-liquid", "eliquid", "e liquid", "juice", "nicotine",
  "nic ", "pouch", "pouches", "disposable", "puff", "coil pack", "pod",
  "cigarette", "cigarettes", "tobacco", "shortfill", "salt", "device free",
  "free vape", "free pod", "free pods", "free e-liquid"
];

export function rewardLooksNonCompliant(name) {
  const n = String(name || "").toLowerCase();
  return BANNED_REWARD_WORDS.some((w) => n.includes(w));
}

// ---- Reading / writing settings -----------------------------------

export async function getSettings(env) {
  let stored = null;
  try {
    if (env.LOYALTY) {
      const raw = await env.LOYALTY.get("settings");
      if (raw) stored = JSON.parse(raw);
    }
  } catch (e) {
    stored = null; // anything odd → fall back to defaults
  }
  return mergeSettings(stored);
}

export function mergeSettings(s) {
  s = (s && typeof s === "object") ? s : {};
  const rewards = Array.isArray(s.rewards) ? s.rewards : [];

  // Keep only rewards that are (a) named and (b) not a nicotine product.
  const clean = rewards
    .map((r, i) => ({
      id: str(r && r.id, "r" + (i + 1)),
      name: str(r && r.name, ""),
      note: str(r && r.note, "")
    }))
    .filter((r) => r.name && !rewardLooksNonCompliant(r.name))
    .slice(0, 8);

  return {
    shopName: str(s.shopName, DEFAULTS.shopName),
    stampsPerReward: clampInt(s.stampsPerReward, 3, 15, DEFAULTS.stampsPerReward),
    cooldownHours: clampInt(s.cooldownHours, 0, 72, DEFAULTS.cooldownHours),
    rewards: clean.length ? clean : DEFAULTS.rewards
  };
}

export async function putSettings(env, settings) {
  const clean = mergeSettings(settings);
  await env.LOYALTY.put("settings", JSON.stringify(clean));
  return clean;
}

// ---- Members ------------------------------------------------------

// Short, human-readable member code. No 0/O/1/I — they get misread when
// a customer reads their code out across a noisy counter.
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

export function newCode() {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let out = "";
  for (let i = 0; i < 6; i++) out += ALPHABET[bytes[i] % ALPHABET.length];
  return out;
}

export function memberKey(code) {
  return "member:" + String(code || "").toUpperCase().trim();
}

export async function getMember(env, code) {
  if (!env.LOYALTY) return null;
  try {
    const raw = await env.LOYALTY.get(memberKey(code));
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export async function putMember(env, member) {
  await env.LOYALTY.put(memberKey(member.code), JSON.stringify(member));
  return member;
}

// What we send back to a browser. Never leak more than we need to.
export function publicMember(m, settings) {
  const target = settings.stampsPerReward;
  return {
    code: m.code,
    name: m.name,
    stamps: m.stamps,
    lifetimeStamps: m.lifetimeStamps,
    stampsPerReward: target,
    rewardsReady: Math.floor(m.stamps / target),
    toNextReward: target - (m.stamps % target),
    redemptions: (m.redemptions || []).slice(-5),
    lastStampAt: m.lastStampAt || null,
    marketingOptIn: !!m.marketingOptIn
  };
}

// ---- Small utilities ----------------------------------------------

export function str(value, fallback) {
  return (typeof value === "string" && value.trim()) ? value.trim() : fallback;
}

export function clampInt(value, min, max, fallback) {
  const n = parseInt(value, 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function staffPasscode(env) {
  // STAFF_PASSCODE must be set as an encrypted Secret on the Pages project
  // (`npx wrangler pages secret put STAFF_PASSCODE`). There is deliberately
  // NO fallback: an unset passcode must lock the counter, never open it.
  // For local `wrangler pages dev`, put it in vape-loyalty/.dev.vars.
  const v = env.STAFF_PASSCODE;
  return (typeof v === "string" && v.trim()) ? v.trim() : null;
}

export function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}
