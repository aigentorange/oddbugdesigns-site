/*
  GET  /api/settings  —  public: what the card looks like, what rewards exist.
  POST /api/settings  —  owner changes them (staff passcode required).

  The POST path refuses to save a reward that names a vaping or nicotine
  product. That rule is enforced in _store.js rather than in the page, so
  the shop can't accidentally talk itself into an offence by editing the
  form. See README for why.
*/

import { getSettings, putSettings, mergeSettings, rewardLooksNonCompliant, staffPasscode, str, json } from "./_store.js";

export async function onRequestGet(context) {
  return json({ ok: true, settings: await getSettings(context.env) });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: "Could not read the form." }, 400);
  }

  const expectedPasscode = staffPasscode(env);
  if (!expectedPasscode) {
    return json({ ok: false, error: "The staff passcode isn't set up on this deployment yet." }, 503);
  }
  if (str(body && body.passcode, "") !== expectedPasscode) {
    return json({ ok: false, error: "That staff passcode isn't right." }, 401);
  }

  if (!env.LOYALTY) {
    return json({ ok: false, error: "Storage isn't connected yet (KV binding 'LOYALTY' missing)." }, 500);
  }

  // Tell the owner exactly which reward we rejected, rather than silently
  // dropping it — otherwise they'll think the save is broken.
  const proposed = Array.isArray(body.settings && body.settings.rewards) ? body.settings.rewards : [];
  const rejected = proposed.filter((r) => r && r.name && rewardLooksNonCompliant(r.name)).map((r) => r.name);
  if (rejected.length) {
    return json({
      ok: false,
      error: "A reward can't be a vape or nicotine product — that's a giveaway offence from 29 Oct 2026. Rejected: " + rejected.join(", ")
    }, 400);
  }

  const saved = await putSettings(env, mergeSettings(body.settings));
  return json({ ok: true, settings: saved });
}
