/*
  POST /api/join  —  a new customer signs up.

  Two things here are legal requirements, not nice-to-haves:

  1. AGE. From 29 October 2026 it is an offence to sell any vaping or
     nicotine product — including zero-nicotine vapes and pouches — to
     anyone under 18. So we will not create a membership without an
     explicit 18+ confirmation, and we record that we asked.

  2. MARKETING CONSENT. Under PECR, loyalty messages count as direct
     marketing. Consent must be a positive opt-in, separate from joining,
     and never pre-ticked. So marketingOptIn defaults to false and joining
     works perfectly well without it.
*/

import { getSettings, newCode, getMember, putMember, publicMember, str, json } from "./_store.js";

export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: "Could not read the form." }, 400);
  }

  const name = str(body && body.name, "");
  if (!name) return json({ ok: false, error: "Please enter a first name." }, 400);
  if (name.length > 40) return json({ ok: false, error: "That name is too long." }, 400);

  // Hard age gate. No confirmation, no membership.
  if (body.ageConfirmed !== true) {
    return json({ ok: false, error: "You must confirm you are 18 or over to join." }, 400);
  }

  if (!env.LOYALTY) {
    return json({ ok: false, error: "Storage isn't connected yet (KV binding 'LOYALTY' missing)." }, 500);
  }

  const settings = await getSettings(env);

  // Generate a code that isn't already taken.
  let code = null;
  for (let i = 0; i < 5; i++) {
    const candidate = newCode();
    if (!(await getMember(env, candidate))) { code = candidate; break; }
  }
  if (!code) return json({ ok: false, error: "Couldn't create a card just now. Try again." }, 500);

  const member = {
    code,
    name,
    createdAt: new Date().toISOString(),
    ageConfirmed: true,
    ageConfirmedAt: new Date().toISOString(),
    marketingOptIn: body.marketingOptIn === true, // never defaulted to true
    stamps: 0,
    lifetimeStamps: 0,
    redemptions: [],
    lastStampAt: null
  };

  await putMember(env, member);
  return json({ ok: true, member: publicMember(member, settings), settings });
}
